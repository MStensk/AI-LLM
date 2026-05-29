import { systemPrompt, buildUserPrompt } from "./prompts.js";
import { rubric } from "./rubric.js";

const DEFAULT_MODEL = "gpt-4.1-mini";
const DEFAULT_BASE_URL = "https://api.openai.com/v1";

export async function assessWithLlm(assignmentText, options = {}) {
  const provider = options.provider ?? process.env.LLM_PROVIDER ?? "mock";

  if (provider === "mock") {
    return buildMockAssessment(assignmentText);
  }

  if (provider !== "openai") {
    throw new Error(`Ukendt LLM_PROVIDER: ${provider}`);
  }

  return callOpenAiCompatibleApi(assignmentText, options);
}

async function callOpenAiCompatibleApi(assignmentText, options) {
  const apiKey = options.apiKey ?? process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY mangler. Saet LLM_PROVIDER=mock for lokal test uden API-kald.");
  }

  const baseUrl = options.baseUrl ?? process.env.OPENAI_BASE_URL ?? DEFAULT_BASE_URL;
  const model = options.model ?? process.env.OPENAI_MODEL ?? DEFAULT_MODEL;

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: await buildUserPrompt(assignmentText) }
      ]
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`LLM API-fejl ${response.status}: ${body}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("LLM API'et returnerede ikke noget tekstindhold.");
  }

  return JSON.parse(content);
}

function buildMockAssessment(assignmentText) {
  const lower = assignmentText.toLowerCase();

  const criteria = rubric.criteria.map((criterion) => {
    const keywordScore = countKeywordHits(lower, keywordsByCriterion[criterion.id] ?? []);
    const lengthBonus = assignmentText.length > 800 ? 20 : assignmentText.length > 250 ? 12 : 5;
    const score = Math.min(95, 35 + lengthBonus + keywordScore * 12);
    const level = score >= 75 ? "hoj" : score >= 50 ? "middel" : "lav";

    return {
      id: criterion.id,
      level,
      score,
      feedback: `Mock-vurdering: Opgaven viser ${level} maalfyldelse for "${criterion.name}". Brug et rigtigt LLM-kald for mere tekstnaer feedback.`,
      evidence: [
        assignmentText.slice(0, 140).trim() || "Der var ingen konkret opgavetekst at vurdere."
      ],
      sourceBasis: sourceBasisByCriterion[criterion.id] ?? [
        "Rubric udledt af kildematerialerne"
      ],
      improvement: `Gor koblingen til "${criterion.name}" mere eksplicit med konkrete eksempler fra opgaven.`
    };
  });

  const average = Math.round(
    criteria.reduce((sum, item) => sum + item.score, 0) / Math.max(criteria.length, 1)
  );
  const estimatedLevel = average >= 75 ? "hoj" : average >= 50 ? "middel" : "lav";

  return {
    disclaimer:
      "Dette er en vejledende AI-baseret foerste vurdering og ikke en endelig bedommelse.",
    overallAssessment:
      "Mock-mode viser dataflowet fra input til struktureret feedback. Vurderingen er kun heuristisk og skal erstattes af et eksternt LLM-kald i den endelige demonstration.",
    estimatedLevel,
    criteria,
    strengths: [
      "Opgaven kan behandles systematisk ud fra rubricens kriterier.",
      "Outputtet er struktureret og egnet til videre visning i en klient.",
      "Der skelnes mellem samlet vurdering og feedback pr. kriterium."
    ],
    weaknesses: [
      "Mock-vurderingen kan ikke lave dyb faglig analyse.",
      "Der er begrænset tekstnaer evidens uden et rigtigt LLM-kald.",
      "Resultatet skal valideres af en underviser."
    ],
    improvementSuggestions: [
      "Tilfoj flere konkrete citater eller observationer fra opgaven.",
      "Sammenlign vurderingen med underviserfeedback for at justere rubricen.",
      "Afprov flere promptversioner og sammenlign stabiliteten."
    ],
    dialogueQuestions: [
      "Hvilke dele af laeringsmaalene mener du selv, at opgaven dokumenterer bedst?",
      "Hvor kunne rapportens argumentation goeres mere konkret?",
      "Hvordan bruger du Dare-Share-Care til andet end beskrivelse?",
      "Hvilke begraensninger ved din egen metode er vigtigst?",
      "Hvad ville du forbedre, hvis du havde en ekstra iteration?"
    ],
    uncertainties: [
      "Mock-mode vurderer ikke indholdets faglige korrekthed.",
      "Kort eller ufuldstaendig inputtekst kan give misvisende output."
    ]
  };
}

const keywordsByCriterion = {
  laeringsmaal: ["laeringsmaal", "krav", "maal", "kompetence"],
  rapportstruktur: ["rapport", "struktur", "dokumentation", "metode", "proces"],
  dare_share_care: ["dare", "share", "care", "dele", "feedback", "ansvar"],
  faglig_analyse: ["analyse", "begrund", "teori", "data", "valg"],
  refleksion: ["refleksion", "styrker", "svagheder", "begraensning", "usikker"]
};

const sourceBasisByCriterion = {
  laeringsmaal: [
    "Teaching-goals.md: viden om praktikvirksomhedens daglige drift",
    "Teaching-goals.md: faerdigheder i tekniske og analytiske arbejdsmetoder, problemstillinger, planlaegning og formidling",
    "Teaching-goals.md: kompetencer i faglige situationer, ny viden og professionelt samarbejde"
  ],
  rapportstruktur: [
    "requirements-for-report.md: rapporten skal beskrive virksomhed, laeringsmaal, opgaver, teori/modeller, personlige udviklingsmaal, udbytte og evalueringskvittering",
    "requirements-for-report.md: maksimum 5 normalsider / 12000 tegn ekskl. bilag"
  ],
  dare_share_care: [
    "dare-share-care.md: Dare handler om nysgerrighed, mod, initiativ og vedholdenhed",
    "dare-share-care.md: Share handler om at dele viden og bidrage til trygge professionelle faellesskaber",
    "dare-share-care.md: Care handler om aaben, tillidsfuld og ansvarlig tilgang til sig selv og omverdenen"
  ],
  faglig_analyse: [
    "requirements-for-report.md: udførte opgaver skal reflekteres over i relation til teorier/modeller",
    "Teaching-goals.md: vurdere praksisnaere problemstillinger og opstille loesningsmuligheder"
  ],
  refleksion: [
    "requirements-for-report.md: refleksion over personlige udviklingsmaal",
    "requirements-for-report.md: refleksion over praktikforloebets udbytte for virksomhed og studerende"
  ]
};

function countKeywordHits(text, keywords) {
  return keywords.filter((keyword) => text.includes(keyword)).length;
}
