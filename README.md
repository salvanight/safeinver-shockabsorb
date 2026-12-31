# SafeInver™ ShockAbsorb Systems — Modular Operational Risk Coverage & Local Legal Recovery

Sistema de absorción modular de riesgo operativo distinto a un seguro convencional: protege únicamente la capa que necesitas (insumos/empaque, flete logístico o utilidad) con red internacional de bufetes locales para cobro y gestoría.

## Arquitectura del Ecosistema Ubicated™
- **App independiente:** lista para desplegarse en su propio proyecto Vercel y repositorio GitHub.
- **Consumo de créditos unificado:** consume `4 cr` vía `POST https://ubicated.com/api/v1/credits/consume`.
- **Base de datos Tier 2 en AWS RDS:** plantilla lista en `infra/aws-rds.cloudformation.yaml`.

## Herramientas complementarias recomendadas
- **SafeInver™ Vault** (https://safeinver.vercel.app/vault): Certificación KYB/AML obligatoria para activar coberturas internacionales.
- **Logistics & Traceability** (https://ubicated.com/tools/logistics): Evidencia B/L, rutas y condiciones de carga para liquidación paramétrica.
- **WrapSPV™ Desk** (https://wrapspv.vercel.app/desk): Custodia de primas y ejecución fiduciaria por tramos.
