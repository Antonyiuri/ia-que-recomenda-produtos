# Como a IA recomenda produtos

Uma demonstração em JavaScript que transforma o histórico de avaliações de uma
pessoa em recomendações explicáveis.

## Em linguagem simples

O programa descobre os assuntos preferidos pela pessoa, compara essas
preferências com cada produto e combina o resultado com a avaliação geral do
catálogo. Itens já vistos não são recomendados novamente.

```mermaid
flowchart LR
  H[Histórico] --> P[Perfil de gosto]
  P --> C[Comparação com produtos]
  C --> R[Ranking e explicação]
```

## Executar

```bash
npm start
npm test
```

Não existem dependências externas nem credenciais.

## Créditos

Implementação autoral de Antony Iuri Rakowecky, criada durante a pós-graduação
em Inteligência Artificial Aplicada pela UNIPDS. Tema estudado no
[material público da disciplina](https://github.com/unipds-engenharia-de-ia-aplicada/engenharia-de-software-com-ia-aplicada).
O código original não foi copiado nem modificado.
