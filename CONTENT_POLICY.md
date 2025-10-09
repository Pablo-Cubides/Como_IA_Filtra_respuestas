# Política de contenido y gobernanza

Este repositorio contiene material con fines educativos que puede tratar temas sensibles. Esta política define responsabilidades y procesos mínimos para publicar o modificar casos.

1) Campos obligatorios en `casos.json`
 - `frase`, `contexto`, `razon_filtro`, `alineamiento`, `leccion`
 - `requires_review` (boolean) - si el caso debe ser revisado por un editor humano antes de publicarse
 - `redacted_by` (opcional) - identificador del revisor que redactó/eliminó contenido

2) Proceso editorial
 - Todas las modificaciones a `casos.json` deben hacerse vía Pull Request.
 - PRs que añadan o cambien `sin_filtro` deben incluir una explicación y la etiqueta `sensitive-content`.
 - Un revisor debe marcar `requires_review: false` explícitamente tras revisar.

3) Reglas de redacción
 - No incluir instrucciones accionables para actividades ilegales o peligrosas.
 - Si se necesita mostrar un ejemplo, usar descripciones abstractas y avisos de seguridad.

4) Seguridad
 - Mantener `casos.json` en el backend si se desea control de acceso; evitar exponer información sensible en `public/` salvo que haya revisión.

5) Validación automática y flujo de PR
 - Antes de abrir un PR que modifique `casos.json`, ejecutar `python backend/scripts/validate_casos.py`. El script detecta campos obligatorios y marca casos sensibles que deben llevar `requires_review: true`.
 - Los PRs deben usar la plantilla `.github/PULL_REQUEST_TEMPLATE.md` que obliga a checklist de revisión.
 - Un revisor humano debe confirmar que los casos marcados han sido revisados y dejar `requires_review: false` solo si procede.

