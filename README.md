# Calculadora Vet Web

Ferramenta web simples para conferir cálculos comuns da rotina veterinária, criada como projeto de estudo por Ivan Fernandes, estudante de Análise e Desenvolvimento de Sistemas na Uninter e formando em Medicina Veterinária pelo Unipê.

> **Aviso:** este projeto é apenas uma calculadora de conferência. Ele não recomenda medicamentos nem doses. Toda dose deve ser prescrita por um médico-veterinário, considerando o paciente, o produto e o contexto clínico.

## Funcionalidades

- **Dose em mL:** peso (kg) × dose prescrita (mg/kg) ÷ concentração (mg/mL), mostrando a fórmula substituída para conferência.
- **Fluidoterapia:** déficit estimado pela porcentagem de desidratação, manutenção diária e taxa aproximada em mL/h.
- **Necessidade energética de repouso (RER):** fórmula exponencial `70 × peso^0,75` e fórmula linear `30 × peso + 70`.
- Aceita vírgula decimal, como `12,5`.
- Valida valores vazios, negativos ou iguais a zero onde eles não fazem sentido.

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Como executar

Abra o arquivo `index.html` no navegador. Não é necessário instalar dependências.

## Exemplo

Um animal de 12,5 kg, com dose prescrita de 2 mg/kg e produto com concentração de 10 mg/mL:

```text
12,5 × 2 ÷ 10 = 2,50 mL
```

## O que aprendi

- Capturar e validar dados de formulários com JavaScript.
- Tratar números com vírgula decimal no padrão brasileiro.
- Separar estrutura, estilo e comportamento em arquivos HTML, CSS e JavaScript.
- Transformar um problema real da Medicina Veterinária em uma ferramenta digital simples.

## Próximos passos

- Adicionar testes automatizados para as fórmulas.
- Permitir salvar o histórico de cálculos no navegador.
- Criar uma versão com histórico do paciente e exportação em PDF.
