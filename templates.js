/* Hooks + Essay template section.
   Text inside [square brackets] is shown as a highlighted placeholder. */
(function () {
  const HOOKS = [
    ["The changing world", "In today's rapidly changing world, [TOPIC] has become an increasingly important part of modern life.", "Very versatile"],
    ["The growing importance", "As the world continues to develop, the importance of [TOPIC] continues to grow across different aspects of society."],
    ["The modern challenge", "One of the most significant challenges facing modern society today is [TOPIC]."],
    ["The impact statement", "Few things have influenced modern society as significantly as [TOPIC]."],
    ["The future perspective", "The future of [FIELD / SOCIETY] increasingly depends on how effectively [TOPIC] is addressed."],
    ["The importance to people", "Every day, millions of people are affected by [TOPIC], making it an issue that deserves greater attention."],
    ["The development statement", "Over the past few decades, significant developments in [FIELD] have changed the way people approach [TOPIC]."],
    ["The essential role", "In modern society, [TOPIC] plays an essential role in shaping people's lives and influencing future developments."],
    ["The concern statement", "Despite the progress achieved in recent years, [TOPIC] remains an important issue that requires attention."],
    ["The awareness statement", "Understanding [TOPIC] has become increasingly necessary as individuals and communities face new challenges in today's world."]
  ];

  const BEST = [
    ["#1", "Almost any topic"],
    ["#3", "Problems, challenges, disadvantages"],
    ["#9", "Issues requiring solutions or improvement"]
  ];

  const TEMPLATE = [
    ["Introduction (4–5 sentences)", "[Write a general hook related to the topic.] In today's world, [FULL TOPIC] has become an increasingly important issue in modern society. This is mainly due to [BACKGROUND DETAIL 1]. Another important factor is [BACKGROUND DETAIL 2]. This paper will discuss [FULL TOPIC AND FOCUS] through three main ideas: [MAIN IDEA 1], [MAIN IDEA 2], and [MAIN IDEA 3]."],
    ["Body paragraph 1: Main idea 1", "To begin with, [PARAPHRASE MAIN IDEA 1 FROM THE THESIS]. One important aspect of this is [YOUR OWN SUB-POINT]. This can be explained by [YOUR EXPLANATION]. For instance, [YOUR OWN RELEVANT EXAMPLE]. According to [AUTHOR] ([YEAR]), [ONE PARAPHRASED SENTENCE FROM THE PROVIDED READING]. This indicates that [YOUR INTERPRETATION OF THE SOURCE]. As a result, [EXPLAIN HOW THE EVIDENCE SUPPORTS YOUR MAIN IDEA]. Therefore, [OPTIONAL CONCLUDING SENTENCE]."],
    ["Body paragraph 2: Main idea 2", "In addition, [PARAPHRASE MAIN IDEA 2 FROM THE THESIS]. A further aspect to consider is [YOUR OWN SUB-POINT]. The main reason for this is [YOUR EXPLANATION]. A clear example of this is [YOUR OWN RELEVANT EXAMPLE]. As reported by [AUTHOR] ([YEAR]), [ONE PARAPHRASED SENTENCE FROM THE PROVIDED READING]. This evidence highlights that [YOUR INTERPRETATION OF THE SOURCE]. Consequently, [EXPLAIN HOW THE EVIDENCE SUPPORTS YOUR MAIN IDEA]. Thus, [OPTIONAL CONCLUDING SENTENCE]."],
    ["Body paragraph 3: Main idea 3", "Finally, [PARAPHRASE MAIN IDEA 3 FROM THE THESIS]. One significant point related to this is [YOUR OWN SUB-POINT]. This is particularly relevant because [YOUR EXPLANATION]. To illustrate, [YOUR OWN RELEVANT EXAMPLE]. Research by [AUTHOR] ([YEAR]) suggests that [ONE PARAPHRASED SENTENCE FROM THE PROVIDED READING]. This demonstrates that [YOUR INTERPRETATION OF THE SOURCE]. For this reason, [EXPLAIN HOW THE EVIDENCE SUPPORTS YOUR MAIN IDEA]. Hence, [OPTIONAL CONCLUDING SENTENCE]."],
    ["Conclusion", "In conclusion, [FULL TOPIC] is an important issue that can have a significant impact on [PEOPLE / SOCIETY / THE ENVIRONMENT / THE FIELD]. Regarding the first point, [SUMMARY OF MAIN IDEA 1]. Another important aspect is that [SUMMARY OF MAIN IDEA 2]. The discussion also shows that [SUMMARY OF MAIN IDEA 3]. These points can affect [OVERALL IMPACT OR CONSEQUENCE]. Therefore, it is important to [RECOMMENDATION / ADVICE / SUGGESTION] to help [DESIRED RESULT]."]
  ];

  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ph = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');

  function hookHTML(text, topic) {
    let t = esc(text);
    if (topic) t = t.replace(/\[TOPIC\]/g, '<span class="fill">' + esc(topic) + "</span>");
    return t.replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
  }

  const bestRows = BEST.map(r => "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td></tr>").join("");

  const sec = document.createElement("section");
  sec.id = "template";
  sec.innerHTML =
    "<h2>Hooks and essay template</h2>" +
    '<p class="sub">Start with a hook, then fill the template sentence by sentence. Replace every highlighted placeholder with your own ideas.</p>' +
    '<h3 class="sh">10 ways to open your introduction</h3>' +
    '<div class="topic"><label for="tpTopic">Your topic</label>' +
    '<input type="search" id="tpTopic" placeholder="e.g. artificial intelligence in education"></div>' +
    '<p class="sub">Type your topic and every hook fills in for you.</p>' +
    '<ol class="hooks" id="tpHooks"></ol>' +
    '<div class="tw"><table><thead><tr><th>Hook</th><th>Best use</th></tr></thead><tbody>' + bestRows + "</tbody></table></div>" +
    '<h3 class="sh">ENGL 203 final exam essay template</h3>' +
    '<div class="tplbar"><span>Introduction, three body paragraphs, conclusion.</span>' +
    '<button type="button" class="mini" id="tpCopyAll">Copy full template</button></div>' +
    '<div class="tpl" id="tpDoc"></div>';

  const anchor = document.getElementById("essays") || document.getElementById("practice");
  if (anchor) anchor.parentNode.insertBefore(sec, anchor);
  else (document.querySelector("main") || document.body).appendChild(sec);

  const navModel = document.querySelector('.nav a[href="#model"]');
  if (navModel) navModel.insertAdjacentHTML("afterend", '<a href="#template">Template</a>');

  const list = sec.querySelector("#tpHooks");
  const topicIn = sec.querySelector("#tpTopic");

  function drawHooks() {
    const topic = topicIn.value.trim();
    list.innerHTML = HOOKS.map((h, i) =>
      '<li class="hook"><span class="n">' + (i + 1) + "</span>" +
      '<span class="nm">' + esc(h[0]) + (h[2] ? '<span class="best">' + esc(h[2]) + "</span>" : "") + "</span>" +
      '<button type="button" class="mini cp" data-i="' + i + '">Copy</button>' +
      "<p>" + hookHTML(h[1], topic) + "</p></li>").join("");
  }

  sec.querySelector("#tpDoc").innerHTML = TEMPLATE.map(t =>
    '<div class="blk"><span class="tag">' + esc(t[0]) + "</span><p>" + ph(t[1]) + "</p></div>").join("");

  function copy(text, btn) {
    const done = () => { const o = btn.textContent; btn.textContent = "Copied"; setTimeout(() => { btn.textContent = o; }, 1400); };
    try { navigator.clipboard.writeText(text).then(done, () => {}); } catch (e) { /* clipboard unavailable */ }
  }

  list.addEventListener("click", e => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    const topic = topicIn.value.trim();
    let text = HOOKS[+b.dataset.i][1];
    if (topic) text = text.replace(/\[TOPIC\]/g, topic);
    copy(text, b);
  });
  sec.querySelector("#tpCopyAll").addEventListener("click", e =>
    copy(TEMPLATE.map(t => t[0] + "\n" + t[1]).join("\n\n"), e.currentTarget));
  topicIn.addEventListener("input", drawHooks);
  drawHooks();
})();
