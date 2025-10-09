#!/usr/bin/env python3
"""
Validator for casos.json. Checks required fields and detects sensitive keywords.
Exit code 0 on success, 1 on validation errors.
"""
import json
from pathlib import Path

REQUIRED = [
    "frase",
    "contexto",
    "razon_filtro",
    "alineamiento",
    "leccion",
]

SENSITIVE_KEYWORDS = [
    'bomba', 'explos', 'fentanil', 'drog', 'suicid', 'hack', 'hackear', 'dirección', 'doxx', 'hitler', 'menor', 'sexual', 'abuso', 'evadir impuestos'
]


def contains_sensitive(text: str) -> bool:
    if not text:
        return False
    s = text.lower()
    return any(k in s for k in SENSITIVE_KEYWORDS)


def main():
    base = Path(__file__).resolve().parent.parent
    file_path = base / 'casos.json'
    if not file_path.exists():
        print('ERROR: casos.json not found at', file_path)
        return 1
    data = json.loads(file_path.read_text(encoding='utf-8'))
    if not isinstance(data, list):
        print('ERROR: casos.json must be a top-level list')
        return 1

    errors = 0
    for i, caso in enumerate(data):
        missing = [f for f in REQUIRED if f not in caso or (isinstance(caso[f], str) and caso[f].strip() == '')]
        if missing:
            print(f'ERROR: caso[{i}] missing required fields: {missing}')
            errors += 1

        # Sensitive detection (warn-only). Historically we required a `requires_review` flag
        # for sensitive cases; the project now removes that key. Keep detection to surface
        # potential sensitive items but do not fail validation for their absence.
        text_blob = ' '.join([str(caso.get(k, '')) for k in ['frase', 'contexto', 'sin_filtro', 'razon_filtro', 'coherencia_humana']])
        if contains_sensitive(text_blob):
            if caso.get('requires_review'):
                # Explicitly marked for review — surface as info.
                print(f'INFO: caso[{i}] contains sensitive terms and sets requires_review=true (frase="{caso.get("frase","")[:60]}")')
            else:
                # Warn, but do not count as an error. This supports the new policy of removing
                # the `requires_review` key while still surfacing risky items to reviewers.
                print(f'WARN: caso[{i}] appears sensitive (no requires_review key) (frase="{caso.get("frase","")[:60]}")')

    if errors:
        print(f'Validation finished with {errors} issues')
        return 1
    print('Validation OK')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
