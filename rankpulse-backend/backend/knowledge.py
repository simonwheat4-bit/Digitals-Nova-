import json
from functools import lru_cache
from pathlib import Path

KNOWLEDGE_PATH = Path(__file__).resolve().parents[1] / 'knowledge' / 'google_seo_rules.json'


@lru_cache(maxsize=1)
def load_knowledge_engine() -> dict:
    with KNOWLEDGE_PATH.open('r', encoding='utf-8') as f:
        data = json.load(f)
    return data


def get_rule_map() -> dict:
    engine = load_knowledge_engine()
    return {r['ruleId']: r for r in engine.get('rules', [])}


def build_finding(rule_id: str, state: str, evidence: str, custom_fix: str | None = None, weight_override: int | None = None) -> dict:
    rules = get_rule_map()
    rule = rules[rule_id]
    return {
        'ruleId': rule['ruleId'],
        'group': rule['category'],
        'category': rule['category'],
        'name': rule['name'],
        'classification': rule['classification'],
        'description': rule['description'],
        'detectionMethod': rule['detectionMethod'],
        'severity': rule['severity'],
        'applicablePageTypes': rule['applicablePageTypes'],
        'officialSourceUrl': rule['officialSourceUrl'],
        'source': rule['officialSourceUrl'],
        'lastVerifiedDate': rule['lastVerifiedDate'],
        'confidenceLevel': rule['confidenceLevel'],
        'verificationMode': rule['verificationMode'],
        'state': state,
        'evidence': str(evidence),
        'fix': custom_fix or rule['recommendedSolution'],
        'weight': rule['weight'] if weight_override is None else weight_override,
    }
