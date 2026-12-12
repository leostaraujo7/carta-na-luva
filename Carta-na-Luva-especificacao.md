# Carta na Luva — especificação da mecânica

Versão 1.1 · 12/12/2026 · Autor da ideia: Leandro (@leostaraujo7)
Contexto: quadro do canal (conhecimento, ciência, espiritualidade, filosofia e variedades) ligado ao **7º Templo Interior**, ao caderno **Faculdade Científico-Espiritual** no Notion e ao acervo no **Google Drive** (`https://drive.google.com/drive/folders/10zgKV5jsI9VAIiHKA9I2d-l4hWuT-wEL`).

## 1. Ideia em uma frase

Cada lutador de MMA tem um perfil de carreira (estilo FIFA com estatísticas reais em percentis) e um Altar de cartas de tarô estilo *Hades II* com evolução, perda e redenção. Antes da luta, o público aposta nos comentários quais cartas avançam, liberam, trincam ou são purificadas; depois, o quadro confere o resultado e debate o porquê.

## 2. Arquitetura de telas (desktop-first 16:9 + aprovação no celular)

O palco principal de gravação e criação é o **computador**; o celular serve para visualizar e aprovar protótipos.

1. **Tela 1 — Seleção de Lutador (Modo Carreira):** tela inicial estilizada como jogo de luta para escolher o atleta, com identidade visual própria, cartel, divisão, indicador de amostra, resumo de cartas ativas/sombrias e prévia interativa do verso das Arcanas.
2. **Tela 2 — Perfil & Carreira (Estilo FIFA com Dados Reais):** em vez de notas inventadas, exibe métricas públicas interpretadas em **percentis da divisão** (com marcadores de corte Top 30%, Top 15%, Top 10%), linha do tempo da **Trajetória** luta a luta e a **Leitura do Apresentador** separada dos números.
3. **Tela 3 — Altar das Arcanas (Estilo Hades II):**
   - **Altar do Lutador:** grade 4×3 com verso ornamentado e revelação por adjacência ortogonal, mostrando degraus de task, estado *Trincada (Em Risco)*, *Arcanas Sombrias* e *Redenção*.
   - **Baralho Completo:** explorador das 12 Arcanas Positivas, 8 Arcanas Sombrias, 4 Arcanas de Feito e Lendárias exclusivas.
   - **Verso & Flip 3D:** visualização frente/verso das cartas com simulação de progressão, trinca, rebaixamento e redenção.

## 3. Fluxo do quadro (por luta)

1. **Antes:** apresentar perfil + Altar do lutador, destacar cartas próximas de evoluir/liberar ou em risco (*Trincadas*) e perguntar ao público qual carta muda na luta.
2. **Durante:** nada a fazer (quadro de análise e debate, não de transmissão).
3. **Depois:** registrar a luta na trajetória, atualizar progressão e graus, aplicar histerese/redenção e conferir os acertos dos comentários.

## 4. Sistema híbrido de raridade, nomenclatura e rigor

### Selos de critério
- **📊 Estatística:** régua por percentil da divisão em dados públicos auditáveis.
- **👁️ Leitura de luta:** veredito do apresentador + debate nos comentários.
- **⚖️ Híbrida:** mínimo estatístico combinado com validação qualitativa em combate.

### Nomenclatura em dois níveis (v0.4 + v1.1)
- **Família / Carta Padrão:** categoria comum a todos os lutadores (como *O Toque da Morte / Poder*, *O Atirador / Precisão*, *A Blitz / Finalização*, *A Lucidez / Mente*). A régua da divisão vale pela família, permitindo comparar atletas de forma justa.
- **Nome próprio (opcional):** para lutadores de destaque, uma carta padrão pode ganhar título próprio no estilo Arcana ligado ao símbolo do atleta (ex.: no Poatan, *O Toque da Morte* vira **A Mão de Pedra**, *O Atirador* vira **O Arqueiro**, *A Blitz* vira **A Tempestade** e *A Lucidez* vira **O Sangue Frio**; o Dossiê mantém a referência à carta base).
- **Cartas de ícone (em avaliação):** personalidade e meme (ex.: *A Nicotina* do Prates), liberadas por momentos reconhecíveis pelo público, sem régua estatística obrigatória.

### Regras gerais
- **Trava de amostra:** lutadores com menos de **5 lutas ou 60 minutos de cage** no UFC recebem o selo *Amostra Inicial* (caso do PQD) e suas cartas puramente estatísticas vão no máximo até o **Grau I**.
- **Histerese (Trinca e Perda):** cartas positivas não piscam de uma luta para outra. Cair abaixo da **faixa de manutenção** (mais folgada que a de entrada) ou falhar no padrão por 2 lutas seguidas coloca a carta em estado **Trincada (Em Risco)**. Se não responder na luta seguinte, **rebaixa 1 grau** (Épica → Rara → Comum → Apagada).
- **Arcanas Sombrias & Redenção:** são independentes das positivas (o mesmo atleta pode carregar *O Toque da Morte* e *O Tanque Vazio* juntos). Escalam em **Grau I (Alerta) → Grau II (Brecha) → Grau III (Maldição)**. Cumprir a tarefa inversa por 2 lutas seguidas reduz 1 grau até **purificar/quebrar** a carta.
- **Limite de cartas ativas por luta ("Grasp"):** em aberto (definir quantas cartas entram na luva para cada confronto).

## 5. Baralho Completo v1.1

### 5.1 Baralho Padrão — 12 Arcanas Positivas *(Grau I Comum → II Rara → III Épica)*

| Nº | Arcana | Pilar | Tipo | Grau I (Comum) | Grau II (Rara) | Grau III (Épica) |
|----|--------|-------|------|----------------|----------------|------------------|
| I | **O Toque da Morte** | Trocação | 📊 | 1 KD limpo marcante ou Top 30% KD/15 min | Top 15% KD/15 min (com amostra mín.) em 2 lutas seguidas | Top 10% *(ou 5%)* mantido por 3 lutas seguidas |
| II | **O Atirador** | Trocação | 📊 | Precisão de golpes sig. Top 30% (≥2 lutas) | Top 15% com amostra mín. em luta em pé | Top 5–10% sustentado em 3 lutas seguidas |
| III | **A Fluidez** | Trocação | ⚖️ | 1 luta de combinações limpas + saldo positivo | Repetir em 3 lutas com volume/precisão acima da mediana | Ditar o ritmo em pé contra 2+ ranqueados |
| IV | **A Gravidade** | Agarrada | 📊 | Quedas/15 min ou controle Top 30% (≥2 lutas) | Top 15% com amostra mín. e boa conversão | Top 10% dominando grapplers/ranqueados (3 lutas) |
| V | **A Serpente** | Agarrada | 📊 | 1 finalização ou sub/15 min Top 30% | ≥2 finalizações no UFC (ou Top 15% sub/15 min) | ≥3 finalizações (incluindo ranqueado) / ameaça constante |
| VI | **A Muralha** | Agarrada | 📊 | Defesa de quedas ≥75% (mín. 3 tentativas) | TDD Top 15% (≥10 tent.) ou neutralizar 1 especialista | TDD Top 10% frustrando múltiplos wrestlers ranqueados |
| VII | **O Tanque** | Físico | ⚖️ | Manter ou subir o ritmo no R3 em 1 luta dura | Repetir em 3 lutas (ou 1 guerra de 5 rounds) | Dominar rounds de campeonato (R4/R5) contra elite |
| VIII | **O Granito** | Físico | ⚖️ | Absorver golpe pesado/KD e seguir competitivo | Zero derrotas por KO/TKO com amostra mín. | Provar queixo contra múltiplos nocauteadores da elite |
| IX | **O Fantasma** | Físico | 📊 | Defesa de golpes Top 30% / baixa taxa absorvida | Top 15% em defesa de golpes (amostra mín.) | Top 10% sustentado contra trocadores ranqueados |
| X | **A Disciplina** | Mente | 👁️ | Cumprir plano em 2 lutas + zero falhas de peso | Consistência tática em 4+ lutas seguidas | Execução impecável contra estilos extremos / main event |
| XI | **O Estrategista** | Mente | 👁️ | 1 vitória com ajuste tático nítido entre rounds | 2–3 lutas resolvidas por leitura/adaptação no cage | Desarmar gameplans de elite em tempo real |
| XII | **A Lucidez** | Mente | 👁️ | Boas decisões em momento de aperto numa luta | Frieza comprovada em 3 situações críticas | Calma cirúrgica após KD/perigo real contra elite |

### 5.2 Baralho Padrão — 8 Arcanas Sombrias / Negativas *(Alerta I → Brecha II → Maldição III)*

| Código | Arcana Sombria | Tipo | Como ativa / escala | Como purificar (Redenção) |
|--------|----------------|------|---------------------|---------------------------|
| S1 | **O Alvo Fixo** | 📊 | Defesa de golpes no piso da divisão (Bottom 20% → 10%) com dano real | 2 lutas seguidas acima da mediana defensiva |
| S2 | **O Volume Vazio** | 📊 | Muito tempo de cage sem KD nem ameaça de via rápida (Bottom 20%) | Produzir KD ou vitória pela via rápida (2 lutas) |
| S3 | **A Presa no Chão** | 📊 | Quedado e controlado repetidamente / TDD no piso da divisão | Neutralizar grappler ou TDD ≥75% em 2 lutas |
| S4 | **O Pescoço Exposto** | 📊 | Ceder costas/finalizações de forma recorrente | Sobreviver e vencer grapplers sem ceder posições críticas |
| S5 | **O Tanque Vazio** | ⚖️ | Queda drástica de volume/postura a partir do R2/R3 | Completar 2 lutas duras mantendo ritmo até o fim |
| S6 | **O Vidro** | 📊 | Múltiplos KDs sofridos ou sequência de derrotas por KO/TKO | 2 lutas absorvendo golpes limpos sem dobrar |
| S7 | **A Ira Cega** | 👁️ | Abandonar estratégia, cair em provocação ou brigar no emocional | 2 lutas seguindo plano tático frio do início ao fim |
| S8 | **A Sombra do Palco** | ⚖️ | Queda recorrente em main events / disputas de cinturão / como favorito | Vencer luta de alto holofote entregando o próprio jogo |

### 5.3 Arcanas de Feito — 4 Cartas Avançadas *(nascem Épicas)*

| Código | Arcana de Feito | Tipo | Condição |
|--------|-----------------|------|----------|
| E1 | **A Blitz** *(no Poatan: A Tempestade)* | 📊 | 3+ vitórias seguidas pela via rápida (especialmente R1/R2) |
| E2 | **A Crueldade** | ⚖️ | Alta conversão de momento de perigo/KD em finalização imediata |
| E3 | **O Caçador de Gigantes** | 📊 | ≥2 vitórias como azarão claro definido antes da luta (BestFightOdds) |
| E4 | **O Senhor das Guerras** | ⚖️ | Múltiplas vitórias em guerras de 5 rounds ou viradas de resistência extrema |

### 5.4 Lutadores, Nomes Próprios e Lendárias *(mais de uma por lutador)*

- **PQD (Michael Oliveira) — tema militar (pergaminho, verde-oliva e dourado):** usa os nomes padrão (*A Disciplina*, *O Toque da Morte*, *O Atirador*, *A Fluidez*, *O Estrategista*, *A Lucidez*) + Lendária `XXI · A Mente Inquebrável` (virar em apuros ou vencer como azarão pré-luta), com espaço aberto para novas lendárias.
- **Prates (Carlos "The Nightmare" Prates) — tema rock'n'roll / tatuagens (carvão, carmesim e osso):** `XXI · A Nicotina` (Carta de Ícone / Lendária; trinca se cair no gás) + `XXII · O Pesadelo` (Lendária de habilidade possível).
- **Poatan (Alex Pereira) — tema indígena (pataxó), terra e mata (terracota urucum, basalto e âmbar):** nomenclatura própria sobre cartas padrão (*A Mão de Pedra* [Toque da Morte], *O Arqueiro* [O Atirador], *A Tempestade* [A Blitz], *O Sangue Frio* [A Lucidez]) + Lendárias `XXI · A Revanche` (vencer revanche de derrota anterior) e `XXII · Chama` (conquistas e nocautes em múltiplas divisões). **Regra cultural:** referências públicas que ele próprio assume (cocar, pintura facial, arco e flecha, "Itsári", visitas à aldeia; "Poatan" vem do tupi "mão forte"), mas **o tema indígena fica só na identidade visual (cores e moldura), e não vira carta nem condição de jogo.**

## 6. Direção de arte e ilustrações

- **Estilo:** tarô mítico no espírito das Arcanas do *Hades II* — moldura ornamentada, numeral romano no topo, ilustração central pictórica, nome e barra de progresso embaixo, proporção **3:5**. Descartados: pixel art e synthwave.
- **Diretriz para atletas e cartas:** ilustrações míticas/alegóricas estilizadas (silhuetas e símbolos autorais sem cópia fotográfica do rosto dos lutadores), evitando problemas de direito de imagem e mantendo coesão visual de baralho.
- **Verso universal:** padrão simétrico em obsidiana e ouro envelhecido com bússola estelar e faixas de luta cruzadas (`img/verso_arcana.jpg`).
- **Acervo no Google Drive:** todas as artes originais em alta resolução e protótipos ficam guardados em `Trilha Científico-Espiritual/Carta na Luva` (`https://drive.google.com/drive/folders/10zgKV5jsI9VAIiHKA9I2d-l4hWuT-wEL`).

## 7. Fontes oficiais e dados

1. **UFCStats.com:** estatísticas oficiais de combate e tempo de cage.
2. **Tapology / Sherdog:** cartel completo, método/round e qualidade da oposição.
3. **BestFightOdds:** odds históricas pré-luta para definição objetiva de azarão/favorito.
- **Regras de integridade:** não copiar notas do EA UFC; não existe medição pública confiável de força de soco; números do protótipo v1.1 são ilustrativos até a auditoria completa dos percentis reais das divisões.

## 8. Estado do código e publicação

- Site estático sem dependências em `carta-na-luva/` (`index.html`, `styles.css`, `data.js`, `app.js`, `img/*.jpg`), pronto para publicação direta sem etapa de build.
- Progresso e simulações salvos no navegador (`localStorage`, chave `cnl_v5`).
- Como o repositório `leostaraujo7/templo-interior` é atualmente **privado**, publicação gratuita pode ser feita via **Vercel / Cloudflare Pages** (privado grátis), criando um repositório público separado pro site, ou via **GitHub Pages** (caso opte por tornar o repositório público).

## 9. Pendências

1. Auditar números reais de PQD, Prates e Poatan no UFCStats, Tapology e BestFightOdds e calcular percentis das divisões.
2. Fechar corte definitivo do Toque da Morte (Top 10% vs. Top 5%).
3. Decidir limite de cartas ativas por luta ("Grasp").
4. Aprovar direção de arte das 9 ilustrações piloto e expandir ilustrações para o restante do baralho.
5. Publicar site ao vivo (GitHub Pages público vs. Vercel/Cloudflare Pages em repo privado) e fazer ajustes finos em cima do site rodando.
