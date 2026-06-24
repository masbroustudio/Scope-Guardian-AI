#!/usr/bin/env python3
"""
Scope Guardian AI - Core Engine
Detects scope creep in GitLab Merge Requests by comparing Git diffs with Issue/Epic specifications.
"""

import sys
import os
import re
import json
import argparse
from typing import Dict, Any, List, Tuple

class ScopeComplianceChecker:
    """
    Parses MR changes, compares them with the target issue/epic description, 
    and outputs a compliance score with structured alerts.
    """
    def __init__(self, issue_desc: str, epic_desc: str = ""):
        self.issue_desc = issue_desc.lower()
        self.epic_desc = epic_desc.lower() if epic_desc else ""
        self.all_spec_context = self.issue_desc + " " + self.epic_desc

    def parse_diff(self, diff_content: str) -> List[Dict[str, Any]]:
        """
        Parses git diff to extract file changes, line counts, and added keywords.
        """
        files_changed = []
        current_file = None
        current_changes = []
        added_lines = []

        for line in diff_content.splitlines():
            if line.startswith('diff --git'):
                if current_file:
                    files_changed.append({
                        'file': current_file,
                        'added_lines': added_lines.copy(),
                        'raw_changes': "\n".join(current_changes)
                    })
                # Extract filename
                match = re.search(r'b/(.+)$', line)
                current_file = match.group(1) if match else "unknown"
                current_changes = []
                added_lines = []
            elif line.startswith('+') and not line.startswith('+++'):
                added_content = line[1:].strip()
                if added_content:
                    added_lines.append(added_content)
                    current_changes.append(added_content)
            elif line.startswith('-') and not line.startswith('---'):
                pass # Track deleted lines if needed
            elif current_file:
                current_changes.append(line)

        if current_file:
            files_changed.append({
                'file': current_file,
                'added_lines': added_lines,
                'raw_changes': "\n".join(current_changes)
            })

        return files_changed

    def check_compliance(self, diff_content: str) -> Dict[str, Any]:
        """
        Analyzes changes against the issue specification.
        Returns a compliance score (0-100) and list of deviations.
        """
        changes = self.parse_diff(diff_content)
        if not changes:
            return {
                "score": 100,
                "compliant": True,
                "deviations": [],
                "summary": "No changes detected in the diff."
            }

        deviations = []
        total_features_checked = 0
        total_deviations = 0

        # Simple semantic keyword extractor from specs
        # Looking for verbs/nouns that define requirements
        spec_keywords = set(re.findall(r'\b[a-zA-Z]{4,15}\b', self.all_spec_context))
        
        # Add basic project terms
        common_words = {'with', 'that', 'this', 'from', 'have', 'were', 'your', 'will', 'about', 'would', 'their'}
        spec_keywords = spec_keywords - common_words

        for file_info in changes:
            filepath = file_info['file']
            # Ignore lockfiles, configs, and assets
            if any(filepath.endswith(ext) for ext in ['.json', '.lock', '.md', '.svg', '.png', '.jpg', '.yml', '.yaml']):
                continue

            total_features_checked += 1
            added_text = " ".join(file_info['added_lines']).lower()
            added_words = re.findall(r'\b[a-zA-Z]{4,15}\b', added_text)
            
            # Check context overlap
            if not added_words:
                continue

            matches = [w for w in added_words if w in spec_keywords]
            overlap_ratio = len(matches) / len(set(added_words)) if added_words else 0

            # If there's very low keyword overlap in new code, inspect for deviation
            # e.g., if we added a whole helper/module unrelated to the specs
            is_config_or_test = "test" in filepath or "spec" in filepath or "config" in filepath
            
            # Identify specific potential scope creep triggers
            creep_triggers = []
            if "dashboard" in added_text and "dashboard" not in self.all_spec_context:
                creep_triggers.append("dashboard implementation")
            if "settings" in added_text and "settings" not in self.all_spec_context:
                creep_triggers.append("user settings panel")
            
            # Avoid matching standard ES module export keywords (e.g. 'export const ...')
            has_export_creep = False
            if "export" in added_text and "export" not in self.all_spec_context:
                # If there are export-related terms like download, blob, csv, save, etc.
                if any(kw in added_text for kw in ["download", "blob", "triggerexport", "exportdata", "fileexport", "saveas"]):
                    has_export_creep = True
            if has_export_creep:
                creep_triggers.append("data export functionality")
                
            if ("theme" in added_text and "theme" not in self.all_spec_context) or "customizer" in added_text or "theme-settings" in added_text:
                creep_triggers.append("theme customizer")
            if "notification" in added_text and "notification" not in self.all_spec_context:
                creep_triggers.append("notification system")

            if creep_triggers:
                total_deviations += len(creep_triggers)
                for trigger in creep_triggers:
                    deviations.append({
                        "file": filepath,
                        "type": "Unrelated Feature Added",
                        "description": f"Found references to '{trigger}' which is not in the issue scope.",
                        "severity": "High"
                    })
            elif overlap_ratio < 0.08 and not is_config_or_test and len(added_words) > 15:
                # Code changes with low overlap
                total_deviations += 1
                deviations.append({
                    "file": filepath,
                    "type": "Low Scope Alignment",
                    "description": f"New code has low overlap ({overlap_ratio:.1%}) with issue requirements.",
                    "severity": "Medium"
                })

        # Calculate score
        if total_features_checked == 0:
            score = 100
        else:
            penalty = (total_deviations * 25)
            score = max(0, min(100, 100 - penalty))

        # Build alerts and flags
        compliant = score >= 80

        summary = f"Scope compliance score: {score}%. "
        if compliant:
            summary += "The changes align well with the defined issue scope."
        else:
            summary += f"Scope creep detected! Found {len(deviations)} deviation(s)."

        return {
            "score": score,
            "compliant": compliant,
            "deviations": deviations,
            "summary": summary
        }


class ScopeDeviationAnalyzer:
    """
    Analyzes the specific deviations found by the compliance checker and
    provides recommendations (Keep, Postpone, Reject) with rationales.
    """
    def analyze_deviations(self, deviations: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        analyzed = []
        for dev in deviations:
            rec = "postpone"
            rationale = ""
            
            if "High" in dev["severity"]:
                rec = "reject"
                rationale = f"Unplanned module detected in '{dev['file']}'. Adding this feature increases testing overhead and delays the release. Defer to a separate epic."
            elif "Medium" in dev["severity"]:
                rec = "postpone"
                rationale = f"Unrelated utility code or helper refactor in '{dev['file']}'. While useful, it should be isolated to a cleanup MR to keep reviews simple."
            else:
                rec = "keep"
                rationale = "Minor adjustments that appear to be supportive or documentation improvements."

            analyzed.append({
                "file": dev["file"],
                "type": dev["type"],
                "description": dev["description"],
                "recommendation": rec.upper(),
                "rationale": rationale
            })
        return analyzed


def main():
    parser = argparse.ArgumentParser(description="Scope Guardian AI CLI")
    parser.add_argument("--diff", required=True, help="Path to the git diff file")
    parser.add_argument("--issue", required=True, help="Path to the issue/epic description file")
    parser.add_argument("--json", action="store_true", help="Output results in JSON format")
    args = parser.parse_args()

    # Read issue description
    if not os.path.exists(args.issue):
        print(f"Error: Issue file '{args.issue}' not found.", file=sys.stderr)
        sys.exit(1)
    with open(args.issue, 'r', encoding='utf-8') as f:
        issue_desc = f.read()

    # Read diff
    if not os.path.exists(args.diff):
        print(f"Error: Diff file '{args.diff}' not found.", file=sys.stderr)
        sys.exit(1)
    with open(args.diff, 'r', encoding='utf-8') as f:
        diff_content = f.read()

    # Run checks
    checker = ScopeComplianceChecker(issue_desc)
    result = checker.check_compliance(diff_content)
    
    analyzer = ScopeDeviationAnalyzer()
    analysis = analyzer.analyze_deviations(result["deviations"])
    
    output_data = {
        "score": result["score"],
        "compliant": result["compliant"],
        "summary": result["summary"],
        "deviations": analysis
    }

    if args.json:
        print(json.dumps(output_data, indent=2))
    else:
        print("="*60)
        print("          SCOPE GUARDIAN AI - ANALYSIS REPORT")
        print("="*60)
        print(f"COMPLIANCE SCORE : {output_data['score']}%")
        print(f"STATUS           : {'COMPLIANT' if output_data['compliant'] else 'WARNING: SCOPE CREEP DETECTED'}")
        print(f"SUMMARY          : {output_data['summary']}")
        print("="*60)
        
        if output_data["deviations"]:
            print("DEVIATIONS & RECOMMENDATIONS:")
            for idx, dev in enumerate(output_data["deviations"], 1):
                print(f"\n[{idx}] File: {dev['file']}")
                print(f"    Type           : {dev['type']}")
                print(f"    Description    : {dev['description']}")
                print(f"    Recommendation : {dev['recommendation']}")
                print(f"    Rationale      : {dev['rationale']}")
        else:
            print("No scope deviations found. Excellent focus!")
        print("="*60)

if __name__ == "__main__":
    main()
