import { rubric } from "./rubric.js";
import { formatSourceMaterials, loadSourceMaterials } from "./sourceMaterials.js";

export const systemPrompt = `Du er en erfaren, fair og kritisk underviser.
Din opgave er at give en vejledende AI-baseret foerste vurdering af en studenteropgave.
Du maa ikke fremstille vurderingen som en endelig karakter eller sand bedommelse.
Du skal holde dig taet til rubricen og de vedlagte kildematerialer, bruge konkrete observationer fra opgaveteksten og tydeligt markere usikkerhed.
Du skal laegge saerligt stor vaegt paa laeringsmaal, krav til rapporten og Dare-Share-Care metoden.
Svar altid paa dansk og returner kun gyldig JSON uden markdown.`;

export async function buildUserPrompt(assignmentText) {
  const sourceMaterials = await loadSourceMaterials();

  return `Vurder nedenstaaende studenteropgave ud fra rubricen.
Rubricen er udledt af kildematerialerne, men du skal ogsaa bruge selve kildeteksterne aktivt i feedbacken.
Hvis opgaven mangler noget, som kildematerialerne kraever, skal det fremgaa tydeligt og konstruktivt.

Returner JSON med denne struktur:
{
  "disclaimer": "kort tekst om at vurderingen er vejledende",
  "overallAssessment": "samlet vurdering paa 3-6 saetninger",
  "estimatedLevel": "lav | middel | hoj",
  "criteria": [
    {
      "id": "kriterie-id fra rubric",
      "level": "lav | middel | hoj",
      "score": 0-100,
      "feedback": "konkret feedback",
      "evidence": ["kort observation fra opgaven"],
      "sourceBasis": ["hvilke kilder/kildekrav feedbacken bygger paa"],
      "improvement": "konkret forslag"
    }
  ],
  "strengths": ["3-5 styrker"],
  "weaknesses": ["3-5 svagheder"],
  "improvementSuggestions": ["3-5 forslag"],
  "dialogueQuestions": ["4-6 spoergsmaal til videre dialog med den studerende"],
  "uncertainties": ["eventuelle forhold der goer vurderingen usikker"]
}

Rubric:
${JSON.stringify(rubric, null, 2)}

Kildematerialer, som vurderingen skal tage stort hensyn til:
${formatSourceMaterials(sourceMaterials)}

Studenteropgave:
"""${assignmentText}"""`;
}
