# Falhas

| data | o que quebrou | menor correção | tipo |
|---|---|---|---|
| 2026-12-22 | Deploy do Pages falhava desde nov/2025: MDX com "<10ms"/"<2%" (lido como tag) e 2 links quebrados com onBrokenLinks: throw | escapar "<" como &lt; fora de código; corrigir os 2 links; rodar `npm run build` antes do push | prompt |
