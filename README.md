# AI-vurdering af opgave ud fra rubric

Dette er en lille Node-backend, der modtager en studenteropgave som tekst og returnerer
en vejledende AI-baseret vurdering ud fra en rubric.

Vurderingen tager saerligt udgangspunkt i disse kildematerialer:

- `data/Teaching-goals.md`
- `data/requirements-for-report.md`
- `data/dare-share-care.md`

## Kør projektet

```bash
npm start
```

Åbn derefter `http://localhost:3000`.

Som standard kører projektet i `mock`-mode, så dataflowet kan testes uden API-nøgle.

## Brug med eksternt LLM-API

Sæt miljøvariabler og start serveren:

```bash
LLM_PROVIDER=openai OPENAI_API_KEY=din_noegle npm start
```

Valgfrit:

```bash
OPENAI_MODEL=gpt-4.1-mini
OPENAI_BASE_URL=https://api.openai.com/v1
```

## Endpoints

### `GET /health`

Returnerer simpel serverstatus.

### `GET /rubric`

Returnerer den rubric, som applikationen bruger.

### `GET /source-materials`

Returnerer de markdown-kilder, som prompten sender med til LLM'et.

### `POST /assess`

Request:

```json
{
  "assignmentText": "Studenteropgaven som markdown eller plain text..."
}
```

Response:

```json
{
  "disclaimer": "Dette er en vejledende AI-baseret foerste vurdering...",
  "overallAssessment": "...",
  "estimatedLevel": "middel",
  "criteria": [],
  "strengths": [],
  "weaknesses": [],
  "improvementSuggestions": [],
  "dialogueQuestions": [],
  "uncertainties": []
}
```

## Rubric

Rubricen ligger i `src/rubric.js` og indeholder fem kriterier, som er udledt af
laeringsmaal, rapportkrav og Dare-Share-Care:

- Opfyldelse af laeringsmaal
- Rapportkrav og struktur
- Anvendelse af Dare-Share-Care
- Faglig analyse af opgaver og teori
- Refleksion over udbytte og udvikling

Hvert kriterium har lav, middel og høj målopfyldelse samt vægtning.

## Promptdesign

Promptene ligger i `src/prompts.js`.

Systemprompten giver modellen rollen som erfaren underviser og understreger, at output
er vejledende. Userprompten indeholder rubric, opgavetekst, et fast JSON-skema og de
tre markdown-kilder, så feedbacken bliver forankret i læringsmål, rapportkrav og
Dare-Share-Care metoden.

## Test

```bash
npm test
```

Der er en lille test af mock-vurderingen og promptindholdet.

## Kort refleksion

Rubricen gør vurderingen mere gennemsigtig, fordi feedbacken bindes til konkrete
kriterier. Modellen kan dog stadig give usikker eller for generel feedback, især hvis
opgaveteksten er kort, eller hvis rubricen er tvetydig. Derfor bør outputtet bruges som
første dialoggrundlag, ikke som automatisk bedømmelse.

Næste version kunne validere LLM-output mod et JSON Schema, gemme vurderinger og lade
brugeren vælge mellem flere feedbackstile eller rubrics.
