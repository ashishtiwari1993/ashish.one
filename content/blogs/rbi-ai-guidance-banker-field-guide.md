---
title: "RBI AI Guidance (RAAI) Explained: A Banker's Field Guide"
date: 2026-12-22T10:00:00+05:30
draft: false
type: "post"
interactive: true
tags: ["RBI", "AI Governance", "BFSI", "Banking", "Responsible AI", "GenAI", "Agentic AI", "Elastic", "Elasticsearch", "Compliance"]
categories: ["Elastic"]
lastmod: 2026-12-22T10:00:00+05:30
faq:
  - q: "Is the RBI AI guidance mandatory?"
    a: "The Guidance describes itself as voluntary and non-prescriptive (¶4). It does, however, point to frameworks that are binding, such as the Outsourcing Master Direction (¶111), the Model Risk Management Guidance (¶70), the DPDP Act (¶77) and cyber and IT governance requirements (¶155)."
  - q: "What is the RAAI Guidance?"
    a: "It is the Guidance on Responsible Adoption of Artificial Intelligence in the Financial Sector, 2026 (RBI/2026-27/327, 10 December 2026). It has 175 numbered paragraphs, 7 sutras (guiding principles) and 10 Guidance areas, plus a glossary and a worked example on loan underwriting."
  - q: "Who is accountable when a vendor's AI makes a mistake?"
    a: "The institution that deployed the AI. RBI states that it remains fully accountable to its customers regardless of the terms of its arrangement with a vendor (¶117). Contracts and due diligence help, but they do not move the accountability."
  - q: "Does the RBI require a kill switch for AI?"
    a: "Not as a blanket rule. The Guidance asks for an independent ability to suspend or terminate where warranted (¶142, ¶163). Some summaries flatten this into an absolute requirement; the text is more conditional."
  - q: "Does every AI decision need a human in the loop?"
    a: "No. The Guidance ties the level of human oversight to risk and materiality, with stronger review for higher-impact uses and for AI-initiated actions (¶40–43, ¶140, ¶152). The Annex shows the idea with a loan-underwriting example."
  - q: "Do banks need an AI inventory?"
    a: "Yes. The Guidance expects a maintained inventory of AI systems with ownership, documentation and version records (¶106–109), and records retained long enough to handle disputes, with the period set by the institution's own policy (¶104, ¶109)."
  - q: "What must banks tell customers about AI?"
    a: "Customers should be told when they are dealing with AI, be able to get an explanation, reach a human, and raise a grievance (¶149–153)."
  - q: "Can Elastic help with RBI AI compliance?"
    a: "Elastic provides capabilities and evidence for many expectations, such as grounded retrieval, role-based access, audit trails, observability, human-in-the-loop workflows and retention. The decisions, thresholds and policies stay with the bank. The full matrix in Part 15 shows both sides row by row."
cover:
    image: "/img/elastic/rbi-ai-guidance.png"
    alt: "A Banker's Field Guide to Responsible AI: RBI RAAI Guidance 2026, seven sutras around a central paragraph symbol"
    relative: false
    hidden: false
description: "RBI AI guidance explained paragraph by paragraph for bankers: the RAAI Guidance 2026, its 7 sutras, 10 Guidance areas, and how Elastic maps to each."
---

A customer asks your bank's chatbot about a prepayment charge. The bot answers confidently, and wrongly. The customer pays the wrong amount and complains. Who is responsible: the bank, the chatbot vendor, or the company that built the underlying model?

On 10 December 2026, the Reserve Bank of India answered this in writing. The institution that deployed the AI remains {{< q >}}fully accountable to its customers... regardless of the terms of its arrangement with the third party{{< /q >}} {{< c 117 >}}, and {{< q >}}remains responsible for services provided using Generative AI{{< /q >}}, with errors handled {{< q >}}consistently with the treatment of human errors{{< /q >}} {{< c 132 >}}.

That is one paragraph out of 175. The document is the **Guidance on Responsible Adoption of Artificial Intelligence (RAAI Guidance) in the Financial Sector, 2026** (RBI/2026-27/327). It is the culmination of a process that began with the FREE-AI Committee in 2024. This post is a field guide to it, written so that a banker with no AI background can use it as a reference.

*A personal note: this is my own reading of the Guidance. The views are mine, not my employer's, and nothing here is legal or regulatory advice.*

## How to read this post

- **Every claim about the Guidance carries a citation.** `¶117` means paragraph 117 of the [RBI document](https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13782&Mode=0); click it to open the source. "Guidance V" means the fifth numbered Guidance in the document; "Annex" is RBI's worked example.
- **RBI's own words are highlighted.** Text in this style is quoted verbatim from the Guidance (or the FREE-AI release), so you can tell the regulator's language from my commentary.
- **My opinions are labelled.** Where I interpret rather than quote, I say so. Where a widget is my illustration rather than RBI's rule, the caption says so.
- **Elastic appears throughout, and in depth in the last part.** Look for the green "Elastic angle" boxes at the end of each section, then [Part 15](#part-15--how-elastic-fits) for the full mapping, an agentic worked example and RBI's Annex replayed on Elastic. I work at Elastic, so treat those parts as a vendor's view. Where a decision stays with people, I say so and show how Elastic provides the workflow and the evidence.
- Not legal or compliance advice. Read the original.

First, find your starting point:

{{< raai "roles" >}}

---

## Part 1 · AI in five minutes (for people who run banks, not models)

You do not need to understand neural networks to govern AI. You do need a shared vocabulary. RBI's own definitions are deliberately broad: an **AI system** is a machine-based system that {{< q >}}infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions{{< /q >}} ({{< c "Glossary 4" >}}).

The terms that matter, in plain language, with where RBI uses them:

| Term | What it means for a banker | Where RBI mentions it |
|---|---|---|
| **Traditional ML model** | A statistical scorecard learned from data: credit score, fraud score, churn prediction. Not new, but covered. | Technique-agnostic scope {{< c 9 >}} |
| **Generative AI** | Systems that produce text, images or documents. Outputs can be {{< q >}}hallucinated, incomplete or inconsistent{{< /q >}}. | {{< c 131 >}} |
| **Hallucination** | A fluent, confident answer that is simply wrong. | {{< c 131 >}} |
| **RAG (retrieval-augmented)** | The AI first looks up your documents, then answers from them. The main way to keep answers grounded. | In scope {{< c 9 >}}; {{< q >}}retrieval of relevant information{{< /q >}} as a reliability measure {{< c 133 >}} |
| **AI agent** | An AI that pursues a goal by planning steps, calling tools and acting with limited human intervention at each step. | Definition {{< c "Glossary 1" >}}; Guidance VII.B |
| **Model drift** | The world changes, the model does not, and quality erodes slowly. | {{< c 95 >}} |
| **Red teaming** | Friendly attackers trying to make your AI misbehave. | {{< c "159–160" >}} |
| **Kill switch** | The ability to pause or disable AI actions fast. | {{< c 163 >}} |

Two ideas explain most of the Guidance.

**1. AI is probabilistic.** A calculator gives the same answer every time. A generative model does not. RBI asks that policies {{< q >}}take into account the probabilistic and evolving nature of AI systems, including that outputs may not be fully deterministic{{< /q >}} and that known limitations are {{< q >}}clearly understood and communicated to those who rely on AI outputs{{< /q >}} {{< c 19 >}}. That single sentence changes how you test, approve and monitor.

**2. An AI system is far more than a model.** RBI says the lifecycle {{< q >}}should extend beyond the underlying model and include data, prompts, retrieval mechanisms, interfaces, connected systems, third-party services and human processes{{< /q >}} {{< c 69 >}}. If your risk team validates only the model, they are validating a fraction of what can go wrong.

---

## Part 2 · What RBI actually issued

{{< raai "timeline" >}}

### What it is

- An **{{< q >}}umbrella, principle-based framework{{< /q >}}** {{< c 3 >}} that is a **{{< q >}}voluntary and non-prescriptive reference and practical resource{{< /q >}}** {{< c 4 >}}.
- It takes an {{< q >}}enabling and proportionate approach, recognising that responsible innovation and effective risk management are mutually reinforcing{{< /q >}} {{< c 5 >}}.
- It builds on the FREE-AI Committee report, the national India AI Governance Guidelines, and the Financial Stability Board's sound practices for AI {{< c 6 >}}.

### What "voluntary" does and does not mean

This is the single most misunderstood point, so read it carefully.

1. **The Guidance itself is voluntary** {{< c 4 >}}. It sets out recommended practices, not binding requirements.
2. **It does not switch off existing rules.** The sector is already subject to {{< q >}}technology-neutral regulations and directions that remain relevant to activities involving the use of AI{{< /q >}} {{< c 3 >}}. The Guidance {{< q >}}complement[s], and not substitute[s] or modif[ies]{{< /q >}} them, and entities {{< q >}}remain responsible for complying{{< /q >}} {{< c 7 >}}.
3. **It points to rules that do bite.** It says the Guidance on Regulatory Principles for Model Risk Management, 2026 {{< q >}}apply{{< /q >}} where AI relies on a model {{< c 70 >}}; the Master Direction on Outsourcing of IT Services {{< q >}}should be adhered to{{< /q >}} {{< c 111 >}}; the DPDP Act, 2023 must be adhered to {{< c 77 >}}; and AI security sits on top of the Cybersecurity Framework and the Master Direction on IT Governance, Risk, Controls and Assurance {{< c 155 >}}.
4. **It signals direction.** RBI {{< q >}}will also examine the need for more formal guidelines or directions{{< /q >}} as adoption widens {{< c 13 >}}.

> **My reading:** "voluntary" describes the legal status of this document, not the supervisory conversation. When a supervisor asks how you govern AI, this is the yardstick you will be measured against, and several of its building blocks already sit inside binding frameworks. Plan accordingly.

### Who is covered

The word that matters is **Entity**: anyone in {{< q >}}the AI value chain{{< /q >}}, including RBI-regulated and supervised entities, FinTechs, technology service providers, AI model developers, model providers and other third-party providers ({{< c "Glossary 5" >}}). An entity playing several roles should consider the Guidance relevant to each {{< c 8 >}}.

It applies {{< q >}}irrespective of the underlying AI technique{{< /q >}}, from traditional ML to deep learning, NLP, computer vision, generative AI, foundation and frontier models, retrieval-augmented systems and agentic AI {{< c 9 >}}.

It is **proportionate**: the extent of application depends on the entity, its role in the value chain, the materiality of the use case, and the autonomy and complexity of the system, with greater consideration where AI affects {{< q >}}customers, financial outcomes, compliance, critical operations, financial stability or other consequential decisions{{< /q >}} {{< c 10 >}}.

### How to read the verbs

RBI's drafting is precise. The verbs tell you how much room you have.

| Firmer ("should" with no hedge) | Softer ("consider", {{< q >}}where appropriate{{< /q >}}, {{< q >}}where warranted{{< /q >}}) |
|---|---|
| Maintain a Board-approved AI Strategy and Policy {{< c 18 >}} | {{< q >}}consider adopting{{< /q >}} a three-lines model {{< c 33 >}} |
| Do not deploy until assessment, testing and approvals are complete {{< c 89 >}} | Structured red-team exercises are for high-impact systems, scope proportionate {{< c 160 >}} |
| Tell customers when they interact with an AI system {{< c 149 >}} | Kill-switch {{< q >}}where warranted{{< /q >}} {{< c 163 >}} |
| Offer a choice of conventional non-AI channels {{< c 151 >}} | Continuity and exit arrangements {{< q >}}where appropriate{{< /q >}} {{< c "123–124" >}} |
| Extend grievance redressal to AI-assisted decisions {{< c 153 >}} | Progressive deployment {{< q >}}where appropriate{{< /q >}} {{< c 53 >}} |

> **Nuance:** most press summaries flatten these into "RBI wants a kill switch". The text says something more careful: build the ability to pause or disable AI-enabled actions, {{< q >}}including through an appropriate kill-switch mechanism, where warranted{{< /q >}} {{< c 163 >}}, and periodically test fallbacks {{< c 164 >}}. The difference matters when you decide what to build for a low-risk summariser versus a payments agent.

### A note on other summaries

You will see the Guidance summarised as "eight areas" (strategy and policy, innovation, lifecycle, third-party AI, evolving capabilities, customer protection, security, and oversight), for example in [News On AIR](https://newsonair.gov.in/rbi-issues-framework-for-responsible-adoption-of-ai-in-financial-sector/) and the [DEV Community post](https://dev.to/habib7442/rbis-new-ai-rulebook-for-banks-what-changes-for-you-your-bank-and-every-fintech-in-india-1gk3). Those are good orientation. The document itself is organised as **seven Parts and ten numbered Guidance** (the contents list in the RBI document), which is how this post is structured.

---

## Part 3 · The map: seven Parts, ten Guidance

{{< raai "framework" >}}

---

## Part 4 · The Seven Sutras (Guidance I)

RBI {{< q >}}adapted the Seven Sutras recommended by the FREE-AI Committee as the foundational principles for responsible AI{{< /q >}}. They are {{< q >}}mutually reinforcing and considered together{{< /q >}} {{< c 14 >}}, and {{< q >}}provide the foundation for the approach set out in the subsequent Parts{{< /q >}} {{< c 16 >}}.

{{< raai "sutras" >}}

> **Nuance:** the FREE-AI press release names the third sutra {{< q >}}Innovation over Restraint{{< /q >}} ([RBI](https://website.rbi.org.in/web/rbi/-/press-releases/report-of-the-committee-to-develop-a-framework-for-responsible-and-ethical-enablement-of-artificial-intelligence-free-ai-in-the-financial-sector)); the Guidance states it as {{< q >}}Innovation with Safeguards{{< /q >}} {{< c "15(3)" >}}. The softer framing pairs permission with proportionate safeguards, and keeps the line that risk alone should not block beneficial uses.

---

## Part 5 · Strategy and governance (Guidance II)

The Guidance opens its operating section with one instruction: treat AI as {{< q >}}a long-term strategic capability{{< /q >}} {{< c "22" >}}, guided by a Board-approved Strategy and Policy {{< c 18 >}}.

### What the Board must do

- **Approve** the AI strategy and policy and ensure resources, directly or through a Board Committee {{< c 28 >}}.
- **Understand enough to ask informed questions.** Entities {{< q >}}should facilitate appropriate AI skilling at the Board level{{< /q >}} {{< c 29 >}}.
- **Set an AI risk appetite**: the types and extent of AI risk the entity will accept, with defined boundaries {{< c "26–27" >}}.
- **Review the policy periodically** after technology changes, material incidents and emerging risks {{< c 21 >}}.

What belongs in the policy: objectives, governance and accountability, the approach to human involvement, data and security, customer protection and recourse, third-party arrangements, lifecycle, and assurance {{< c 20 >}}.

> **Question to ask first (¶25):** {{< q >}}Can this be achieved through a simpler AI or non-AI approach?{{< /q >}} RBI explicitly asks entities to consider this, weighing effectiveness, complexity, cost and risk {{< c 25 >}}. This is the most underrated sentence in the document. Plenty of problems are solved better by a rule, a query or a form.

### Shadow AI

Entities {{< q >}}should establish appropriate policy and controls for employee use of AI tools, whether internal or external{{< /q >}}, factoring in information sensitivity and whether a tool is publicly available {{< c 31 >}}. Employees using AI tools should be trained on permitted use, information handling, verifying outputs and escalating concerns {{< c 61 >}}. If your staff already paste customer text into public chatbots, this is where you start.

### Three lines of AI responsibility

{{< raai "lines" >}}

### Materiality, risk tiers and proportionate oversight

RBI asks every entity to define **materiality** (likelihood and impact of adverse outcomes) and set **risk tiers**, {{< q >}}such as low, medium and high{{< /q >}}. The factors it lists are number and nature of customers or transactions affected, consequence of an incorrect output, influence on access to financial services, sensitivity of information, degree of autonomy, reversibility, and implications for operations or the wider system {{< c "35–37" >}}.

Its own example: {{< q >}}a credit decisioning use case should warrant a higher risk tier than an internal document summarisation use case{{< /q >}} {{< c 90 >}}.

{{< raai "tier" >}}

> **Nuance (¶38):** {{< q >}}Technical complexity, the use of a particular AI technique, or the availability of human oversight may not, by itself, determine the risk tier where the potential impact of the use case is significant.{{< /q >}} A simple model with a human click-through can still be High if it controls access to credit. A complex model summarising internal notes can still be Low.

### How much human involvement?

RBI does not say "always keep a human in the loop". It says match human involvement to the consequences, document the rationale and review it, and, crucially, make sure humans who are meant to intervene have {{< q >}}sufficient information, authority and ability{{< /q >}} to do so {{< c "40–43" >}}.

{{< raai "spectrum" >}}

{{% ea %}}
Strategy, appetite and approvals are yours; no platform replaces them. What Elastic can give the Board is **visibility**: an index of your AI inventory (owner, tier, model, autonomy, incidents) with dashboards for senior management and the second line {{< c "106–107" >}}, and separate Spaces or deployments so sandbox work stays apart from production. An approval for onboarding a new AI use case can itself run as an [Elastic Workflow with a human approval step](https://www.elastic.co/docs/explore-analyze/workflows/authoring-techniques/human-in-the-loop). See the [full mapping](#the-full-matrix).
{{% /ea %}}

---

## Part 6 · Innovation (Guidance III and IV)

A common misreading is that this Guidance is about restriction. Read Guidance III and IV: a meaningful share of the operative text (¶46–66) is about enabling experimentation.

**Start from a need, not a technology.** Opportunities should be identified {{< q >}}based on clearly defined customer, business or operational needs and expected outcomes, rather than solely on the availability of a particular technology{{< /q >}} {{< c 47 >}}. Keep a pipeline of use cases for prioritisation {{< c 48 >}}.

**Use AI to widen access.** RBI calls out {{< q >}}Indian-language, voice, translation, transcription, document-assistance and assistive applications{{< /q >}} to address {{< q >}}linguistic, digital, geographic and accessibility needs{{< /q >}} {{< c 49 >}}. This is inclusion expressed as an opportunity, not only a risk.

**Experiment inside boundaries.** Provide avenues for proofs of concept, pilots and controlled trials {{< q >}}within defined boundaries{{< /q >}} {{< c "50–51" >}}.

**Scale on evidence.** Prefer limited roll-outs, shadow or controlled pilots, and phased scaling; scale with monitoring that grows with impact {{< c 53 >}}. And be ready to stop: {{< q >}}modifying, restricting or discontinuing AI applications where experience indicates that their benefits do not justify the associated risks{{< /q >}} {{< c 54 >}}.

### The enablers (Guidance IV)

| Enabler | What RBI asks | Para |
|---|---|---|
| **Data** | Reliable pipelines for sourcing, labelling and maintaining data; governed data that is discoverable; ethical use of alternative, synthetic or simulated data | {{< c "55–57" >}} |
| **Infrastructure** | Controlled testing environments with {{< q >}}controlled access to approved models, tools, datasets and computing environments{{< /q >}} and safeguards on external connectivity | {{< c "58–60" >}} |
| **Skills** | AI literacy across business, technology, data, risk, compliance, security, legal and audit | {{< c "61–62" >}} |
| **Collaboration** | Share non-sensitive practices; industry bodies to provide benchmarks and reference datasets, which {{< q >}}complement, but not replace{{< /q >}} your own assessment | {{< c "63–66" >}} |

{{% ea %}}
Proofs of concept are cheap to start on your own governed data: [hybrid search with `semantic_text`](https://www.elastic.co/docs/solutions/search/hybrid-semantic-text) gets a grounded prototype running without a separate vector database {{< c "50–51" >}}. Separate deployments make controlled test environments {{< c "59–60" >}}, and multilingual embedding models through the [Inference API](https://www.elastic.co/docs/api/doc/elasticsearch/group/endpoint-inference) support the Indian-language access RBI encourages {{< c 49 >}}.
{{% /ea %}}

---

## Part 7 · The lifecycle (Guidance V)

This is the heart of the Guidance in volume (¶68–109) and in practical consequence. The guiding sentence: {{< q >}}assess the use case, govern data, test before deployment, monitor, reassess changes, be ready to suspend{{< /q >}} (Guidance V preamble).

{{< raai "lifecycle" >}}

Five things that are easy to miss:

**1. Quiet failure is the dangerous kind.** Monitoring should be {{< q >}}attentive to model or data drift, gradual performance degradation and deterioration in outcomes, which may not trigger the same alerts as sudden failures{{< /q >}} {{< c 95 >}}. Historical data should be checked for whether patterns {{< q >}}remain relevant{{< /q >}} after changes in customer behaviour, products, markets or the economy {{< c 79 >}}.

**2. Changing a prompt is a change.** RBI lists retraining, fine-tuning, {{< q >}}changes to prompts or configuration, updates to underlying models, changes to retrieval sources, software or infrastructure updates, or changes in connected systems{{< /q >}} as ways an AI system changes. Material changes need reassessment before going live, and you need version records so an earlier version can be identified or restored {{< c "98–100" >}}.

**3. Approval is not a new bureaucracy.** AI-specific assessment should be folded into your existing product approval process alongside credit, market and operational risk, with a risk tier confirmed and, where appropriate, calibrated deployment or enhanced early monitoring {{< c "90–92" >}}.

**4. Decide in advance when to pull the plug.** Establish triggers for suspension or withdrawal: material deterioration, unexpected behaviour, security incidents, unacceptable customer outcomes, control failures. Responses range from restricting functionality to reverting to an earlier version or withdrawing the system. On decommissioning, give notice and retain records {{< q >}}sufficient to address disputes or queries{{< /q >}} for a period set by internal policy {{< c "102–104" >}}.

**5. Keep an AI inventory.** Not a spreadsheet of tools: a living record of every AI system and material use case, including experiments and retired systems {{< c 106 >}}, with purpose, accountable owner, risk classification, model or technology, key data and external dependencies, degree of autonomy and human involvement, testing status, material changes and significant incidents {{< c 107 >}}.

> **Testing, in RBI's words:** functionality, performance, reliability, robustness, security, fairness, explainability, data suitability and customer experience; plus foreseeable failure conditions such as unexpected inputs and connected-system interactions; using back-testing, scenario and stress testing, SME review or simulation {{< c "85–87" >}}. If your model validation covers only accuracy, this is the gap.

{{% ea %}}
Most of Guidance V is about **evidence over time**. [LLM observability](https://www.elastic.co/docs/solutions/observability/apps/llm-observability) and [anomaly detection](https://www.elastic.co/docs/explore-analyze/machine-learning/anomaly-detection) cover monitoring and drift signals {{< c "94–96" >}}; [ILM](https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management) handles retention for disputes {{< c 104 >}}; [snapshots](https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore) help roll back retrieval indices {{< c 100 >}}. The AI inventory is something you build on Elastic from indices and dashboards; there is no built-in registry product {{< c "106–107" >}}.
{{% /ea %}}

---

## Part 8 · Third-party AI (Guidance VI)

Most banks will buy AI before they build it. Guidance VI is the vendor-management chapter, and its core is one paragraph:

> {{< q >}}An Entity deploying or relying on a third-party AI System remains fully accountable to its customers for the use of the AI System and outcomes arising from such use, regardless of the terms of its arrangement with the third party.{{< /q >}} {{< c 117 >}}

{{< raai "accountability" >}}

### Due diligence: trust, but verify

Before relying on a third-party system, understand its {{< q >}}core capabilities, limitations, data flows, material dependencies, security and privacy practices{{< /q >}}. You may rely on certifications, but should also {{< q >}}undertake its own assessment, as considered appropriate{{< /q >}}. Where information is incomplete, {{< q >}}assess and document the resulting limitations and apply appropriate compensating controls, such as additional testing, monitoring, restricted use, contractual safeguards or human oversight{{< /q >}} {{< c "112–114" >}}. This is practical: it admits that foundation-model vendors will not always tell you everything.

### Contracts and data

Arrangements should cover {{< q >}}permitted use, data handling, ownership, confidentiality, security, material changes, incident notification, information and assurance access, subcontracting, continuity and termination{{< /q >}} {{< c 115 >}}. Before sending data to a third-party AI service, know how it is {{< q >}}collected, processed, stored, retained and, where applicable, used for training, fine-tuning or improving the service{{< /q >}} {{< c "118–119" >}}, and consider cross-border implications.

### Concentration and exit

Entities should consider whether {{< q >}}reliance on common AI models, cloud platforms or other critical providers create concentration or correlated-failure risks{{< /q >}} {{< c "120–122" >}}. Plan continuity at adoption: alternative providers or models, manual processes, degraded-service modes, and exit arrangements covering data portability, transition assistance and orderly termination {{< c "123–124" >}}.

### The providers' side

AI providers and TSPs *should*: document intended use, limitations, training-data characteristics (where permissible) and performance boundaries; tell you promptly about material limitations or degradation; give agent permission controls; and give {{< q >}}reasonable advance notice{{< /q >}} of model changes {{< c "126–129" >}}. These are expectations of providers, not contractual rights. Your contract is where they become enforceable.

> **My reading:** model-version updates are the new software patch Tuesday, except the "patch" can silently change decisions. The Annex dramatises exactly this (step 9 below). Contract for notice, keep a regression suite, and never auto-upgrade a Tier-High model.

{{% ea %}}
Model-agnosticism is the practical answer to concentration risk. The [Inference API](https://www.elastic.co/docs/api/doc/elasticsearch/group/endpoint-inference) lets you connect different providers or your own hosted model behind the same retrieval layer {{< c "122–124" >}}; see my [LiteLLM walkthrough](/blogs/vector-search-with-litellm-elasticsearch/). Where data sits is a deployment choice, including [self-managed](https://www.elastic.co/docs/deploy-manage/deploy/self-managed) {{< c 119 >}}. Contracts and due diligence stay with you.
{{% /ea %}}

---

## Part 9 · Generative and agentic AI (Guidance VII)

RBI frames this Part with a candid admission: AI {{< q >}}at times generate[s] outputs that are not on expected lines{{< /q >}} {{< c 130 >}}.

### Generative AI

- **Assume outputs can be wrong** and calibrate reliance to consequences {{< c 131 >}}.
- **You own the errors**, handled consistently with human errors {{< c 132 >}}.
- **Make it reliable** through {{< q >}}trusted sources, retrieval of relevant information, defined response boundaries, automated checks or human review{{< /q >}} {{< c 133 >}}.
- **Test under variation** of prompts, context and models, including manipulated outputs {{< c 134 >}}.
- **Customer-facing content** must be accurate, not misleading, and {{< q >}}appropriately indicated{{< /q >}} as AI-generated {{< c 135 >}}.
- **Anticipate misuse**: impersonation, manipulated communications, misleading documents, circumventing processes {{< c 136 >}}.

### Agentic AI

An agent can {{< q >}}pursue a defined objective with a degree of autonomy{{< /q >}}, invoking tools and acting with {{< q >}}limited / no human intervention at each individual step{{< /q >}} ({{< c "Glossary 1" >}}). That is where RBI asks for {{< q >}}additional caution, particularly for external or consumer-facing applications{{< /q >}} {{< c 137 >}}:

1. **Is autonomy suitable at all?** Consider customer, financial, legal and reputational consequences {{< c 138 >}}.
2. **Define scope tightly.** Actions, systems, data and tools; permissions limited to what is necessary and reviewed {{< c 139 >}}.
3. **Split autonomous vs. approved actions**, with more human control as consequences grow {{< c 140 >}}.
4. **Watch for compounding errors** when agents chain tools, APIs and other AIs {{< c 141 >}}.
5. **Make it reconstructable and stoppable.** Material actions must be identifiable and reconstructable, with means to {{< q >}}intervene, override, suspend or terminate the system independently of the AI Agent{{< /q >}} {{< c 142 >}}.
6. **Govern the inputs.** Understand what knowledge sources and connected systems influence an output, and monitor changes to them {{< c "143–144" >}}.

{{< raai "agent" >}}

> **Nuance:** {{< q >}}independently of the AI Agent{{< /q >}} {{< c 142 >}} is a design constraint. The off switch cannot depend on the agent's own cooperation or sit inside its tool set.

{{% ea %}}
Grounding is Elastic's home turf: retrieve from trusted, current sources before the model answers {{< c 133 >}}, constrain what an agent can touch with scoped, read-only tools and per-identity permissions {{< c 139 >}}, and put a person in front of consequential actions with [Workflows human-in-the-loop steps](https://www.elastic.co/docs/explore-analyze/workflows/authoring-techniques/human-in-the-loop) {{< c 140 >}}. For the details, jump to [Agentic AI on Elastic](#agentic-ai-on-elastic-a-worked-example).
{{% /ea %}}

---

## Part 10 · Protecting the customer (Guidance VIII)

AI {{< q >}}can reduce human interaction and give rise to risks of unfair or inappropriate outcomes for customers{{< /q >}} {{< c 146 >}}, so Guidance VIII starts from a principle: AI {{< q >}}should not diminish a customer's ability to understand or seek review of an AI-assisted interaction or outcome{{< /q >}} {{< c 147 >}}.

{{< raai "journey" >}}

Details worth noting:

- **Disclosure is direct:** {{< q >}}provide clear and transparent information that the customer is interacting with an AI-based system{{< /q >}} {{< c 149 >}}.
- **Explanation is proportionate:** where AI materially influences a decision affecting a customer, give {{< q >}}an understandable explanation of the principal factors{{< /q >}}, with extent {{< q >}}proportionate to the nature and significance of the decision{{< /q >}} {{< c 150 >}}. The Guidance sets no format or turnaround time. I would expect that to be where supervisory expectations firm up first.
- **A non-AI channel must exist.** {{< q >}}Customers should be provided a choice to interact through conventional, non-AI channels{{< /q >}} {{< c 151 >}}.
- **Human reviewers need real authority** to {{< q >}}review and, where appropriate, correct or override{{< /q >}} {{< c 152 >}}.
- **No parallel complaints system.** Existing grievance redressal extends to AI-assisted decisions {{< c 153 >}}.
- **Customer data** for training, fine-tuning or personalisation must stay within permitted purpose and consent {{< c 154 >}}.

{{% ea %}}
Elastic can store the **evidence** customers and reviewers need: the passages an answer was based on {{< c 150 >}}, and it can route escalations to an officer through a human-in-the-loop approval or input step and record who reviewed or overrode an AI-assisted outcome {{< c 152 >}}. Disclosure wording, the human channel and grievance routing are your process.
{{% /ea %}}

---

## Part 11 · Security and resilience (Guidance IX)

AI adds attack surfaces that traditional security frameworks do not name. RBI asks entities to consider AI-specific approaches {{< q >}}in addition to{{< /q >}} the existing cybersecurity framework {{< c 155 >}}.

{{< raai "attack" >}}

- **Protect the whole stack**: models, data, prompts, credentials and the environments they run in {{< c 157 >}}.
- **Test adversarially**, including attempts to circumvent safeguards, induce unsafe or discriminatory outputs and extract sensitive information; structured red-teaming for high-impact systems; findings must feed back into validation and monitoring {{< c "159–161" >}}.
- **Fail safely.** Systems {{< q >}}should be designed to operate safely where the underlying model, data source, connected system or external service becomes unavailable, compromised or operates outside its parameters{{< /q >}} {{< c 162 >}}.
- **Have fallbacks and a kill switch** where warranted, including human or conventional fallback, alternative models, restricted functionality and the ability to suspend AI-enabled actions {{< c 163 >}}, and **test them** so critical services continue {{< q >}}without reliance on AI, for a reasonable period{{< /q >}} {{< c 164 >}}.

{{% ea %}}
Least-privilege access with [document- and field-level security](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level) {{< c 157 >}}, [audit logging](https://www.elastic.co/guide/en/elasticsearch/reference/current/enable-audit-logging.html), detection over AI telemetry {{< c 158 >}}, and a keyword fallback that keeps working when the model is down {{< c "163–164" >}}. The pattern is in [Part 15](#reference-pattern).
{{% /ea %}}

---

## Part 12 · Assurance and oversight (Guidance X)

Accountability {{< q >}}continues beyond deployment{{< /q >}} (Guidance X preamble). The four practices:

1. **Monitor and validate** against intended purpose and approved parameters, retaining enough information for investigation and review, and detect when a system's risk profile changes enough to warrant revalidation or suspension {{< c "166–167" >}}.
2. **Detect and respond to incidents**: unauthorised access, data compromise, manipulation, anomalous or unsafe behaviour; investigate, and isolate, restrict, suspend or disable; do root-cause analysis and feed learnings back {{< c "168–170" >}}.
3. **Independent review**: consistent with three lines of defence, internal audit gives assurance on AI governance and controls, supplemented by qualified external expertise where necessary {{< c "171–173" >}}.
4. **Disclose publicly**, proportionately: AI strategy and areas of use, governance and responsible innovation approach, and measures for trustworthy AI {{< c "174–175" >}}.

> **Nuance:** I did not find an AI-specific obligation in this Guidance to report incidents to the RBI. Existing incident-reporting requirements continue to apply by virtue of ¶7. Check how your current obligations read across to AI incidents.

{{% ea %}}
One place for the monitoring data, audit trail (including Kibana audit events for agent and tool changes) and incident cases that internal audit will ask for {{< c "166–172" >}}: observability for performance, security analytics and [cases](https://www.elastic.co/docs/solutions/security/investigate/cases) for incidents, and retention for the records. Dashboards can be shared with the second and third lines.
{{% /ea %}}

---

## Part 13 · The RBI's own worked example: AI in loan underwriting

The Annex is the best page in the document for anyone who learns by example. A bank wants a third-party AI to recommend personal loan decisions to an authorised credit officer; the final decision stays with the bank.

{{< raai "annex" >}}

Read the Annex as a model of *what good looks like*: PoC before production, vendor opacity compensated by the bank's own testing, a human with authority, controlled roll-out, monitoring that catches what testing missed, a vendor update that is tested and deferred, and finally a decision to **narrow** the system rather than defend it. That last step is the cultural point: reverting some cases to conventional assessment is a success of governance, not a failure of AI.

{{% ea %}}
You can see how the ten steps of this example map to Elastic capabilities in [The Annex, replayed on Elastic](#the-annex-replayed-on-elastic).
{{% /ea %}}

---

## Part 14 · Reading between the lines

These are my observations, not RBI's words. Each rests on the paragraphs cited.

1. **It regulates systems, not models.** Prompts, retrieval sources, tools and human workflows are in scope {{< c 69 >}}. Governance teams organised around "model validation" will need a wider lens.
2. **It treats AI like a person on the payroll.** Errors are handled {{< q >}}in a manner consistent with the treatment of human errors{{< /q >}} {{< c 132 >}}; humans must have authority {{< c 43 >}}; there are three lines of oversight {{< c 33 >}}. That is a familiar mental model for banks, and it is the right one.
3. **Proportionality is both relief and trap.** A smaller entity can scale practices down {{< c 34 >}}, but "proportionate" must be justified and documented, for instance the human-involvement rationale {{< c 41 >}}.
4. **Evidence is the deliverable.** Inventory, reconstructable agent actions, monitoring records, version history, retained records for disputes {{< c "100, 104, 107, 142, 166" >}}. The theme is: be able to show your work.
5. **Open questions remain.** The text sets no format or timeline for customer explanations {{< c 150 >}}, no fixed retention period (per internal policy) {{< c "104, 109" >}}, and no standard accuracy, fairness or explainability test. Industry benchmarking is encouraged but explicitly {{< q >}}complement, but not replace{{< /q >}} your own assessment {{< c 65 >}}. Expect these to firm up if RBI moves to directions {{< c 13 >}}.
6. **The competitive angle.** Public disclosure of AI approach {{< c "174–175" >}} turns governance into something customers and counterparties can compare.

### Where are you today?

{{< raai "checklist" >}}

---

## Part 15 · How Elastic fits

*Full disclosure: I work at Elastic. No product makes a bank "RAAI-compliant", because strategy, risk appetite, approvals and customer duties are decisions that people make. But almost every expectation in the Guidance asks for something a platform can do: hold the record, enforce access, retrieve the right evidence, watch for change, raise an alarm. This section shows how, expectation by expectation, and where a capability is not a ready-made feature, it says what to assemble.*

The Guidance keeps returning to the same few technical needs: grounded answers, least-privilege access, traceability, monitoring, resilience and portability. Elastic's search, observability and security capabilities line up with them. Each row below pairs what RBI expects with what Elastic offers, and names the part that stays with your people: the decisions, thresholds and policies are yours, while Elastic supplies the capability and the evidence.

### The Elastic platform, surveyed

Before mapping anything, I went through the platform layer by layer: search, agents and automation, observability, security, platform governance, and deployment. Browse the layers below, then see how they line up with the Guidance.

{{< raai "ecosystem" >}}

### Reference pattern

The diagram reads left to right as a data flow and top to bottom as the AI lifecycle from Guidance V. The strip across the top lists the nine lifecycle stages and the Elastic component each relies on; the matching number badges on every block show where each stage lives in the architecture. The pills carry the RBI paragraph numbers. Click a stage to light up the blocks that support it, or click a block to see its paragraphs.

{{< raai "arch" >}}

The same mapping in table form. RBI labels these stages A to I in the Guidance; I number them 1 to 9 here to keep them distinct from the paragraph numbers.

| Stage | RBI | Where it lives on Elastic |
|---|---|---|
| **1 · Use case assessment and design** | {{< c "71–76" >}} (V.A) | AI inventory in Elasticsearch; an approval workflow with a human step for onboarding a new use case |
| **2 · Data governance** | {{< c "77–80" >}} (V.B) | Ingest pipelines, redaction and NER; document- and field-level security |
| **3 · Develop, procure, configure** | {{< c "81–83" >}} (V.C) | Hybrid retrieval, Agent Builder tools, Inference API so the model stays swappable |
| **4 · Testing** | {{< c "84–88" >}} (V.D) | Evaluation workflows, retrieval tests, adversarial prompt results indexed for review |
| **5 · Approval and deployment** | {{< c "89–93" >}} (V.E) | Workflow approval step; scoped privileges and API keys at go-live |
| **6 · Monitoring** | {{< c "94–97" >}} (V.F) | LLM observability, anomaly detection, alerting, SLOs |
| **7 · Changes and reassessment** | {{< c "98–100" >}} (V.G) | Audit events for agent and tool changes, a change-log index, re-run evaluations |
| **8 · Suspension and decommissioning** | {{< c "101–105" >}} (V.H) | Key revocation, lexical or human fallback, snapshots and lifecycle-managed retention |
| **9 · Documentation and inventory** | {{< c "106–109" >}} (V.I) | Index of record, dashboards for owners and audit |

### The mapping, theme by theme

Twelve themes, each tied to the paragraphs that drive it. Availability varies by version, deployment type and subscription, so check the linked docs for yours.

**1. Grounded answers, fewer hallucinations** ({{< c "131, 133, 143–144" >}})
RBI names {{< q >}}trusted sources{{< /q >}} and {{< q >}}retrieval of relevant information{{< /q >}} as reliability measures {{< c 133 >}}. In Elastic, this is [hybrid search](https://www.elastic.co/docs/solutions/search/hybrid-semantic-text): keyword and vector retrieval fused with reciprocal rank fusion, `semantic_text` fields for embeddings, and a reranking retriever for precision. Embedding and rerank models are served through the [Inference API](https://www.elastic.co/docs/api/doc/elasticsearch/group/endpoint-inference) or the Elastic Inference Service, which Elastic has [extended with multilingual Jina embeddings and rerankers](https://www.elastic.co/search-labs/blog/jina-rerankers-elastic-inference-service); validate quality on your own Indian languages before relying on them {{< c 49 >}}. The retrieved passages can be returned *with* the answer, which supports the explanation duty {{< c 150 >}} and RBI's requirement to understand what influences an output {{< c 144 >}}.

**2. Least privilege for humans, apps and agents** ({{< c "31, 139, 157" >}})
[Document- and field-level security](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level) restrict which documents and fields a role can read, and [user authentication](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/user-authentication) integrates with enterprise identity through realms such as SAML and OIDC. [Agent Builder](https://www.elastic.co/docs/explore-analyze/ai-features/elastic-agent-builder) governs access through privileges, and per the [permissions](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/permissions) and [MCP server](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server) docs, MCP tool calls are limited by the calling identity's permissions. API keys inherit the privileges of their creator. This is the technical counterpart of ¶139's "permissions should be limited to what is necessary". Check licensing and version requirements for Agent Builder in your environment.

**3. Reconstructable actions and audit trail** ({{< c "98, 142, 166, 169" >}})
Elasticsearch and Kibana [audit logging](https://www.elastic.co/guide/en/elasticsearch/reference/current/enable-audit-logging.html) record security-relevant events. For agents specifically, Kibana records audit events when agents, tools and skills are created, updated or deleted and when conversations are created; conversation history is persisted; and [Agent Builder traces can be collected](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/collect-traces), with an option to include the agent's system prompt. That lets you answer "who changed the agent, and what did it do?", which matters because RBI treats prompt and configuration changes as changes {{< c 98 >}}. I did not find a built-in version history or diff for agent instructions, so keep your own change record (a small index of instruction versions is enough).

**4. Monitoring quality and drift** ({{< c "94–97, 166–167" >}})
[LLM observability](https://www.elastic.co/docs/solutions/observability/apps/llm-observability) covers latency, token usage, errors and prompts/responses for providers such as Amazon Bedrock, Azure OpenAI and Google Vertex AI. [EDOT and OpenTelemetry](https://www.elastic.co/docs/reference/opentelemetry/use-cases/llms/) add application-level tracing of LLM calls (documented as tech preview, with coverage that varies by language). [Anomaly detection](https://www.elastic.co/docs/explore-analyze/machine-learning/anomaly-detection) finds departures from normal; [alerting](https://www.elastic.co/docs/explore-analyze/alerting/alerts) and [SLOs](https://www.elastic.co/docs/solutions/observability/incident-management/service-level-objectives-slos) turn thresholds into action {{< c 96 >}}. One caution: *accuracy* drift is not detected automatically. Log evaluation scores or outcomes per release, then trend them. Elastic stores and alerts on the signal; you define it.

**5. Incident response and AI-specific threats** ({{< c "158, 168–170" >}})
Detection rules, alerts and [cases](https://www.elastic.co/docs/solutions/security/investigate/cases) support the detect-investigate-contain-learn loop. Elastic Security Labs [announced 143 detection rules for AI agents and LLM platforms](https://elastic.co/security-labs/blog/ai-security-detection-rules-coding-agents-mcp) mapped to [MITRE ATLAS](https://elastic.co/security-labs/blog/mitre-atlas-elastic-security-detection-coverage) with Elastic 9.6; that is vendor material, so confirm coverage in your version's release notes and against ¶158's list. [Attack Discovery](https://www.elastic.co/docs/solutions/security/ai/attack-discovery) uses an LLM to correlate alerts for the SOC (documented as technical preview in serverless).

**6. Data protection and PII** ({{< c "77–80, 119, 154" >}})
The [redact processor](https://www.elastic.co/docs/reference/enrich-processor/redact-processor) masks sensitive values before indexing. For free-text, you can [import a named-entity-recognition model](https://www.elastic.co/docs/explore-analyze/machine-learning/nlp/ml-nlp-ner-example) and run it in an ingest pipeline to find people, locations and organisations; general identifiers such as account numbers need custom patterns. Per-field permissions limit exposure afterwards. On Elastic Cloud Hosted, [customer-managed encryption keys](https://www.elastic.co/docs/deploy-manage/security/encrypt-deployment-with-customer-managed-encryption-key) are available with the Enterprise subscription; for self-managed clusters, disk-level encryption is your responsibility.

**7. Concentration risk, exit and portability** ({{< c "120–124" >}})
The [Inference API](https://www.elastic.co/docs/api/doc/elasticsearch/group/endpoint-inference) lets you connect different model providers or your own hosted models behind the same search and agent layer, so a model or vendor can be swapped without re-architecting retrieval. I showed one such pattern in [Vector search with a private model using LiteLLM and Elasticsearch](/blogs/vector-search-with-litellm-elasticsearch/). One honest caveat: Elastic is itself a dependency under ¶120. The mitigations are real (self-managed deployment, snapshot-based export, open APIs), but include the platform in your own concentration assessment.

**8. Resilience, fallback and a stoppable system** ({{< c "142, 162–164" >}})
Replicas, [cross-cluster replication](https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication) and [snapshots](https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore) address availability and recovery; [cross-cluster search](https://www.elastic.co/docs/deploy-manage/remote-clusters) can treat an unavailable remote cluster as optional rather than failing the whole query. Keep *lexical* search working when embedding or LLM services are down, so the {{< q >}}fallback to a human or conventional process{{< /q >}} {{< c 163 >}} is a real service. For a hard stop, invalidating an [API key](https://www.elastic.co/docs/deploy-manage/api-keys/elasticsearch-api-keys) or revoking the agent's role removes its data access independently of the agent {{< c 142 >}}.

**9. Retention, inventory and documentation** ({{< c "104, 106–109" >}})
[Index lifecycle management](https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management) and [data tiers](https://www.elastic.co/docs/manage-data/lifecycle/data-tiers) retain and age interaction and decision records on your schedule; [searchable snapshots](https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/searchable-snapshots) (Enterprise) keep long histories searchable at lower cost. An AI inventory is something you build, not a product you switch on: index each system's record (owner, tier, model, data, testing status, incidents) and build dashboards for the second line and audit.

**10. Human oversight and approval, built in** ({{< c "40–43, 137–140, 152" >}})
This is where the platform goes beyond building blocks. [Elastic Workflows](https://www.elastic.co/docs/explore-analyze/workflows/steps) has [human-in-the-loop steps](https://www.elastic.co/docs/explore-analyze/workflows/authoring-techniques/human-in-the-loop): [`waitForApproval`](https://www.elastic.co/docs/explore-analyze/workflows/steps/wait-for-approval) pauses a run for an approve-or-reject decision, and [`waitForInput`](https://www.elastic.co/docs/explore-analyze/workflows/steps/wait-for-input) collects a structured form (notes, severity, a choice). The run waits, shows as waiting in execution history, and resumes with the person's response. Because [workflows can be exposed to agents as tools](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/agents-and-workflows), an agent can *request* an action while the action itself runs only after a person approves it. That is RBI's split between autonomous actions and those needing human approval {{< c 140 >}}, with a recorded decision for reconstruction {{< c 142 >}}. Two design points from the Guidance: the approver needs {{< q >}}sufficient information, authority and ability{{< /q >}} {{< c 43 >}}, so put the evidence in the approval message; and decide who may approve, then check how approver identity is enforced in your version. The docs describe this as available from Elastic Stack 9.4, and individual steps can differ in maturity, so confirm for your release.

**11. Testing and evaluation** ({{< c "84–88, 99, 134, 166" >}})
RBI wants testing for fairness, explainability and foreseeable failure {{< c "85–86" >}}, and reassessment after changes {{< c 99 >}}. Elastic Search Labs has published an [LLM-as-a-judge evaluation built as a Workflow](https://www.elastic.co/search-labs/blog/rag-evaluation-elasticsearch-workflows) that scores correctness, faithfulness and context relevance, and describes [how it evaluates its own agent](https://www.elastic.co/search-labs/blog/ai-agent-evaluation-elastic). Run that as a regression suite whenever the model, prompt or retrieval source changes. An LLM judge has its own biases, so pair it with subject-matter-expert review {{< c 87 >}}.

**12. Residency, certification and deployment choice** ({{< c "111–114, 119" >}})
Elastic Cloud Hosted lists [regions](https://www.elastic.co/docs/reference/cloud/cloud-hosted/regions) in Mumbai on AWS and GCP and Central India (Pune) on Azure, and Serverless is listed in Mumbai on GCP; region pages change, so check the current one. Self-managed deployment suits banks that need data on their own infrastructure, and a FIPS-compliant mode is documented for self-managed and Kubernetes (ECK) clusters. The [Trust Center](https://www.elastic.co/trust) lists Elastic's audit and certification portfolio (including SOC 2 and ISO 27001), with downloadable reports; confirm the current scope there. Treat Elastic like any third party under ¶112–114: do your own assessment, and remember that RBI's outsourcing rules {{< c 111 >}} stay yours to apply.

### Agentic AI on Elastic: a worked example

Guidance VII.B is where RBI asks for the most caution, so here is one concrete design. The scenario is an assistant that helps customers and service staff answer "why was my card transaction declined?", and, when needed, raise a dispute. It is my illustration, not an RBI example.

| Design decision | How it looks on Elastic | RBI |
|---|---|---|
| **Decide the autonomy first.** The agent reads, answers and explains. Anything that changes something (raise a dispute, place a temporary hold) is an *action* and is not autonomous. | Reads happen through read-only tools. Actions exist only as workflow tools (next rows), never as free-form agent abilities. | {{< c "138, 140" >}} |
| **Give it explicit, narrow tools.** One read-only, parameterised query over a declines index; one search tool over policy documents. | [Agent Builder tools](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools) (index search, ES\|QL, MCP and workflow tools; check the docs for the types in your version). | {{< c 139 >}} |
| **Run it under its own least-privilege identity.** It can read only those indices, only the customer's own records, and not the sensitive fields. | [Roles with document- and field-level security](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level) and scoped [API keys](https://www.elastic.co/docs/deploy-manage/api-keys/elasticsearch-api-keys); Agent Builder [privileges](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/permissions). | {{< c "139, 157" >}} |
| **Put a person in front of every action.** The agent asks for "raise dispute"; the workflow pauses; an officer sees the case summary and the evidence, then approves, rejects or amends. | A [workflow tool](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/agents-and-workflows) with a [`waitForApproval`](https://www.elastic.co/docs/explore-analyze/workflows/steps/wait-for-approval) or [`waitForInput`](https://www.elastic.co/docs/explore-analyze/workflows/steps/wait-for-input) step. Approve runs the action through a connector; reject tells the customer a person will follow up. Decision and approver stay in execution history. | {{< c "40–43, 140, 152" >}} |
| **Ground every answer.** Retrieve the relevant policy and decline-reason text first, and show the passages used. | [Hybrid search](https://www.elastic.co/docs/solutions/search/hybrid-semantic-text) over governed content. | {{< c "133, 143, 150" >}} |
| **Add automated checks and the AI notice.** Stamp the response as AI-generated; log it; run follow-up checks. | Agents can be assigned [pre-execution and post-execution workflows](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/agents-and-workflows). Whether a post-execution step can block a reply before the user sees it depends on your design, so test that. | {{< c "133, 135, 149" >}} |
| **Make it reconstructable.** Record each turn: question, retrieved passages, tool calls, model and version. | Kibana audit events for agent, tool and conversation changes, persisted [conversation history](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/custom-agents) and [collected traces](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/collect-traces), plus a data stream you design for model and version. | {{< c "142, 166" >}} |
| **Watch for odd behaviour.** Unusual tool-call volume, new query shapes, token spikes, error rates. | [LLM observability](https://www.elastic.co/docs/solutions/observability/apps/llm-observability), [anomaly detection](https://www.elastic.co/docs/explore-analyze/machine-learning/anomaly-detection) and [alerting](https://www.elastic.co/docs/explore-analyze/alerting/alerts). | {{< c "141, 167" >}} |
| **Control the knowledge it reads.** Treat the policy index as a change-controlled asset: tight write permissions, alerts on changes. | Write privileges in roles; audit events on the index. | {{< c 144 >}} |
| **Keep a stop that does not depend on the agent.** Revoke its key; fall back to plain keyword search and a human. | [API key](https://www.elastic.co/docs/deploy-manage/api-keys/elasticsearch-api-keys) invalidation cuts data access independently of the agent; lexical search keeps working without a model. | {{< c "142, 163" >}} |

What remains yours: the policy on which actions need approval and who may approve {{< c "40–43" >}}, tiering and approving the use case {{< c "90–91" >}}, red-teaming for prompt injection and manipulation {{< c "158–159" >}}, and the customer-facing commitments (a human channel {{< c 151 >}}, grievance routing {{< c 153 >}}). Elastic supplies the controls and the evidence; the design decisions in the left-hand column are what make it defensible.

### The Annex, replayed on Elastic

Back to RBI's own loan-underwriting example from Part 13. For each of the ten steps, here is what Elastic can support and what stays with your teams.

{{< raai "annexel" >}}

### The full matrix

Filter by Guidance, or search for a term.

{{< raai "mapping" >}}

### What stays with people, and how Elastic still helps

Some things Elastic should not decide for you. But "not a feature" does not mean "no help":

- **Risk appetite, approvals and policy (Guidance II).** The decisions are the Board's. Elastic can run the approval step (a Workflow with `waitForApproval` for onboarding a new AI use case), hold the inventory and approval records as indexed documents, show tiers, owners and open exceptions on a Board dashboard, and make the policy searchable for staff.
- **Fairness and accuracy (Guidance V).** No platform certifies a model as fair. You can run evaluation workflows on every change, store results per release, compute outcome differences by customer cohort with ES|QL aggregations, and alert when a gap widens, so a person reviews it early.
- **Customer disclosure, escalation and grievances (Guidance VIII).** The duties are yours, and so is the human channel. Elastic can stamp the AI notice (pre- and post-execution workflows), route escalations to a person with an approval or input step, record each hand-off and override, and track AI-related complaints in a searchable history for reviewers and audit.
- **Contracts and due diligence (Guidance VI).** Negotiation is yours. A vendor register index (provider, model, version, data flows, conditions, review dates) with alerts on review dates turns the contract into something you can monitor, and recording model version on every interaction shows what changed when.

The principle: Elastic cannot make the decision for you, but it can run the approval, hold the record and make the decision **provable**.

---

## Questions bankers ask

{{< faq >}}

## Closing thought

RBI could have written a prohibition list. It wrote something harder to follow and more useful: a way of thinking. Know what AI you run. Tier it by consequence. Test it as a system, not a model. Keep a human who can truly intervene. Be able to stop it. Be able to show your work. And remember that the responsibility, in the words of {{< c 117 >}}, does not travel with the vendor.

Banks that treat this as a checklist will do the minimum. Those that treat it as an operating model will find that governance is what lets them ship faster.

If you spot something I have misread, tell me. RBI itself invites feedback at the address in {{< c 13 >}}, and I expect this document to evolve.

---

## Sources and further reading

**RBI and government**
- [Guidance on Responsible Adoption of AI (RAAI Guidance) in the Financial Sector, 2026](https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13782&Mode=0): RBI/2026-27/327, 10 December 2026 (primary source for every ¶ citation)
- [Report of the FREE-AI Committee, 13 August 2025](https://rbidocs.rbi.org.in/rdocs/PublicationReport/Pdfs/FREEAIR130820250A24FF2D4578453F824C72ED9F5D5851.PDF) and [RBI publication page](https://rbi.org.in/Scripts/PublicationReportDetails.aspx?ID=1306)
- [India AI Governance Guidelines (PIB)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc2025115685601.pdf), cited in footnote 2 of the Guidance
- [FSB Sound Practices for Responsible Adoption of AI](https://www.fsb.org/uploads/P151026-1.pdf), cited in footnote 3 of the Guidance

**Commentary**
- [News On AIR: RBI issues framework for responsible adoption of AI in financial sector](https://newsonair.gov.in/rbi-issues-framework-for-responsible-adoption-of-ai-in-financial-sector/)
- [DEV Community: RBI's New AI Rulebook for Banks](https://dev.to/habib7442/rbis-new-ai-rulebook-for-banks-what-changes-for-you-your-bank-and-every-fintech-in-india-1gk3) (secondary; its summary is simplified, so verify against the RBI text)

**Elastic documentation referenced**
- Search and AI
  - [Hybrid search with semantic_text](https://www.elastic.co/docs/solutions/search/hybrid-semantic-text)
  - [Inference API](https://www.elastic.co/docs/api/doc/elasticsearch/group/endpoint-inference)
  - [Jina rerankers on the Elastic Inference Service](https://www.elastic.co/search-labs/blog/jina-rerankers-elastic-inference-service)
  - [ES|QL](https://www.elastic.co/docs/explore-analyze/query-filter/languages/esql)
  - [Named entity recognition](https://www.elastic.co/docs/explore-analyze/machine-learning/nlp/ml-nlp-ner-example) and [Redact processor](https://www.elastic.co/docs/reference/enrich-processor/redact-processor)
- Agents and automation
  - [Elastic Agent Builder](https://www.elastic.co/docs/explore-analyze/ai-features/elastic-agent-builder): [Permissions](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/permissions), [Tools](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/tools), [Custom agents](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/custom-agents), [MCP server](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server), [Collect traces](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/collect-traces)
  - [Workflow steps](https://www.elastic.co/docs/explore-analyze/workflows/steps), [Human-in-the-loop workflows](https://www.elastic.co/docs/explore-analyze/workflows/authoring-techniques/human-in-the-loop), [waitForApproval](https://www.elastic.co/docs/explore-analyze/workflows/steps/wait-for-approval), [waitForInput](https://www.elastic.co/docs/explore-analyze/workflows/steps/wait-for-input)
  - [Connect agents and workflows](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/agents-and-workflows)
  - [RAG evaluation with Workflows](https://www.elastic.co/search-labs/blog/rag-evaluation-elasticsearch-workflows) and [Agent evaluation](https://www.elastic.co/search-labs/blog/ai-agent-evaluation-elastic) (Elastic Search Labs)
- Observability
  - [LLM observability](https://www.elastic.co/docs/solutions/observability/apps/llm-observability) and [LLM observability with Elastic OpenTelemetry](https://www.elastic.co/docs/reference/opentelemetry/use-cases/llms/)
  - [APM](https://www.elastic.co/docs/solutions/observability/apm)
  - [Anomaly detection](https://www.elastic.co/docs/explore-analyze/machine-learning/anomaly-detection), [Alerting](https://www.elastic.co/docs/explore-analyze/alerting/alerts), [SLOs](https://www.elastic.co/docs/solutions/observability/incident-management/service-level-objectives-slos)
- Security
  - [AI security detection rules](https://elastic.co/security-labs/blog/ai-security-detection-rules-coding-agents-mcp) and [MITRE ATLAS coverage](https://elastic.co/security-labs/blog/mitre-atlas-elastic-security-detection-coverage) (Elastic Security Labs)
  - [Cases](https://www.elastic.co/docs/solutions/security/investigate/cases) and [Attack Discovery](https://www.elastic.co/docs/solutions/security/ai/attack-discovery)
  - [Audit logging](https://www.elastic.co/guide/en/elasticsearch/reference/current/enable-audit-logging.html)
- Governance and data protection
  - [Document & field-level security](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level), [User authentication](https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/user-authentication), [API keys](https://www.elastic.co/docs/deploy-manage/api-keys/elasticsearch-api-keys)
  - [Customer-managed encryption keys](https://www.elastic.co/docs/deploy-manage/security/encrypt-deployment-with-customer-managed-encryption-key)
  - [ILM](https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management), [Data tiers](https://www.elastic.co/docs/manage-data/lifecycle/data-tiers), [Searchable snapshots](https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/searchable-snapshots)
  - [Snapshot and restore](https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore), [Cross-cluster replication](https://www.elastic.co/docs/deploy-manage/tools/cross-cluster-replication), [Remote clusters](https://www.elastic.co/docs/deploy-manage/remote-clusters)
- Deployment and assurance
  - [Elastic Cloud Hosted regions](https://www.elastic.co/docs/reference/cloud/cloud-hosted/regions), [Self-managed deployment](https://www.elastic.co/docs/deploy-manage/deploy/self-managed), [Trust Center](https://www.elastic.co/trust)

*This post reflects my personal reading of a public regulatory document and is not legal, regulatory or compliance advice. Capabilities and licensing of any product vary by version and subscription; confirm against current documentation.*
