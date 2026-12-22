/* Interactive widgets for the RBI RAAI Guidance blog. No dependencies. */
(function () {
  var RBI = 'https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13782&Mode=0';
  function c(n) { return '<a class="cite" href="' + RBI + '" target="_blank" rel="noopener" title="RAAI Guidance paragraph ' + n + '">¶' + n + '</a>'; }
  function cs(a) { return a.map(c).join(' '); }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  // make a set of buttons behave like tabs; cb(index)
  function tabs(root, sel, cb, start) {
    var bs = $$(sel, root);
    function pick(i) { bs.forEach(function (b, j) { b.classList.toggle('on', i === j); }); cb(i); }
    bs.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
    if (start !== undefined && start >= 0) pick(start);
  }
  var W = {};

  /* ---------- Reading paths by role ---------- */
  W.roles = function (root) {
    var R = [
      ['Board / CEO', 'You own the strategy and the appetite. Start with the Board expectations, then skim the agentic and customer sections to know what questions to ask.', [['II', '¶18, 26–29'], ['I', '¶15'], ['X', '¶171–175'], ['VII', '¶137–142']]],
      ['Chief Risk Officer', 'Your function is the “second line”. Risk tiering, independent challenge, third-party and concentration risk are yours.', [['II', '¶33–39'], ['V', '¶68–109'], ['VI', '¶117–124'], ['X', '¶166–170']]],
      ['CIO / CTO / Head of Data', 'You build and run it. Lifecycle, testing, security, resilience and the AI inventory land on your desk.', [['V', '¶69, 98–109'], ['IV', '¶55–60'], ['IX', '¶155–164'], ['VII', '¶139–144']]],
      ['CISO', 'AI adds new attack surfaces: prompts, retrieval, tools, models. Read the security Guidance end to end.', [['IX', '¶155–164'], ['VII', '¶136, 142'], ['X', '¶168–170'], ['VI', '¶118–119']]],
      ['Compliance / Legal', 'Voluntary does not mean irrelevant. Map this to existing obligations and watch the verbs (should vs. consider).', [['Prelim.', '¶3–7, 13'], ['VI', '¶111–119'], ['VIII', '¶147–154'], ['V', '¶77']]],
      ['Internal Audit', 'You are the third line. Know what <span class="rq">“independent assurance”</span> is expected to cover.', [['II', '¶33(iii)'], ['X', '¶171–173'], ['V', '¶106–109'], ['Annex', 'whole worked example']]],
      ['Business / Product Head', 'You own the use case and its outcomes. Opportunity framing, human involvement and customer impact are yours.', [['III', '¶47–54'], ['II', '¶40–43'], ['V', '¶71–76, 89–93'], ['VIII', '¶149–153']]],
      ['Customer Service / Grievance', 'Customers must know it is AI, reach a human, and complain through the normal route.', [['VIII', '¶149–154'], ['VII', '¶131–135'], ['V', '¶101–104']]]
    ];
    root.innerHTML = '<h4>Which part should you read first?</h4><p class="cap">Pick your role. Every reference is a paragraph number from the RBI document.</p><div class="chips"></div><div class="panel"></div>';
    var ch = $('.chips', root);
    R.forEach(function (r) { ch.appendChild(el('<button>' + r[0] + '</button>')); });
    tabs(root, '.chips button', function (i) {
      $('.panel', root).innerHTML = '<b>' + R[i][0] + '</b><br>' + R[i][1] + '<ul>' + R[i][2].map(function (x) { return '<li><b>Guidance ' + x[0] + '</b> — ' + x[1] + '</li>'; }).join('') + '</ul>';
    }, 0);
  };

  /* ---------- Timeline ---------- */
  W.timeline = function (root) {
    var T = [
      ['Dec 2024', 'RBI forms the FREE-AI Committee', 'RBI constitutes a committee to develop a framework for the responsible and ethical use of AI in the financial sector. Source: <a href="https://newsonair.gov.in/rbi-issues-framework-for-responsible-adoption-of-ai-in-financial-sector/" target="_blank" rel="noopener">News On AIR</a>.'],
      ['13 Aug 2025', 'FREE-AI report submitted, then published', 'The committee, after extensive stakeholder consultation, submits its report. It proposes 7 Sutras and 26 recommendations under 6 pillars (Infrastructure, Policy, Capacity, Governance, Protection, Assurance). Sources: <a href="https://rbidocs.rbi.org.in/rdocs/PublicationReport/Pdfs/FREEAIR130820250A24FF2D4578453F824C72ED9F5D5851.PDF" target="_blank" rel="noopener">FREE-AI report</a> (footnote 1 of the Guidance), <a href="https://rbi.org.in/Scripts/PublicationReportDetails.aspx?ID=1306" target="_blank" rel="noopener">RBI publication page</a>.'],
      ['Nov 2025', 'India AI Governance Guidelines', 'The national guidelines (footnote 2 of the Guidance) <span class="rq">“drew upon and adapted”</span> the Seven Sutras. The Guidance cites them in ' + c(6) + '.'],
      ['10 Dec 2026', 'RAAI Guidance issued', 'RBI/2026-27/327. An umbrella, principle-based, voluntary and non-prescriptive framework (' + cs([3, 4]) + '). The Guidance <span class="rq">“takes into account”</span> the FREE-AI report ' + c(6) + '.'],
      ['Next', 'Periodic review, possibly formal directions', 'RBI will review the Guidance with stakeholder feedback and <span class="rq">“will also examine the need for more formal guidelines or directions”</span> as adoption widens ' + c(13) + '.']
    ];
    root.innerHTML = '<h4>From committee to Guidance</h4><p class="cap">Click each milestone.</p><div class="tl"></div><div class="panel"></div>';
    T.forEach(function (t) { $('.tl', root).appendChild(el('<button><small>' + t[0] + '</small><b>' + t[1] + '</b></button>')); });
    tabs(root, '.tl button', function (i) { $('.panel', root).innerHTML = '<b>' + T[i][1] + '</b><br>' + T[i][2]; }, 3);
  };

  /* ---------- Framework explorer ---------- */
  W.framework = function (root) {
    var P = [
      ['Part A · Overview', [['Preliminary + I · Seven Sutras', '1–16', 'Scope, applicability and the seven foundational principles.', 'Does everyone in my AI value chain know the principles and the proportionality rule?', [10, 15]]]],
      ['Part B · Strategy & Policy', [['II · Strategy & Policy', '18–45', 'Board-approved AI strategy and policy, risk appetite, three lines, risk tiering, human involvement.', 'Who owns AI, and what is our appetite?', [18, 26, 33, 37, 40]]]],
      ['Part C · Innovation', [['III · Innovation & Experimentation', '47–54', 'Need-led opportunities, PoCs, progressive scale-up, willingness to stop.', 'Are we experimenting safely, or either freezing or free-wheeling?', [47, 50, 53]], ['IV · Innovation Enablers', '55–66', 'Data, infrastructure, sandboxes, skills, industry collaboration.', 'Do we have the data, test environments and skills?', [55, 59, 61, 63]]]],
      ['Part D · Lifecycle & Third-Party', [['V · Lifecycle Management', '68–109', 'Use case to retirement: data, testing, approval, monitoring, change, suspension, inventory.', 'Can we show the full life story of every AI system?', [69, 90, 95, 98, 106]], ['VI · Third-Party AI', '110–129', 'Due diligence, contracts, data handling, concentration, exit, provider duties.', 'If our vendor fails or changes the model, what happens to us?', [117, 120, 123, 129]]]],
      ['Part E · Evolving Capabilities', [['VII · Generative & Agentic AI', '131–145', 'Hallucination, responsibility, grounding, agent permissions, intervention.', 'What can our AI do on its own, and who can stop it?', [131, 132, 139, 142]]]],
      ['Part F · Safety & Security', [['VIII · Customer Protection', '147–154', 'Disclosure, explanation, human access, grievance, privacy.', 'Does the customer know, understand and have recourse?', [149, 150, 151, 153]], ['IX · Security & Resilience', '155–164', 'AI-specific threats, red teaming, fallback, kill switch.', 'Can we survive an attack or a model outage?', [158, 159, 163, 164]]]],
      ['Part G · Assurance & Oversight', [['X · Monitoring & Independent Review', '166–175', 'Monitoring, incidents, internal audit, public disclosure.', 'Would an independent reviewer be satisfied?', [166, 168, 172, 174]]]]
    ];
    root.innerHTML = '<h4>The framework on one screen</h4><p class="cap">7 Parts · 10 Guidance · 175 numbered paragraphs · 1 worked Annex. Click a block.</p><div class="fw"></div><div class="panel"></div>';
    var fw = $('.fw', root), flat = [];
    P.forEach(function (p) {
      var col = el('<div class="col"><div class="ph">' + p[0] + '</div></div>');
      p[1].forEach(function (g) { flat.push(g); col.appendChild(el('<button><b>' + g[0] + '</b>¶' + g[1] + '</button>')); });
      fw.appendChild(col);
    });
    tabs(root, '.fw button', function (i) {
      var g = flat[i];
      $('.panel', root).innerHTML = '<b>' + g[0] + '</b> (¶' + g[1] + ')<br>' + g[2] + '<br><br><b>Question to ask:</b> ' + g[3] + '<br><br>Key paragraphs: ' + cs(g[4]);
    }, 1);
  };

  /* ---------- Seven sutras ---------- */
  W.sutras = function (root) {
    var S = [
      ['Trust is the Foundation', 'AI should strengthen, not erode, the trust financial services depend on.', 'Think of it as the master test: would customers and supervisors still trust us if they saw how this output was produced? Shows up in disclosure, explanation and monitoring.', [149, 150, 166]],
      ['People First', 'Augment human capability; keep human interest, dignity and safety central.', 'Appropriate human judgement where individuals are materially affected. The human must be able to actually intervene, not just watch.', [40, 43, 151, 152]],
      ['Innovation with Safeguards', 'Encourage innovation, proportionate safeguards. Risk alone should not block beneficial uses.', 'This is the “anti-paralysis” sutra: <span class="rq">“the mere presence of risk, by itself, should not preclude beneficial applications”</span>. It is also where the FREE-AI report’s <span class="rq">“Innovation over Restraint”</span> was reframed.', [50, 53, 54]],
      ['Fairness and Equity', 'No discrimination or exclusion; use AI to advance financial inclusion.', 'Two jobs: do no harm in credit and service outcomes, and actively use Indian-language, voice and assistive AI to widen access.', [49, 78, 85, 148]],
      ['Accountability', 'Accountability is assigned, never transferred to a model or a vendor.', 'The sentence every board should memorise: reliance on a third party <span class="rq">“should not dilute the responsibility of the Entity deploying the AI”</span>.', [117, 132]],
      ['Understandable by Design', 'Transparency, explainability and traceability as integral features.', 'Explainability is a design requirement for the people who oversee and use the system, not a post-hoc report.', [107, 142, 150]],
      ['Safety, Resilience and Sustainability', 'Secure, reliable, resilient; early warning and safe intervention; efficient use of compute.', 'Fallback, kill-switch, anomaly detection. Sustainability is named in the sutra; the operative paragraphs I read do not elaborate on it.', [162, 163, 164]]
    ];
    root.innerHTML = '<h4>The Seven Sutras, in banker language</h4><p class="cap">Source: ' + c(15) + ' · Click a card.</p><div class="su"></div><div class="panel" style="margin-top:12px"></div>';
    S.forEach(function (s, i) { $('.su', root).appendChild(el('<button><span class="n">' + (i + 1) + '</span><span class="t">' + s[0] + '</span><span class="s">' + s[1] + '</span></button>')); });
    tabs(root, '.su button', function (i) { $('.panel', root).innerHTML = '<b>' + S[i][0] + '</b><br>' + S[i][2] + '<br><br>Operationalised in: ' + cs(S[i][3]); }, 4);
  };

  /* ---------- Three lines ---------- */
  W.lines = function (root) {
    var L = [
      ['Board / Board Committee', 'Approves AI strategy and policy, ensures resources, builds its own AI understanding.', [28, 29]],
      ['1st line · AI Ownership', 'Business, technology and operations own the use case and its outcomes: purpose, data quality, build/procure, testing, approvals, human oversight, ongoing monitoring.', [33]],
      ['2nd line · AI Oversight', 'Risk and compliance set the framework, challenge the first line independently, oversee data governance, validation, third-party AI risks, monitoring and incident escalation.', [33]],
      ['3rd line · AI Assurance', 'Internal audit gives independent assurance on governance, risk management and controls across the lifecycle.', [33, 172]]
    ];
    root.innerHTML = '<h4>Three lines of AI responsibility</h4><p class="cap">The Guidance says institutions <span class="rq">“should consider”</span> this model and adapt it to size ' + c(34) + '. Click a layer.</p><div class="layers"></div><div class="panel" style="margin-top:12px"></div>';
    L.forEach(function (l) { $('.layers', root).appendChild(el('<button><b>' + l[0] + '</b></button>')); });
    tabs(root, '.layers button', function (i) { $('.panel', root).innerHTML = '<b>' + L[i][0] + '</b><br>' + L[i][1] + '<br><br>' + cs(L[i][2]); }, 1);
    $('.note', root) || root.appendChild(el('<div class="note">Also: a single senior functionary or management committee should be given ownership and authority for coordinating AI activity ' + c(32) + '.</div>'));
  };

  /* ---------- Risk tier estimator ---------- */
  W.tier = function (root) {
    var F = [
      ['Customers / transactions affected', ['A handful', 'Hundreds', 'Thousands', 'Very large base']],
      ['Financial consequence of a wrong output', ['Negligible', 'Minor', 'Significant', 'Severe'], 1],
      ['Influence on access to financial services', ['None', 'Indirect', 'Strong influence', 'Decides access'], 1],
      ['Sensitivity of the information involved', ['Public', 'Internal', 'Confidential', 'Customer / regulated']],
      ['Degree of autonomy', ['Suggests', 'Recommends', 'Decides with review', 'Acts on its own']],
      ['Reversibility of outcomes', ['Fully reversible', 'Mostly', 'Hard to reverse', 'Irreversible']],
      ['Implication for operations / financial system', ['None', 'One team', 'Critical process', 'System-wide']]
    ];
    root.innerHTML = '<h4>Try it: where would your use case land?</h4><p class="cap">Factors from ' + c(36) + '. Move the sliders. The scoring is <b>my illustration</b>; RBI only asks for tiers <span class="rq">“such as low, medium and high”</span> ' + c(37) + '.</p><div class="sl"></div><div class="panel"></div>';
    var sl = $('.sl', root);
    F.forEach(function (f, i) {
      sl.appendChild(el('<div><label>' + f[0] + ' <span class="v" id="v' + i + '"></span></label><input type="range" min="0" max="3" value="0" data-i="' + i + '"></div>'));
    });
    function calc() {
      var s = 0, max = 0, crit = false;
      $$('input', sl).forEach(function (r, i) {
        var v = +r.value; s += v; max += 3; $('#v' + i, sl).textContent = '· ' + F[i][1][v];
        if (F[i][2] && v === 3) crit = true;
      });
      var p = s / max, tier = 'Low';
      if (p >= .55 || crit) tier = 'High'; else if (p >= .25) tier = 'Medium';
      var human = { Low: 'Autonomous within defined boundaries, with monitoring and the ability to intervene is usually proportionate (human-on-the-loop / in-command).', Medium: 'Human monitoring with the ability to intervene or override; sampled review of outputs (human-on-the-loop).', High: 'Human review and authorisation of individual outputs before they take effect (human-in-the-loop); stronger testing, approval and independent challenge.' }[tier];
      var col = tier === 'High' ? 'r' : tier === 'Medium' ? 'y' : 'g';
      $('.panel', root).innerHTML = '<span class="pill ' + col + '">' + tier + ' tier</span> <span class="v">(score ' + s + '/' + max + (crit ? ', a critical factor is at maximum' : '') + ')</span><div class="meter"><i style="width:' + Math.round(p * 100) + '%"></i></div>' +
        '<b>Oversight:</b> greater assessment, testing, approval, monitoring and assurance as the tier rises ' + c(39) + '.<br><b>Human involvement (illustrative):</b> ' + human + ' ' + cs([40, 41]) +
        '<br><b>Remember:</b> factors are considered together; complexity or the mere presence of human oversight does not by itself set the tier ' + c(38) + '. Re-tier when use, scale or autonomy changes ' + c(39) + '.';
    }
    $$('input', sl).forEach(function (r) { r.addEventListener('input', calc); }); calc();
    root.appendChild(el('<div class="note">Why a “critical factor” override? ' + c(38) + ' says significant impact can outweigh comfort factors. My simplification: maximum financial consequence or maximum influence on access forces High.</div>'));
  };

  /* ---------- Human involvement spectrum ---------- */
  W.spectrum = function (root) {
    var S = [
      ['Human-in-the-loop', 'Human review and authorisation of individual outputs.', 'Example: AI recommends a credit decision; an authorised officer approves or rejects every case (Annex step 5).'],
      ['Human-on-the-loop', 'Human monitoring with the ability to intervene or override.', 'Example: AI blocks suspicious card transactions; analysts watch dashboards and can reverse or switch it off.'],
      ['Human-in-command', 'Autonomous operation within defined boundaries and subject to appropriate oversight.', 'Example: an internal summariser runs freely, but humans set scope, tools and limits, and can suspend it.']
    ];
    root.innerHTML = '<h4>How much human is “enough”?</h4><p class="cap">Three levels named in ' + c(40) + ' and its footnote 5. Not every AI decision needs a human, but the rationale must be documented and periodically reviewed ' + c(41) + '.</p><div class="sp"></div><div class="panel" style="margin-top:12px"></div>';
    S.forEach(function (s) { $('.sp', root).appendChild(el('<button><b>' + s[0] + '</b>' + s[1] + '</button>')); });
    tabs(root, '.sp button', function (i) {
      $('.panel', root).innerHTML = '<b>' + S[i][0] + '</b><br>' + S[i][2] + '<br><br>Decide using: consequences of error, reversibility, circumstances of affected customers, degree of reliance ' + c(42) + '. Whoever intervenes needs <i>information, authority and ability</i> to do so ' + c(43) + '.';
    }, 0);
  };

  /* ---------- Lifecycle wheel (SVG) ---------- */
  W.lifecycle = function (root) {
    var S = [
      ['A', 'Use-case assessment & design', '71–76', 'Define the activity, the AI’s role, affected people, degree of autonomy (from information → recommendation → decision → action), failure modes, operating boundaries and escalation conditions.', [71, 73, 74, 76]],
      ['B', 'Data governance & controls', '77–80', 'Fit-for-purpose data: relevance, quality, representativeness, provenance, consent. Check that historical patterns still hold. DPDP Act applies.', [77, 78, 79, 80]],
      ['C', 'Develop, procure, configure', '81–83', 'Build, fine-tune, retrieve/augment, configure a vendor product or a mix. Choose on capability, control, transparency, security, cost.', [81, 82, 83]],
      ['D', 'Testing & pre-deployment', '84–88', 'Functionality, robustness, security, fairness, explainability, customer experience. Back-testing, stress, scenario and SME review.', [85, 86, 87, 88]],
      ['E', 'Approval & deployment', '89–93', 'No deployment until assessment, testing and approval are done. Confirm risk tier; add AI to the existing product-approval process; consider calibrated rollout.', [89, 90, 91, 92]],
      ['F', 'Monitoring & improvement', '94–97', 'Watch performance, drift, anomalies, emerging bias, feedback. Quiet degradation matters as much as sudden failure. Set thresholds.', [94, 95, 96]],
      ['G', 'Changes & reassessment', '98–100', 'Retraining, fine-tuning, prompt or configuration changes, model updates, retrieval-source changes all count. Reassess material ones; keep version records.', [98, 99, 100]],
      ['H', 'Suspension & decommissioning', '101–105', 'Pre-defined triggers and responses: restrict, add oversight, fall back, revert, suspend, withdraw. Give notice; retain records for disputes.', [102, 103, 104]],
      ['I', 'Documentation & AI inventory', '106–109', 'Inventory of every AI system and material use case, from experiment to retirement, with owner, tier, model, data, autonomy, testing status, incidents.', [106, 107, 108, 109]]
    ];
    var cx = 230, cy = 215, R = 150, svg = '<svg viewBox="0 0 460 430" role="img" aria-label="AI lifecycle wheel"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 6"/>';
    svg += '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="lg">Lifecycle</text><text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" class="sm">Guidance V</text>';
    S.forEach(function (s, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / 9, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      svg += '<g data-k="' + i + '"><circle class="box" cx="' + x + '" cy="' + y + '" r="27"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" class="lg">' + (i + 1) + '</text></g>';
    });
    svg += '</svg>';
    root.innerHTML = '<h4>The AI lifecycle: nine stages</h4><p class="cap">The lifecycle covers more than the model: data, prompts, retrieval, interfaces, connected systems, third parties and human processes ' + c(69) + '. Click a stage.</p><div style="display:grid;grid-template-columns:minmax(260px,420px) 1fr;gap:16px;align-items:center" class="lcgrid">' + svg + '<div class="panel"></div></div>';
    var gs = $$('g[data-k]', root);
    function pick(i) {
      gs.forEach(function (g, j) { g.classList.toggle('on', i === j); });
      var s = S[i];
      $('.panel', root).innerHTML = '<span class="pill">Stage ' + (i + 1) + '</span> <b>' + s[1] + '</b> <span class="v">(RBI Guidance V.' + s[0] + ', ¶' + s[2] + ')</span><br><br>' + s[3] + '<br><br>' + cs(s[4]);
    }
    gs.forEach(function (g, i) { g.addEventListener('click', function () { pick(i); }); });
    pick(0);
    if (window.matchMedia('(max-width:700px)').matches) $('.lcgrid', root).style.gridTemplateColumns = '1fr';
  };

  /* ---------- Accountability stack ---------- */
  W.accountability = function (root) {
    var L = [
      ['Customer', 'Is owed the outcome. Cannot be asked to chase the vendor.', [147, 152, 153]],
      ['Your institution (the deploying Entity)', '<span class="rq">“Remains fully accountable to its customers for the use of the AI System and outcomes arising from such use, regardless of the terms of its arrangement with the third party.”</span>', [117]],
      ['AI provider / model developer', 'Accountable <span class="rq">“for matters within their control and in accordance with the contractual arrangements”</span>. Should document limits, warn of degradation, give advance notice of material changes.', [117, 126, 127, 129]],
      ['Sub-processors: cloud, data providers, upstream models', 'You must understand material dependencies and whether they create concentration or correlated-failure risk. Providers should keep visibility and notify you.', [120, 121, 122]]
    ];
    root.innerHTML = '<h4>Who is accountable when a vendor’s AI gets it wrong?</h4><p class="cap">Click each layer. The answer to the first question is always: you.</p><div class="layers"></div><div class="panel" style="margin-top:12px"></div>';
    L.forEach(function (l, i) { $('.layers', root).appendChild(el('<button style="margin-left:' + (i * 18) + 'px;width:calc(100% - ' + (i * 18) + 'px)"><b>' + l[0] + '</b></button>')); });
    tabs(root, '.layers button', function (i) { $('.panel', root).innerHTML = '<b>' + L[i][0] + '</b><br>' + L[i][1] + '<br><br>' + cs(L[i][2]); }, 1);
  };

  /* ---------- Agent action simulator ---------- */
  W.agent = function (root) {
    var A = [
      ['Summarise an internal policy document', 'Low', 'Autonomous inside a sandboxed scope is reasonable.', ['Limit data and tools to what is needed ' + c(139), 'Verify outputs; hallucination is possible ' + c(131), 'Employee-use policy applies ' + c(31)]],
      ['Answer a customer FAQ (branch timings, charges)', 'Low–Medium', 'Autonomous, but customer-facing: say it is AI and ground it.', ['Tell the customer it is an AI system ' + c(149), 'Ground answers in trusted sources ' + c(133), 'Offer a human or non-AI channel ' + c(151)]],
      ['Draft a reply to a customer complaint', 'Medium', 'Human reviews before it goes out.', ['Content must be accurate and not misleading; indicate AI use ' + c(135), 'Complaint route stays the normal grievance process ' + c(153)]],
      ['Temporarily block a card on suspected fraud', 'Medium–High', 'Autonomous within tight boundaries, but reversible, monitored and interruptible.', ['Define autonomous vs approval actions ' + c(140), 'Reconstruct actions afterwards ' + c(142), 'Independent stop / override ' + c(142), 'Reversibility is a factor in tiering ' + c(137)]],
      ['Reverse or refund a transaction', 'High', 'Human approval above defined thresholds.', ['Greater human control for higher consequences ' + c(140), 'Permissions limited to what is necessary ' + c(139), 'Log material actions ' + c(142)]],
      ['Approve or reject a loan', 'High', 'AI may recommend; an authorised human decides (as in the Annex).', ['Explain principal factors to the customer ' + c(150), 'Officer can question, reject, override ' + c(152), 'Fairness and explainability tested ' + c(85)]],
      ['Move funds between accounts', 'Very high', 'Human approval for each action; strong boundaries, dual controls and a tested kill switch.', ['Do not let consequence be offset by speed or convenience ' + c(138), 'Kill-switch / suspend ability where warranted ' + c(163), 'Compounded errors across tools ' + c(141)]]
    ];
    root.innerHTML = '<h4>Agentic AI: what control fits which action?</h4><p class="cap">Pick an action an AI agent might take. The mapping is <b>my illustrative reading</b> of ' + cs([137, 138, 139, 140]) + ', not an RBI table.</p><div class="chips"></div><div class="panel"></div>';
    A.forEach(function (a) { $('.chips', root).appendChild(el('<button>' + a[0] + '</button>')); });
    tabs(root, '.chips button', function (i) {
      var a = A[i], col = /Very|High/.test(a[1]) ? 'r' : /Medium/.test(a[1]) ? 'y' : 'g';
      $('.panel', root).innerHTML = '<span class="pill ' + col + '">Likely tier: ' + a[1] + '</span><br><b>' + a[2] + '</b><ul>' + a[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    }, 3);
  };

  /* ---------- Customer journey ---------- */
  W.journey = function (root) {
    var J = [
      ['1 · Know', 'Customer is told when they interact directly with an AI system.', [149]],
      ['2 · Understand', 'Where AI materially influences a decision, give an understandable explanation of the principal factors. Depth is proportionate to the decision’s significance.', [150]],
      ['3 · Choose', 'Human help when AI cannot address the need or when requested; a choice of conventional, non-AI channels.', [151]],
      ['4 · Escalate', 'Escalation handled by people with authority and information to review and correct or override.', [152]],
      ['5 · Complain', 'The existing grievance mechanism covers AI-assisted decisions. No special back door.', [153]],
      ['6 · Be protected', 'Customer data for training, fine-tuning or personalisation only within permitted purpose and consent.', [154]]
    ];
    root.innerHTML = '<h4>The customer’s journey through an AI interaction</h4><p class="cap">Guidance VIII ' + c('147–154') + '. The Guidance prescribes no deadlines or formats for explanations or reviews; that is left to the Entity and existing rules.</p><div class="flow"></div><div class="panel" style="margin-top:12px"></div>';
    J.forEach(function (j) { $('.flow', root).appendChild(el('<div class="st"><button><b>' + j[0] + '</b></button></div>')); });
    tabs(root, '.flow button', function (i) { $('.panel', root).innerHTML = '<b>' + J[i][0] + '</b><br>' + J[i][1] + '<br><br>' + cs(J[i][2]); }, 0);
  };

  /* ---------- Attack surface ---------- */
  W.attack = function (root) {
    var A = [
      ['Data', 'Training, fine-tuning and retrieval data can be poisoned or leaked.', 'Data poisoning; information leakage', [157, 158]],
      ['Model', 'The model can be extracted, inverted or manipulated.', 'Model manipulation, extraction, inversion', [158]],
      ['Prompts', 'Instructions and context are inputs an attacker controls or influences.', 'Adversarial inputs; attempts to bypass safeguards', [158, 134]],
      ['Retrieval & knowledge sources', 'What the AI “reads” shapes what it says and does.', 'Unreliable or manipulated sources; changes that alter behaviour', [143, 144]],
      ['Connected tools & APIs', 'Where AI turns words into actions.', 'Operating beyond intended boundaries; compounded errors', [141, 142, 156]],
      ['Pipelines & dependencies', 'Build, deploy, libraries, third-party components.', 'Compromised supply chain, untrusted inputs', [156]],
      ['Credentials & environments', 'Keys, secrets and the environments they unlock.', 'Unauthorised access, disclosure, alteration', [157]]
    ];
    root.innerHTML = '<h4>Where AI can be attacked</h4><p class="cap">Components named in ' + cs([155, 157]) + '. Click a surface.</p><div class="chips"></div><div class="panel"></div>';
    A.forEach(function (a) { $('.chips', root).appendChild(el('<button>' + a[0] + '</button>')); });
    tabs(root, '.chips button', function (i) {
      $('.panel', root).innerHTML = '<b>' + A[i][0] + '</b><br>' + A[i][1] + '<br><b>Threat:</b> ' + A[i][2] + '<br><br>' + cs(A[i][3]) + '<br><br><b>Required response:</b> controls to detect and manage manipulation ' + c(158) + '; adversarial testing proportionate to risk ' + c(159) + '; structured red-teaming for high-impact systems ' + c(160) + '.';
    }, 2);
  };

  /* ---------- Annex stepper ---------- */
  W.annex = function (root) {
    var S = [
      ['Identify & assess', 'The bank wants a third-party AI to support personal-loan underwriting. It checks fit with strategy, policy and risk appetite, involves risk, compliance, legal, data and technology, and records the use case in the AI inventory.', [18, 47, 48, 106, 107]],
      ['Proof of concept', 'Runs the system on governed historical data first, compares recommendations with existing underwriting outcomes, investigates differences, then decides to refine, test more or stop.', [50, 51, 87]],
      ['Alternative data', 'Considers extra data for thin-file customers, but only after checking relevance, provenance, privacy, consent and discriminatory or exclusionary risk.', [57, 77, 78, 80, 148]],
      ['Vendor due diligence', 'Probes capabilities, limits, data flows, security, updates and dependencies. If the provider cannot disclose the model, compensates with own testing, monitoring, contracts and human oversight. Approves with conditions.', [112, 113, 114, 115]],
      ['Human oversight & boundaries', 'AI may recommend, never approve or reject on its own. Credit officers can question, reject or override. Access limited to what is necessary.', [40, 43, 76, 152]],
      ['Test before go-live', 'Risk-proportionate tests: performance, reliability, outcomes, fairness, explainability, security, human oversight, plus adversarial testing. Results feed product approval.', [85, 88, 91, 159]],
      ['Controlled deployment', 'Limited rollout, compared against the existing credit process; wider rollout only after evidence.', [53, 92, 93]],
      ['Monitoring finds a problem', 'Monitoring flags materially different recommendations for one category. An input behaves in a way testing missed. Cases reviewed, issue recorded, controls strengthened. Human review stops it from driving those decisions.', [94, 95, 166, 167, 170]],
      ['Vendor changes the model', 'Provider proposes a material update. The bank tests first, sees different outcomes for one category, and defers wider deployment.', [99, 116, 129]],
      ['Review & narrow the scope', 'Benefits real, but one category still needs heavy intervention. The bank restricts use for it and reverts those cases to conventional assessment.', [54, 102, 105]]
    ];
    root.innerHTML = '<h4>The RBI’s own worked example, step by step</h4><p class="cap">Annex: AI-assisted personal-loan underwriting. Click through all ten steps and see which paragraphs each one exercises.</p><div class="chips"></div><div class="panel"></div><div class="note">Source: Annex to the RAAI Guidance. The paragraph mapping is mine; the Annex itself does not cite paragraph numbers.</div>';
    S.forEach(function (s, i) { $('.chips', root).appendChild(el('<button>' + (i + 1) + '</button>')); });
    tabs(root, '.chips button', function (i) { $('.panel', root).innerHTML = '<span class="pill">Step ' + (i + 1) + '</span> <b>' + S[i][0] + '</b><br>' + S[i][1] + '<br><br>' + cs(S[i][2]); }, 0);
  };

  /* ---------- Readiness checklist ---------- */
  W.checklist = function (root) {
    var G = [
      ['Governance', [['Board-approved AI strategy & policy exists', [18]], ['AI risk appetite is defined', [26, 27]], ['A senior owner or committee is named', [32]], ['Board has had AI skilling', [29]], ['Policy covers employee use of AI tools', [31]], ['Risk-tiering method in place', [37, 39]]]],
      ['Lifecycle', [['AI inventory covers experiments through retirement', [106, 107]], ['Testing covers fairness and explainability, not just accuracy', [85]], ['Prompt, retrieval and model changes are change-controlled', [98, 100]], ['Drift monitoring with thresholds', [95, 96]]]],
      ['Third parties', [['Own due diligence beyond vendor certificates', [113]], ['Contracts cover change notice, incidents, exit', [115, 124]], ['Concentration and fallback assessed', [122, 123]]]],
      ['Customers', [['Customers told when they face AI', [149]], ['A human / non-AI channel is available', [151]], ['Grievance process covers AI decisions', [153]]]],
      ['Security & assurance', [['Adversarial testing done for risky systems', [159]], ['Kill switch / fallback exists and is tested', [163, 164]], ['AI incident process exists', [168, 169]], ['Internal audit has AI in its plan', [172]]]]
    ];
    root.innerHTML = '<h4>Quick self-check</h4><p class="cap">Twenty-one practical questions straight from the text. Tick what you can <i>evidence</i> today.</p><div class="ck"></div><div class="panel" style="margin-top:12px"></div>';
    var ck = $('.ck', root), total = 0;
    G.forEach(function (g) {
      ck.appendChild(el('<h5>' + g[0] + '</h5>'));
      g[1].forEach(function (q) { total++; ck.appendChild(el('<label><input type="checkbox"><span>' + q[0] + ' ' + cs(q[1]) + '</span></label>')); });
    });
    function upd() {
      var n = $$('input:checked', ck).length, p = Math.round(100 * n / total);
      var msg = p < 35 ? 'Early stage. Start with the policy, the inventory and a named owner.' : p < 70 ? 'Foundations visible. Close the gaps in lifecycle and third-party controls.' : 'Strong. Now test whether the evidence would survive an independent review.';
      $('.panel', root).innerHTML = '<span class="big">' + p + '%</span> <span class="v">(' + n + ' of ' + total + ')</span><div class="meter"><i style="width:' + p + '%"></i></div>' + msg + ' <span class="v">This is a conversation starter, not an RBI assessment.</span>';
    }
    ck.addEventListener('change', upd); upd();
  };

  /* ---------- Elastic reference architecture (branded SVG, interactive) ---------- */
  W.arch = function (root) {
    var SRC = '/img/elastic/rbi-reference-architecture.svg';
    var ST = ['Use case assessment and design', 'Data governance', 'Develop, procure, configure', 'Testing', 'Approval and deployment', 'Monitoring', 'Changes and reassessment', 'Suspension and decommissioning', 'Documentation and inventory'];
    var RB = ['V.A · ¶71–76', 'V.B · ¶77–80', 'V.C · ¶81–83', 'V.D · ¶84–88', 'V.E · ¶89–93', 'V.F · ¶94–97', 'V.G · ¶98–100', 'V.H · ¶101–105', 'V.I · ¶106–109'];
    var K = {
      src: ['Your data', 'Core banking extracts, CRM, documents, tickets and telemetry. What you may ingest is a governance decision.', [77, 78, 80], [2]],
      ing: ['Ingest', 'Ingest pipelines, redaction and NER for PII, with provenance fields so sources can be filtered in or out.', [77, 119, 154], [2]],
      acl: ['Access control', 'Role-based access with document- and field-level security. The same permissions apply to people, API keys and agents.', [31, 139, 157], [2, 5]],
      ret: ['Grounded retrieval', 'Hybrid search (keyword + vector) with reranking over governed content, returning the passages used.', [133, 143, 144, 150], [3, 4]],
      rec: ['Index of record', 'AI inventory, change records, evaluation results and retention. A pattern you build on Elastic; there is no built-in AI registry.', [100, 104, 106, 107, 109], [1, 7, 9]],
      agent: ['Agent and app', 'Agent Builder or your own app, with scoped tools and any model through the Inference API.', [122, 123, 124, 139], [3, 5]],
      wf: ['Workflows · human approval', 'Human-in-the-loop steps (waitForApproval, waitForInput) that agents call as tools; pre- and post-execution workflows; evaluation workflows. Documented from Elastic Stack 9.4; confirm each step for your release.', [40, 41, 43, 133, 140, 152], [1, 4, 5, 7]],
      people: ['People', 'Customers, officers and reviewers. The AI notice, human channel and grievance route are your process; Elastic holds the evidence.', [149, 150, 151, 152, 153], []],
      obs: ['Observe', 'LLM observability, traces, anomaly detection, alerting and SLOs. Quality drift needs metrics you define and log.', [94, 95, 96, 97, 166, 167], [6]],
      sec: ['Secure', 'Audit logs (including agent and tool changes), AI-specific detection rules and cases for incidents.', [142, 158, 168, 169, 170], [7, 8]],
      res: ['Resilience and retention', 'Replicas, cross-cluster replication, snapshots and ILM; lexical fallback; revoking an agent’s key to stop it.', [104, 162, 163, 164], [8, 9]],
      deploy: ['Deployment', 'Elastic Cloud (Mumbai regions listed), self-managed or Kubernetes. Treat Elastic as a third party under your own due diligence.', [111, 112, 113, 119], []]
    };
    root.innerHTML = '<h4>Reference architecture: click a block or a lifecycle stage</h4><p class="cap">Numbers 1 to 9 are the lifecycle stages of Guidance V. Click a stage to light up the blocks that support it, or a block to see its paragraphs.</p><div class="svgwrap">Loading diagram…</div><div class="panel" style="margin-top:12px"></div>';
    var wrap = $('.svgwrap', root), panel = $('.panel', root);
    function fallback() { wrap.innerHTML = '<img src="' + SRC + '" alt="Reference architecture for governed AI on Elastic" style="width:100%;border-radius:12px">'; panel.style.display = 'none'; }
    fetch(SRC).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      wrap.innerHTML = t;
      var svg = wrap.querySelector('svg'); if (!svg) return fallback();
      svg.classList.add('brand'); svg.removeAttribute('width'); svg.removeAttribute('height');
      var blocks = $$('g[data-k]', svg), stages = $$('g[data-s]', svg), marks = [];
      function clear() { marks.forEach(function (m) { if (m.parentNode) m.parentNode.removeChild(m); }); marks = []; }
      function mark(g, col) {
        var b = g.getBBox(), r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('x', b.x - 4); r.setAttribute('y', b.y - 4); r.setAttribute('width', b.width + 8); r.setAttribute('height', b.height + 8);
        r.setAttribute('rx', 16); r.setAttribute('fill', 'none'); r.setAttribute('stroke', col); r.setAttribute('stroke-width', 4); r.setAttribute('stroke-dasharray', '8 5'); r.setAttribute('pointer-events', 'none');
        g.parentNode.appendChild(r); marks.push(r);
      }
      function showBlock(k) {
        clear(); var d = K[k], g = svg.querySelector('g[data-k="' + k + '"]'); mark(g, '#153385');
        panel.innerHTML = '<b>' + d[0] + '</b><br>' + d[1] + '<br><br>RBI paragraphs: ' + cs(d[2]) + (d[3].length ? '<br><br>Lifecycle stages: ' + d[3].map(function (n) { return '<span class="pill">' + n + ' · ' + ST[n - 1] + '</span>'; }).join(' ') : '');
      }
      function showStage(n) {
        clear(); var sg = svg.querySelector('g[data-s="' + n + '"]'); mark(sg, '#153385');
        var keys = Object.keys(K).filter(function (k) { return K[k][3].indexOf(n) > -1; });
        keys.forEach(function (k) { mark(svg.querySelector('g[data-k="' + k + '"]'), '#0B64DD'); });
        panel.innerHTML = '<span class="pill">Stage ' + n + '</span> <b>' + ST[n - 1] + '</b> <span class="v">(RBI ' + RB[n - 1] + ')</span><br><br>Supported by: ' + keys.map(function (k) { return '<b>' + K[k][0] + '</b>'; }).join(' · ');
      }
      blocks.forEach(function (g) { g.addEventListener('click', function () { showBlock(g.getAttribute('data-k')); }); });
      stages.forEach(function (g) { g.addEventListener('click', function () { showStage(+g.getAttribute('data-s')); }); });
      showStage(5);
    }).catch(fallback);
  };

  /* ---------- Elastic platform survey ---------- */
  W.ecosystem = function (root) {
    var D = 'https://www.elastic.co/docs/';
    var L = [
      ['Search & AI', 'The retrieval and model layer.', [
        ['Hybrid search', 'Keyword + vector retrieval fused with reciprocal rank fusion; semantic_text fields; reranking retrievers.', [133, 143, 144], D + 'solutions/search/hybrid-semantic-text', ''],
        ['Inference API & Elastic Inference Service', 'Connect embedding, rerank and chat models from different providers, or your own. Elastic has published multilingual Jina embeddings and rerankers on its service.', [49, 122, 123], D + 'api/doc/elasticsearch/group/endpoint-inference', 'Validate quality on your languages'],
        ['ES|QL', 'Piped query language for analytics; also used for parameterised, read-only agent tools.', [87, 95, 139], D + 'explore-analyze/query-filter/languages/esql', ''],
        ['NLP & PII handling', 'Import NER models, run them in ingest pipelines, then redact. Custom patterns via the redact processor.', [77, 154], D + 'explore-analyze/machine-learning/nlp/ml-nlp-ner-example', 'Example model finds people, places, organisations']
      ]],
      ['Agents & automation', 'Where AI acts, and where people step in.', [
        ['Agent Builder', 'Custom agents with instructions and tools (index search, ES|QL, MCP, workflow tools), chat and persisted conversation history.', [139, 140, 142], D + 'explore-analyze/ai-features/elastic-agent-builder', 'Check licensing and version'],
        ['MCP and A2A servers', 'Expose tools and agents to other systems; tool calls run with the caller’s permissions.', [139, 157], D + 'explore-analyze/ai-features/agent-builder/mcp-server', ''],
        ['Workflows', 'Automation made of action, flow-control, AI and data steps, with connectors to external systems.', [101, 102, 103, 140], D + 'explore-analyze/workflows/steps', ''],
        ['Human-in-the-loop steps', 'waitForApproval (approve / reject) and waitForInput (structured form) pause a run until a person responds.', [40, 41, 43, 140, 152], D + 'explore-analyze/workflows/authoring-techniques/human-in-the-loop', 'Documented from Elastic Stack 9.4; confirm each step for your release'],
        ['Agents ↔ Workflows', 'Expose a workflow as an agent tool; run pre- and post-execution workflows around an agent; call an agent from a workflow (ai.agent).', [133, 135, 140], D + 'explore-analyze/ai-features/agent-builder/agents-and-workflows', ''],
        ['Evaluation workflows', 'Published example of LLM-as-a-judge evaluation (correctness, faithfulness, context relevance) built as a Workflow.', [85, 86, 87, 99, 166], 'https://www.elastic.co/search-labs/blog/rag-evaluation-elasticsearch-workflows', 'Vendor blog; pair with expert review']
      ]],
      ['Observability', 'Seeing how AI behaves over time.', [
        ['LLM observability', 'Latency, token use, errors and prompts/responses for providers such as Bedrock, Azure OpenAI, Vertex AI.', [94, 95, 96], D + 'solutions/observability/apps/llm-observability', ''],
        ['EDOT & OpenTelemetry tracing', 'Application-level traces of LLM calls from instrumented apps.', [142, 166], D + 'reference/opentelemetry/use-cases/llms/', 'Documented as tech preview; coverage varies by language'],
        ['APM, logs and Streams', 'Distributed traces and log investigation in one place.', [166, 169, 170], D + 'solutions/observability/apm', ''],
        ['Anomaly detection, alerting, SLOs', 'Detect unusual behaviour, set thresholds, escalate.', [95, 96, 167], D + 'explore-analyze/machine-learning/anomaly-detection', 'Quality drift needs your own metrics'],
        ['Agent Builder traces', 'Collect traces of agent runs, with an option to include the system prompt.', [98, 142], D + 'explore-analyze/ai-features/agent-builder/collect-traces', '']
      ]],
      ['Security', 'Detecting misuse and managing incidents.', [
        ['SIEM detection rules', 'Including prebuilt rules for AI agents and LLM platforms mapped to MITRE ATLAS.', [158, 168], 'https://elastic.co/security-labs/blog/ai-security-detection-rules-coding-agents-mcp', 'Announced with Elastic 9.6; confirm in release notes'],
        ['Cases', 'Track an incident from detection to root cause and lessons learned.', [168, 169, 170], D + 'solutions/security/investigate/cases', ''],
        ['Attack Discovery', 'LLM-assisted correlation of alerts for analysts.', [168], D + 'solutions/security/ai/attack-discovery', 'Documented as technical preview in serverless'],
        ['Audit logging', 'Elasticsearch and Kibana audit events, including agent, tool and conversation events.', [142, 166, 172], 'https://www.elastic.co/guide/en/elasticsearch/reference/current/enable-audit-logging.html', '']
      ]],
      ['Governance & data protection', 'Who can see and change what; how long it is kept.', [
        ['RBAC, DLS/FLS and Spaces', 'Roles; document- and field-level security; scoped workspaces.', [31, 139, 157], D + 'deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level', ''],
        ['API keys and SSO', 'Scoped, revocable keys; SAML/OIDC and other realms.', [139, 142, 157], D + 'deploy-manage/api-keys/elasticsearch-api-keys', ''],
        ['Encryption', 'TLS; customer-managed keys on Elastic Cloud Hosted (Enterprise); disk encryption on self-managed; FIPS mode for self-managed and ECK.', [155, 157], D + 'deploy-manage/security/encrypt-deployment-with-customer-managed-encryption-key', 'Subscription and deployment dependent'],
        ['Retention', 'Index lifecycle management, data tiers and searchable snapshots (Enterprise).', [104, 109], D + 'manage-data/lifecycle/data-tiers', ''],
        ['Recovery & replication', 'Snapshots, cross-cluster replication and cross-cluster search.', [100, 162, 164], D + 'deploy-manage/remote-clusters', '']
      ]],
      ['Deployment & assurance', 'Where it runs and how you assess Elastic itself.', [
        ['Elastic Cloud (Hosted and Serverless)', 'Regions include Mumbai on AWS and GCP, and Central India (Pune) on Azure for Hosted; Serverless is listed in Mumbai on GCP.', [119], D + 'reference/cloud/cloud-hosted/regions', 'Region pages change; check the current one'],
        ['Self-managed and Kubernetes', 'Run on your own infrastructure for data that must stay on-premises.', [119, 123], D + 'deploy-manage/deploy/self-managed', ''],
        ['Trust Center', 'Elastic’s audit and certification portfolio (e.g. SOC 2, ISO 27001) with downloadable reports.', [112, 113, 114], 'https://www.elastic.co/trust', 'Confirm current scope there'],
        ['Your own due diligence', 'RBI expects you to assess any third party yourself, and outsourcing rules still apply.', [111, 113, 117], '', 'Elastic is a dependency too (¶120)']
      ]]
    ];
    root.innerHTML = '<h4>The Elastic platform, layer by layer</h4><p class="cap">Click a layer. Each capability lists the RBI paragraphs it can support. Availability depends on version, deployment and subscription.</p><div class="chips"></div><div class="panel"></div>';
    L.forEach(function (l) { $('.chips', root).appendChild(el('<button>' + l[0] + '</button>')); });
    tabs(root, '.chips button', function (i) {
      var l = L[i];
      $('.panel', root).innerHTML = '<b>' + l[0] + '</b> · ' + l[1] + '<ul>' + l[2].map(function (x) {
        return '<li><b>' + (x[3] ? '<a href="' + x[3] + '" target="_blank" rel="noopener">' + x[0] + '</a>' : x[0]) + '</b>: ' + x[1] + ' ' + cs(x[2]) + (x[4] ? ' <span class="v">· ' + x[4] + '</span>' : '') + '</li>';
      }).join('') + '</ul>';
    }, 1);
  };

  /* ---------- Annex replayed on Elastic ---------- */
  W.annexel = function (root) {
    var D = 'https://www.elastic.co/docs/';
    var S = [
      ['Identify & assess', 'Record the use case in an AI inventory index (owner, tier, model, data, autonomy, status) and give risk and audit dashboards over it.', 'The assessment, appetite check and sign-offs. Elastic is where the record lives.', 'p', [['ILM', D + 'manage-data/lifecycle/index-lifecycle-management']], [106, 107]],
      ['Proof of concept', 'Load governed historical data into a sandbox deployment. Store the AI recommendation next to the existing outcome and compare by category with ES|QL aggregations to surface differences; run an evaluation workflow over the sample.', 'Deciding which differences matter and whether to refine, test more or stop.', 'p', [['ES|QL', D + 'explore-analyze/query-filter/languages/esql']], [50, 51, 87]],
      ['Alternative data', 'Field-level security and ingest redaction limit what enters and is exposed; provenance and consent fields on each record let you filter sources in or out.', 'Judging relevance, fairness and consent. A platform cannot decide what is discriminatory.', 'p', [['Redact processor', D + 'reference/enrich-processor/redact-processor'], ['Field-level security', D + 'deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level']], [57, 77, 78, 80]],
      ['Vendor due diligence', 'Keep a vendor register index (provider, model, version, data flows, conditions, review dates) with alerts on review dates; capture model and version on every interaction; a model-agnostic Inference API keeps an alternative model ready.', 'The due diligence itself, contract terms and approval conditions.', 'p', [['Inference API', D + 'api/doc/elasticsearch/group/endpoint-inference']], [112, 113, 114, 115]],
      ['Human oversight & boundaries', 'Run the recommendation through a Workflow with a human-in-the-loop step: the credit officer sees the recommendation and the evidence, then approves, rejects or overrides with notes (waitForApproval / waitForInput). The decision and approver are recorded in the execution history. Role-based access limits what the system can read.', 'Defining when review is required, who may approve, and giving officers real authority and information.', 'n', [['Human-in-the-loop workflows', D + 'explore-analyze/workflows/authoring-techniques/human-in-the-loop'], ['Roles & permissions', D + 'deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level']], [40, 43, 76, 152]],
      ['Test before go-live', 'Run LLM-as-a-judge evaluation workflows (correctness, faithfulness, context relevance) on versioned evaluation sets; observability for latency and errors; index adversarial test prompts and outcomes so findings feed monitoring.', 'Choosing tests and thresholds; interpreting fairness and explainability results; expert review of what an LLM judge scores.', 'p', [['Evaluation workflow (Search Labs)', 'https://www.elastic.co/search-labs/blog/rag-evaluation-elasticsearch-workflows'], ['LLM observability', D + 'solutions/observability/apps/llm-observability']], [85, 88, 159, 161]],
      ['Controlled deployment', 'Run in shadow mode: log the AI recommendation beside the real decision and compare in dashboards; expand by cohort using a flag on the record.', 'The go / no-go call after reviewing evidence.', 'p', [['Dashboards', D + 'explore-analyze/dashboards']], [53, 92, 93]],
      ['Monitoring finds a problem', 'Anomaly detection and alerting on recommendation distributions by category; query for the affected cases to review; open a case to record the issue and the fix.', 'Root cause, remediation and strengthening the control.', 'n', [['Anomaly detection', D + 'explore-analyze/machine-learning/anomaly-detection'], ['Cases', D + 'solutions/security/investigate/cases']], [94, 95, 166, 170]],
      ['Vendor changes the model', 'Because model version is recorded per decision, re-run the evaluation workflow on the same regression set, compare outcomes before and after, and alert on distribution shift.', 'Contracting for advance notice, and deciding whether to defer the rollout.', 'p', [['Alerting', D + 'explore-analyze/alerting/alerts']], [99, 116, 129]],
      ['Review & narrow the scope', 'Dashboards of intervention rate by category show where the system still needs heavy human input; records are retained for disputes under your policy.', 'Reverting a category to the conventional process and recording why.', 'p', [['ILM', D + 'manage-data/lifecycle/index-lifecycle-management']], [54, 102, 104]]
    ];
    root.innerHTML = '<h4>Annex steps: what Elastic does, and what stays with you</h4><p class="cap">Same ten steps as the Annex. The mapping is my illustration.</p><div class="chips"></div><div class="panel"></div>';
    S.forEach(function (s, i) { $('.chips', root).appendChild(el('<button>' + (i + 1) + '</button>')); });
    tabs(root, '.chips button', function (i) {
      var t = S[i];
      $('.panel', root).innerHTML = '<span class="pill">Step ' + (i + 1) + '</span> <b>' + t[0] + '</b><br><br><b>On Elastic:</b> ' + t[1] + '<br><br><b>Stays with you:</b> ' + t[2] + '<br><br>' + t[4].map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join(' · ') + '<br><br>RBI paragraphs: ' + cs(t[5]);
    }, 7);
  };

  /* ---------- Mapping matrix ---------- */
  W.mapping = function (root) {
    var D = 'https://www.elastic.co/docs/';
    var YP = ["Decide which actions need approval, who may approve, and the time limit.", "Decide what the notice says and which checks matter; test your own reply flow.", "Choose the tests, thresholds and reviewers; interpret fairness and explainability.", "Keep your own version history of agent instructions; review the audit trail.", "Tune and triage the rules; run the response process.", "Decide which identifiers to protect; add custom patterns for account numbers.", "Check certifications against your own requirements; document the assessment.", "Decide who gets which role; review access regularly.", "Judge relevance, consent and fairness of the data; a platform cannot.", "Curate the trusted sources; decide what the system may answer.", "Decide which tools each agent gets, and keep them read-only where possible.", "Build any application-level switch; define who can pull the plug and when.", "Set thresholds, owners and escalation paths.", "Log quality scores per release and set the deviation limits.", "Define what to retain and who investigates; run the root-cause review.", "Define misuse scenarios and the incident process.", "Own the inventory content and keep your own version history; no turnkey registry.", "Set the retention period in your policy.", "Choose alternative models and exit plans; negotiate the contracts.", "Define fallbacks and test them regularly.", "Decide who may experiment and under what rules.", "The disclosure duty, the human channel and the grievance process.", "The decisions themselves: policy, appetite, three lines of defence, tiering."];
    var M = [
      ['II, V, VII, VIII', '40–43, 140, 152', 'Human review and approval of AI-initiated actions; reviewers with authority', 'Elastic Workflows human-in-the-loop: waitForApproval pauses a run for approve / reject, waitForInput collects a structured decision. Expose the workflow as an Agent Builder tool so the agent can request an action that only runs after approval; decision and approver are recorded in execution history.', 'n', [['Human-in-the-loop workflows', D + 'explore-analyze/workflows/authoring-techniques/human-in-the-loop'], ['waitForApproval', D + 'explore-analyze/workflows/steps/wait-for-approval'], ['Agents and workflows', D + 'explore-analyze/ai-features/agent-builder/agents-and-workflows']]],
      ['VII, VIII', '133, 135, 149', 'Automated checks; indicate AI-generated content', 'Assign pre-execution and post-execution workflows to an agent to stamp an AI notice, log the exchange and run follow-up checks. Test whether a post-execution step can block a reply in your design.', 'p', [['Agents and workflows', D + 'explore-analyze/ai-features/agent-builder/agents-and-workflows']]],
      ['V', '84–88, 99, 134, 166', 'Testing for faithfulness and relevance; regression after change', 'LLM-as-a-judge evaluation built as a Workflow (correctness, faithfulness, context relevance), run on every model, prompt or retrieval change. Pair with expert review.', 'p', [['RAG evaluation with Workflows', 'https://www.elastic.co/search-labs/blog/rag-evaluation-elasticsearch-workflows'], ['Agent evaluation', 'https://www.elastic.co/search-labs/blog/ai-agent-evaluation-elastic']]],
      ['V, VII, X', '98, 142, 166', 'Who changed an agent, tool or instruction; conversation history', 'Kibana audit events for creating, updating and deleting agents, tools and skills, and for conversation creation; persisted conversation history; collected agent traces (optionally with the system prompt). Keep your own version record of instructions.', 'n', [['Collect Agent Builder traces', D + 'explore-analyze/ai-features/agent-builder/collect-traces'], ['Custom agents', D + 'explore-analyze/ai-features/agent-builder/custom-agents']]],
      ['IX, X', '158, 168', 'AI-specific threat detection', 'Prebuilt detection rules for AI agents and LLM platforms mapped to MITRE ATLAS (announced with Elastic 9.6; confirm in your release notes).', 'n', [['AI security detection rules', 'https://elastic.co/security-labs/blog/ai-security-detection-rules-coding-agents-mcp'], ['MITRE ATLAS coverage', 'https://elastic.co/security-labs/blog/mitre-atlas-elastic-security-detection-coverage']]],
      ['V', '77, 154', 'Find and protect PII in free text', 'Import an NER model, run it in an ingest pipeline, then redact; custom patterns via the redact processor. Example models detect people, places and organisations, not account numbers.', 'p', [['NER example', D + 'explore-analyze/machine-learning/nlp/ml-nlp-ner-example'], ['Redact processor', D + 'reference/enrich-processor/redact-processor']]],
      ['VI, IX', '111–114, 119, 157', 'Data residency, encryption, certifications; assessing the platform itself', 'Hosted regions in Mumbai (AWS, GCP) and Central India (Azure); self-managed for on-prem; customer-managed keys on Cloud Hosted (Enterprise); FIPS mode for self-managed / ECK; Trust Center for certifications. You still assess Elastic as a third party.', 'p', [['Cloud regions', D + 'reference/cloud/cloud-hosted/regions'], ['Customer-managed keys', D + 'deploy-manage/security/encrypt-deployment-with-customer-managed-encryption-key'], ['Trust Center', 'https://www.elastic.co/trust']]],
      ['II, VII, IX', '31, 139, 157', 'Least-privilege access to data, tools and AI components', 'Role-based access control with document- and field-level security; scoped API keys; Agent Builder privileges and MCP tool calls limited to the caller’s permissions.', 'n', [['Document & field-level security', D + 'deploy-manage/users-roles/cluster-or-deployment-auth/controlling-access-at-document-field-level'], ['Agent Builder permissions', D + 'explore-analyze/ai-features/agent-builder/permissions']]],
      ['V', '77–80, 119, 154', 'Data suitability, provenance, privacy, sensitive data handling', 'Ingest pipelines incl. the redact processor to mask sensitive values before indexing; per-index and per-field permissions; choose where data lives (self-managed or cloud region).', 'p', [['Redact processor', D + 'reference/enrich-processor/redact-processor'], ['Self-managed deployment', D + 'deploy-manage/deploy/self-managed']]],
      ['VII', '131, 133, 143–144', 'Reduce hallucination with trusted sources and retrieval; know what influences an output', 'Hybrid search (BM25 + vector) with reciprocal rank fusion, semantic_text and reranking retrievers; return the retrieved passages alongside answers.', 'n', [['Hybrid search with semantic_text', D + 'solutions/search/hybrid-semantic-text'], ['Inference API', D + 'api/doc/elasticsearch/group/endpoint-inference']]],
      ['VII', '139–142', 'Define agent permissions and tools; reconstruct agent actions', 'Agent Builder exposes explicit tools (e.g. ES|QL, index search, MCP); give agents read-only tools; log tool calls and conversations to data streams for reconstruction.', 'p', [['Agent Builder', D + 'explore-analyze/ai-features/elastic-agent-builder'], ['Tools', D + 'explore-analyze/ai-features/agent-builder/tools'], ['MCP server', D + 'explore-analyze/ai-features/agent-builder/mcp-server']]],
      ['VII, IX', '142, 163', 'Independent ability to suspend or terminate an agent; kill switch', 'Invalidate the API key or revoke the role the agent runs under, which cuts its data access immediately. Application-level switches are still yours to build.', 'p', [['API keys', D + 'deploy-manage/api-keys/elasticsearch-api-keys']]],
      ['V, X', '94–97, 166–167', 'Monitor performance, drift, anomalies; thresholds and escalation', 'LLM observability (latency, token use, errors, prompts/responses) for providers such as Bedrock, Azure OpenAI, Vertex AI; ML anomaly detection; alerting rules; SLOs.', 'n', [['LLM observability', D + 'solutions/observability/apps/llm-observability'], ['Anomaly detection', D + 'explore-analyze/machine-learning/anomaly-detection'], ['Alerting', D + 'explore-analyze/alerting/alerts'], ['SLOs', D + 'solutions/observability/incident-management/service-level-objectives-slos']]],
      ['V', '95', 'Detect gradual degradation, not just outages', 'Model quality is not measured automatically: log evaluation scores or outcome metrics per release, then trend them and alert on deviation.', 'p', [['Anomaly detection', D + 'explore-analyze/machine-learning/anomaly-detection']]],
      ['X', '166, 169–170', 'Keep information to investigate; root-cause an incident', 'Audit logging for Elasticsearch and Kibana; APM / OpenTelemetry traces; correlate in one place.', 'n', [['Audit logging', 'https://www.elastic.co/guide/en/elasticsearch/reference/current/enable-audit-logging.html'], ['APM', D + 'solutions/observability/apm']]],
      ['IX, X', '158, 168–170', 'Detect manipulation or misuse; manage incidents', 'Detection rules and alerts over AI telemetry; cases to track the incident. Elastic’s LLM monitoring material describes watching prompts and responses for sensitive data leaks and prompt injection.', 'p', [['Elastic Security cases', D + 'solutions/security/investigate/cases'], ['AI-assisted security ops', D + 'solutions/security/ai']]],
      ['V', '100, 102, 106–109', 'AI inventory, documentation, version records, revert', 'Index inventory and change records as documents; dashboards for owners and tiers; snapshot and restore to roll back retrieval indices. No turnkey “AI registry”.', 'p', [['Snapshot and restore', D + 'deploy-manage/tools/snapshot-and-restore']]],
      ['V', '104, 109', 'Retain records for disputes; period per own policy', 'Index lifecycle management and data tiers to retain and age out interaction and decision records on your schedule.', 'n', [['ILM', D + 'manage-data/lifecycle/index-lifecycle-management'], ['Data streams', D + 'manage-data/data-store/data-streams']]],
      ['VI', '120–124', 'Avoid concentration; keep alternatives; exit and portability', 'Model-agnostic Inference API (swap providers, host your own); deploy self-managed or on a choice of clouds; open APIs and standard data formats. See my LiteLLM post for a private-model example.', 'n', [['Inference API', D + 'api/doc/elasticsearch/group/endpoint-inference'], ['LiteLLM + Elasticsearch (my post)', '/blogs/vector-search-with-litellm-elasticsearch/']]],
      ['IX', '162–164', 'Operate safely when the model or service is unavailable; test fallbacks', 'Replicas and cross-cluster replication for availability; keyword (lexical) search as a fallback when embedding or LLM services fail; snapshots for recovery.', 'p', [['Cross-cluster replication', D + 'deploy-manage/tools/cross-cluster-replication']]],
      ['III, IV', '49, 59–60', 'Sandboxes; Indian-language and voice access', 'Separate deployments or Spaces for experiments; multilingual embedding models via the Inference API for Indian-language retrieval.', 'p', [['Inference API', D + 'api/doc/elasticsearch/group/endpoint-inference']]],
      ['VIII', '149–153', 'Disclose AI, explain, human channel, grievance', 'Record the disclosure shown, the passages behind an explanation, each hand-off to a person and each override; route escalations through a human-in-the-loop step; tag AI-related complaints so reviewers and audit can search them. The duty itself, the human channel and grievance routing stay with your teams.', 'x', []],
      ['II', '18–45', 'Strategy, policy, appetite, three lines, tiering', 'The decisions are the Board’s. Hold the inventory, approvals and exceptions as indexed records; build Board and second-line dashboards (tier, owner, incidents); make the policy searchable for staff.', 'x', []]
    ];
    var gu = ['All', 'II', 'III, IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
    root.innerHTML = '<h4>RBI expectation → Elastic capability</h4><p class="cap">Filter by Guidance or search. “Your part” is what stays with the bank: Elastic supplies the capability and the evidence, people own the decision.</p><div class="chips"></div><div class="mt"><input type="search" placeholder="Search e.g. audit, kill switch, hallucination, ¶117…"></div><div class="tw"><table class="mt"><thead><tr><th>Guidance</th><th>¶</th><th>RBI expects</th><th>Elastic capability</th><th>Your part</th><th>Docs</th></tr></thead><tbody></tbody></table></div>';
    var tb = $('tbody', root);
    M.forEach(function (r) {
      tb.appendChild(el('<table><tr data-g="' + r[0] + '"><td>' + r[0] + '</td><td>' + r[1].split(', ').map(function (x) { return c(x); }).join(' ') + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + YP[M.indexOf(r)] + '</td><td>' + r[5].map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('<br>') + '</td></tr></table>').querySelector('tr'));
    });
    gu.forEach(function (g) { $('.chips', root).appendChild(el('<button>' + g + '</button>')); });
    var cur = 'All', q = '';
    function apply() {
      $$('tr[data-g]', tb).forEach(function (tr) {
        var gm = cur === 'All' || tr.getAttribute('data-g').split(', ').indexOf(cur) > -1 || (cur === 'III, IV' && /III|IV/.test(tr.getAttribute('data-g')));
        var qm = !q || tr.textContent.toLowerCase().indexOf(q) > -1;
        tr.classList.toggle('hide', !(gm && qm));
      });
    }
    tabs(root, '.chips button', function (i) { cur = gu[i]; apply(); }, 0);
    $('input', root).addEventListener('input', function (e) { q = e.target.value.toLowerCase().replace('¶', ''); apply(); });
  };

  /* ---------- Boot ---------- */
  function boot() { $$('.raai-w').forEach(function (r) { var f = W[r.getAttribute('data-w')]; if (f) { try { f(r); } catch (e) { console.error(e); } } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
