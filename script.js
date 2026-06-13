"use strict";

const STORAGE_KEY = "theorem-at-dawn-save-v2";
const SETTINGS_KEY = "theorem-at-dawn-settings-v1";
const IMAGE_PATHS = {
  observatory: "assets/images/observatory.webp",
  club: "assets/images/club-room.webp",
  rooftop: "assets/images/rooftop.webp",
};

const uiText = {
  ja: {
    originalDemo: "ORIGINAL VISUAL NOVEL DEMO",
    titleCopy:
      "廃止前夜の天文台。止まったはずの受信機が、町の未来を告げ始める。",
    noticeTitle: "SAMPLE / 非商用",
    noticeCopy:
      "個人のVibe Coding実験用サンプルです。背景・人物画像はすべてAI生成であり、商用目的ではありません。物語・人物設定もAIが演示用に創作した架空の内容で、現実の人物・団体・場所・出来事とは一切関係ありません。",
    start: "はじめから",
    continue: "つづきから",
    titleMeta: "BILINGUAL SHORT STORY / APPROX. 8 MIN",
    choose: "選択してください",
    history: "履歴",
    back: "選択へ",
    restart: "最初から",
    auto: "オート",
    autoStop: "停止",
    ending: "ENDING",
    playAgain: "もう一度読む",
    returnTitle: "タイトルへ",
    historyTitle: "会話履歴",
    close: "閉じる",
    saved: "進行を保存しました",
    noCheckpoint: "戻れる選択肢はありません",
    restored: "直前の選択肢に戻りました",
    restartConfirm: "物語を最初からやり直しますか？",
    chapter: "CHAPTER",
  },
  en: {
    originalDemo: "ORIGINAL VISUAL NOVEL DEMO",
    titleCopy:
      "On the observatory's final night, a silent receiver begins predicting the town's future.",
    noticeTitle: "SAMPLE / NON-COMMERCIAL",
    noticeCopy:
      "A personal vibe coding experiment. All character and background images are AI-generated and used only for this non-commercial demo. The story and characters are fictional content created by AI for demonstration purposes and have no connection to any real person, organization, place, or event.",
    start: "NEW STORY",
    continue: "CONTINUE",
    titleMeta: "BILINGUAL SHORT STORY / APPROX. 8 MIN",
    choose: "CHOOSE YOUR RESPONSE",
    history: "LOG",
    back: "REWIND",
    restart: "RESTART",
    auto: "AUTO",
    autoStop: "STOP",
    ending: "ENDING",
    playAgain: "PLAY AGAIN",
    returnTitle: "TITLE SCREEN",
    historyTitle: "TRANSCRIPT",
    close: "CLOSE",
    saved: "Progress saved",
    noCheckpoint: "No previous choice is available",
    restored: "Returned to the previous choice",
    restartConfirm: "Restart the story from the beginning?",
    chapter: "CHAPTER",
  },
};

const speakerNames = {
  narrator: { ja: "語り", en: "NARRATION" },
  you: { ja: "あなた", en: "YOU" },
  a: { ja: "Aさん", en: "A" },
  b: { ja: "Bさん", en: "B" },
};

const chapters = {
  one: { ja: "01 / 午前四時十七分", en: "01 / 4:17 A.M." },
  two: { ja: "02 / 証明の外側", en: "02 / OUTSIDE THE PROOF" },
  three: { ja: "03 / 夜明けの定理", en: "03 / THEOREM AT DAWN" },
};

const endings = {
  openSky: {
    number: "01 / 03",
    title: { ja: "ひらかれた空", en: "THE OPEN SKY" },
    copy: {
      ja: "警報は間に合い、夜明けとともに観測記録は公開された。天文台は閉じても、三人の証明は町の誰もが続きを書ける形で残った。",
      en: "The warning arrives in time, and the archive is opened at dawn. The observatory closes, but your proof remains where anyone in town can continue it.",
    },
  },
  quietProof: {
    number: "02 / 03",
    title: { ja: "静かな証明", en: "THE QUIET PROOF" },
    copy: {
      ja: "港の管理室だけが報告を受け取り、町は何事もなく朝を迎えた。誰にも知られない成功を、三人だけが古い屋上で分かち合った。",
      en: "Only the harbor office receives the report, and the town wakes without incident. On the old rooftop, the three of you share a success no one else will ever notice.",
    },
  },
  lastSignal: {
    number: "03 / 03",
    title: { ja: "最後の信号", en: "THE LAST SIGNAL" },
    copy: {
      ja: "結論を待つ間に潮位は上がった。被害は小さかったが、完璧な証明がいつも正しい行動とは限らないことを、朝の静けさが教えていた。",
      en: "The tide rises while you wait for certainty. The damage is limited, but the morning leaves one lesson behind: a perfect proof is not always the same as the right action.",
    },
  },
};

const story = {
  start: {
    chapter: "one",
    bg: "observatory",
    speaker: "narrator",
    present: [],
    text: {
      ja: "午前四時十七分。取り壊しを明日に控えた星見ヶ丘天文台には、雨と古い時計の音だけが残っていた。",
      en: "4:17 a.m. Rain and an old clock were the only sounds left in Hoshimigaoka Observatory, one day before its demolition.",
    },
    next: "arrival",
  },
  arrival: {
    chapter: "one",
    bg: "observatory",
    speaker: "you",
    present: [],
    text: {
      ja: "忘れたノートを取りに来ただけだった。けれど、閉鎖されたはずの観測室から細い光が漏れている。",
      en: "I only came back for a forgotten notebook. But a narrow line of light is leaking from the observation room.",
    },
    next: "bSignal",
  },
  bSignal: {
    chapter: "one",
    bg: "club",
    speaker: "b",
    present: ["b"],
    text: {
      ja: "遅い。聞いて。電源を抜いた受信機が、九十秒ごとに同じ八つの音を返してる。",
      en: "You're late. Listen. The receiver is unplugged, but every ninety seconds it repeats the same eight tones.",
    },
    next: "aSequence",
  },
  aSequence: {
    chapter: "one",
    bg: "club",
    speaker: "a",
    present: ["a", "b"],
    text: {
      ja: "音そのものじゃない。間隔よ。十二、七、十二、九……これは、この部屋の観測記録を指している。",
      en: "Not the tones. The intervals. Twelve, seven, twelve, nine... They're pointing to entries in this room's observation archive.",
    },
    next: "firstChoice",
  },
  firstChoice: {
    chapter: "one",
    bg: "club",
    speaker: "you",
    present: ["a", "b"],
    text: {
      ja: "二人は同時にこちらを見た。残された時間で、先に確かめられるのは一つだけだ。",
      en: "They both look at me. With the time we have left, we can only investigate one lead first.",
    },
    choices: [
      {
        text: {
          ja: "Aさんと紙の観測記録を調べる",
          en: "Search the paper archive with A",
        },
        next: "archivePath",
        set: { lead: "archive" },
      },
      {
        text: {
          ja: "Bさんと受信機の発信源を追う",
          en: "Trace the receiver signal with B",
        },
        next: "receiverPath",
        set: { lead: "receiver" },
      },
    ],
  },
  archivePath: {
    chapter: "one",
    bg: "club",
    speaker: "a",
    present: ["a"],
    text: {
      ja: "この数字はページじゃない。潮位計の校正値……十二年前から、同じずれが少しずつ大きくなってる。",
      en: "These aren't page numbers. They're tide-gauge calibration values... The same error has been growing for twelve years.",
    },
    next: "archiveBond",
  },
  archiveBond: {
    chapter: "one",
    bg: "club",
    speaker: "you",
    present: ["a"],
    text: {
      ja: "Aさんの指は震えていた。天文台を守りたいのではない。この記録が、最後に誰かを守れるかもしれないのだ。",
      en: "A's fingers are trembling. This isn't about saving the observatory. Its records might still save someone else.",
    },
    next: "converge",
  },
  receiverPath: {
    chapter: "one",
    bg: "club",
    speaker: "b",
    present: ["b"],
    text: {
      ja: "発信源は天文台じゃない。港の旧式潮位計が、保守用の周波数に混線してる。しかも値は上がり続けてる。",
      en: "The source isn't the observatory. The old harbor tide gauge is bleeding into a maintenance frequency, and its readings keep rising.",
    },
    next: "receiverBond",
  },
  receiverBond: {
    chapter: "one",
    bg: "club",
    speaker: "you",
    present: ["b"],
    text: {
      ja: "Bさんは笑ってみせたが、ヘッドホンを握る手は強張っている。冗談で済ませられる数字ではない。",
      en: "B forces a smile, but her grip tightens around the headphones. These numbers are past the point of joking.",
    },
    next: "converge",
  },
  converge: {
    chapter: "two",
    bg: "club",
    speaker: "a",
    present: ["a", "b"],
    text: {
      ja: "午前五時三十二分。校正誤差を含めると、堤防の警戒線を越える。あと四十分しかない。",
      en: "5:32 a.m. Correcting for the calibration error, the tide crosses the seawall warning line. We have forty minutes.",
    },
    next: "bDoubt",
  },
  bDoubt: {
    chapter: "two",
    bg: "club",
    speaker: "b",
    present: ["a", "b"],
    text: {
      ja: "でも、このままじゃ『古いラジオがそう言った』だけ。町に警報を出させるには、今の風と気圧が要る。",
      en: "But right now our evidence is just 'an old radio said so.' To trigger a warning, we need current wind and pressure readings.",
    },
    next: "rooftopPlan",
  },
  rooftopPlan: {
    chapter: "two",
    bg: "club",
    speaker: "a",
    present: ["a", "b"],
    text: {
      ja: "屋上の観測装置なら取れる。ただし、雷で自動送信が壊れてる。誰かが手で記録しないと。",
      en: "The rooftop instruments can provide them. The storm broke the transmitter, so someone has to record the readings by hand.",
    },
    next: "secondChoice",
  },
  secondChoice: {
    chapter: "two",
    bg: "club",
    speaker: "you",
    present: ["a", "b"],
    text: {
      ja: "窓の外で雨が弱まった。夜明けまでにできることを、選ばなければならない。",
      en: "The rain softens beyond the windows. We have to choose what can still be done before dawn.",
    },
    choices: [
      {
        text: {
          ja: "三人で屋上へ行き、証拠を完成させる",
          en: "Go to the rooftop together and complete the evidence",
        },
        next: "roofTogether",
        set: { method: "measure" },
      },
      {
        text: {
          ja: "今ある情報で、すぐ港へ連絡する",
          en: "Contact the harbor now with the evidence we have",
        },
        next: "callNow",
        set: { method: "call" },
      },
    ],
  },
  callNow: {
    chapter: "two",
    bg: "club",
    speaker: "b",
    present: ["a", "b"],
    text: {
      ja: "私が話す。疑われても、電話を切られても、次の番号にかける。そういうのは得意だから。",
      en: "I'll talk. If they doubt us or hang up, I'll call the next number. Persistence is one thing I'm good at.",
    },
    next: "callA",
  },
  callA: {
    chapter: "two",
    bg: "club",
    speaker: "a",
    present: ["a", "b"],
    text: {
      ja: "私は計算を読み上げる。あなたは屋上の現在値を一つだけ取って。完全じゃなくても、判断できる形にはなる。",
      en: "I'll read out the calculations. Get us one current rooftop measurement. It won't be complete, but it may be enough to act on.",
    },
    next: "dawnDecision",
  },
  roofTogether: {
    chapter: "two",
    bg: "rooftop",
    speaker: "narrator",
    present: [],
    text: {
      ja: "濡れた階段を駆け上がる。雲の切れ間から、夜明け前の光が海に細い線を引いていた。",
      en: "We race up the wet stairs. Through a break in the clouds, predawn light draws a thin line across the sea.",
    },
    next: "roofReading",
  },
  roofReading: {
    chapter: "three",
    bg: "rooftop",
    speaker: "a",
    present: ["a", "b"],
    text: {
      ja: "気圧、風向、潮位補正……一致した。偶然が入り込む余地は、もうほとんどない。",
      en: "Pressure, wind direction, corrected tide level... They agree. There's almost no room left for coincidence.",
    },
    next: "bQuestion",
  },
  bQuestion: {
    chapter: "three",
    bg: "rooftop",
    speaker: "b",
    present: ["a", "b"],
    text: {
      ja: "証明はできた。で、誰に渡す？　港だけなら早い。公開すれば、天文台の記録も全部残せるかもしれない。",
      en: "We have the proof. Who gets it? The harbor is fastest. If we publish it, the observatory archive might survive too.",
    },
    next: "dawnDecision",
  },
  dawnDecision: {
    chapter: "three",
    bg: "rooftop",
    speaker: "you",
    present: ["a", "b"],
    text: {
      ja: "東の空が白み始める。結論は一つでも、届け方は一つではなかった。",
      en: "The eastern sky begins to pale. There may be one conclusion, but there is more than one way to deliver it.",
    },
    choices: [
      {
        text: {
          ja: "記録と警告を、誰でも見られる形で公開する",
          en: "Publish the archive and warning for everyone",
        },
        next: "openSkyEnd",
        set: { final: "public" },
      },
      {
        text: {
          ja: "港の管理室へ、必要な結論だけを送る",
          en: "Send only the necessary conclusion to the harbor office",
        },
        next: "quietProofEnd",
        set: { final: "private" },
      },
      {
        text: {
          ja: "もう少しだけ確かめてから判断する",
          en: "Wait for one more confirmation before deciding",
        },
        next: "lastSignalEnd",
        set: { final: "wait" },
      },
    ],
  },
  openSkyEnd: {
    chapter: "three",
    bg: "rooftop",
    speaker: "a",
    present: ["a", "b"],
    text: {
      ja: "証明は、閉じたノートの中で完成するものじゃない。誰かが確かめ、続きを書ける場所に置こう。",
      en: "A proof isn't complete inside a closed notebook. Let's put it somewhere others can test it and write what comes next.",
    },
    ending: "openSky",
  },
  quietProofEnd: {
    chapter: "three",
    bg: "rooftop",
    speaker: "b",
    present: ["a", "b"],
    text: {
      ja: "了解。今は町を起こさない。それでも、この朝を覚えてる人が三人いれば十分だよ。",
      en: "Understood. We won't wake the whole town. Three people remembering this morning will be enough.",
    },
    ending: "quietProof",
  },
  lastSignalEnd: {
    chapter: "three",
    bg: "rooftop",
    speaker: "narrator",
    present: [],
    text: {
      ja: "受信機は九十秒後、最後の信号を返した。その間にも、海は計算どおり静かに満ちていた。",
      en: "Ninety seconds later, the receiver returns its final signal. All the while, the sea keeps rising exactly as calculated.",
    },
    ending: "lastSignal",
  },
};

const elements = {
  titleScreen: document.querySelector("#title-screen"),
  gameScreen: document.querySelector("#game-screen"),
  endingScreen: document.querySelector("#ending-screen"),
  startButton: document.querySelector("#start-button"),
  continueButton: document.querySelector("#continue-button"),
  titleButton: document.querySelector("#title-button"),
  endingRestartButton: document.querySelector("#ending-restart-button"),
  backgroundA: document.querySelector("#background-a"),
  backgroundB: document.querySelector("#background-b"),
  chapterLabel: document.querySelector("#chapter-label"),
  dialogueBox: document.querySelector("#dialogue-box"),
  dialogueIndex: document.querySelector("#dialogue-index"),
  speakerName: document.querySelector("#speaker-name"),
  dialogueText: document.querySelector("#dialogue-text"),
  advanceIndicator: document.querySelector("#advance-indicator"),
  choicePanel: document.querySelector("#choice-panel"),
  choiceList: document.querySelector("#choice-list"),
  historyButton: document.querySelector("#history-button"),
  backButton: document.querySelector("#back-button"),
  restartButton: document.querySelector("#restart-button"),
  autoButton: document.querySelector("#auto-button"),
  fullscreenButton: document.querySelector("#fullscreen-button"),
  historyDialog: document.querySelector("#history-dialog"),
  historyList: document.querySelector("#history-list"),
  closeHistoryButton: document.querySelector("#close-history-button"),
  portraitA: document.querySelector("#portrait-a"),
  portraitB: document.querySelector("#portrait-b"),
  toast: document.querySelector("#toast"),
  endingNumber: document.querySelector("#ending-number"),
  endingTitle: document.querySelector("#ending-title"),
  endingCopy: document.querySelector("#ending-copy"),
};

const state = {
  lang: "ja",
  nodeId: "start",
  flags: {},
  history: [],
  checkpoint: null,
  lineNumber: 0,
  typingTimer: null,
  typingDone: true,
  autoMode: false,
  autoTimer: null,
  activeBackground: "a",
  currentBackground: null,
  endingId: null,
};

function localized(value) {
  if (typeof value === "string") return value;
  return value?.[state.lang] ?? "";
}

function getUi(key) {
  return uiText[state.lang][key] ?? key;
}

function applyLanguage(lang, { render = true } = {}) {
  state.lang = lang === "en" ? "en" : "ja";
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-ui]").forEach((element) => {
    const key = element.dataset.ui;
    if (uiText[state.lang][key]) element.textContent = uiText[state.lang][key];
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });
  updateAutoButton();
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ lang: state.lang }));

  if (render && !elements.gameScreen.hidden) {
    renderNode({ addHistory: false, animateText: false });
  }
  if (render && !elements.endingScreen.hidden && state.endingId) {
    renderEnding(state.endingId);
  }
}

function setScreen(screen) {
  elements.titleScreen.hidden = screen !== "title";
  elements.gameScreen.hidden = screen !== "game";
  elements.endingScreen.hidden = screen !== "ending";
}

function resetState() {
  stopAuto();
  clearTimeout(state.typingTimer);
  state.nodeId = "start";
  state.flags = {};
  state.history = [];
  state.checkpoint = null;
  state.lineNumber = 0;
  state.typingDone = true;
  state.endingId = null;
  elements.choicePanel.hidden = true;
  localStorage.removeItem(STORAGE_KEY);
}

function startStory({ resume = false } = {}) {
  if (!resume) resetState();
  setScreen("game");
  renderNode({ addHistory: !resume, animateText: true });
}

function saveGame() {
  const payload = {
    nodeId: state.nodeId,
    flags: state.flags,
    history: state.history,
    checkpoint: state.checkpoint,
    lineNumber: state.lineNumber,
    lang: state.lang,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  elements.continueButton.hidden = false;
}

function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !story[saved.nodeId]) return false;
    state.nodeId = saved.nodeId;
    state.flags = saved.flags ?? {};
    state.history = Array.isArray(saved.history) ? saved.history : [];
    state.checkpoint = saved.checkpoint ?? null;
    state.lineNumber = Number(saved.lineNumber) || state.history.length;
    if (saved.lang) applyLanguage(saved.lang, { render: false });
    startStory({ resume: true });
    return true;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return false;
  }
}

function setBackground(backgroundKey) {
  if (state.currentBackground === backgroundKey) return;
  const next =
    state.activeBackground === "a" ? elements.backgroundB : elements.backgroundA;
  const current =
    state.activeBackground === "a" ? elements.backgroundA : elements.backgroundB;
  next.style.backgroundImage = `url("${IMAGE_PATHS[backgroundKey]}")`;
  next.classList.add("is-visible");
  current.classList.remove("is-visible");
  state.activeBackground = state.activeBackground === "a" ? "b" : "a";
  state.currentBackground = backgroundKey;
}

function updatePortraits(node) {
  const present = new Set(node.present ?? []);
  const speaker = node.speaker;
  [
    ["a", elements.portraitA],
    ["b", elements.portraitB],
  ].forEach(([id, portrait]) => {
    portrait.classList.toggle("is-present", present.has(id));
    portrait.classList.toggle("is-speaking", present.has(id) && speaker === id);
  });
}

function typeText(text, onComplete) {
  clearTimeout(state.typingTimer);
  state.typingDone = false;
  elements.dialogueText.textContent = "";
  elements.advanceIndicator.classList.remove("is-ready");

  const chars = Array.from(text);
  let index = 0;
  const tick = () => {
    const step = chars[index] === " " ? 3 : 1;
    index = Math.min(index + step, chars.length);
    elements.dialogueText.textContent = chars.slice(0, index).join("");
    if (index < chars.length) {
      state.typingTimer = setTimeout(tick, state.lang === "ja" ? 31 : 19);
      return;
    }
    state.typingDone = true;
    elements.advanceIndicator.classList.add("is-ready");
    onComplete?.();
  };
  tick();
}

function finishTyping() {
  const node = story[state.nodeId];
  clearTimeout(state.typingTimer);
  elements.dialogueText.textContent = localized(node.text);
  state.typingDone = true;
  elements.advanceIndicator.classList.add("is-ready");
  if (node.choices) {
    showChoices(node);
  } else if (state.autoMode) {
    scheduleAutoAdvance();
  }
}

function addHistory(node) {
  const latest = state.history[state.history.length - 1];
  if (latest?.nodeId === state.nodeId) return;
  state.history.push({
    nodeId: state.nodeId,
    speaker: node.speaker,
    text: node.text,
  });
  state.lineNumber += 1;
}

function renderNode({ addHistory: shouldAddHistory = true, animateText = true } = {}) {
  const node = story[state.nodeId];
  if (!node) return;

  clearTimeout(state.autoTimer);
  elements.choicePanel.hidden = true;
  setBackground(node.bg);
  updatePortraits(node);
  elements.chapterLabel.textContent = localized(chapters[node.chapter]);
  elements.speakerName.textContent = localized(speakerNames[node.speaker]);
  elements.dialogueIndex.textContent = String(Math.max(state.lineNumber + 1, 1)).padStart(
    3,
    "0",
  );

  if (shouldAddHistory) addHistory(node);
  elements.dialogueIndex.textContent = String(state.lineNumber).padStart(3, "0");
  elements.backButton.disabled = !state.checkpoint;

  const complete = () => {
    if (node.choices) showChoices(node);
    if (state.autoMode && !node.choices) scheduleAutoAdvance();
  };

  if (animateText) {
    typeText(localized(node.text), complete);
  } else {
    clearTimeout(state.typingTimer);
    elements.dialogueText.textContent = localized(node.text);
    state.typingDone = true;
    elements.advanceIndicator.classList.add("is-ready");
    if (node.choices) {
      showChoices(node);
    } else if (state.autoMode) {
      scheduleAutoAdvance();
    }
  }

  saveGame();
}

function showChoices(node) {
  stopAuto();
  state.checkpoint = {
    nodeId: state.nodeId,
    flags: { ...state.flags },
    historyLength: state.history.length,
    lineNumber: state.lineNumber,
  };
  elements.choiceList.replaceChildren();
  node.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.innerHTML = `
      <span class="choice-number">${String(index + 1).padStart(2, "0")}</span>
      <span>${escapeHtml(localized(choice.text))}</span>
      <span class="choice-arrow" aria-hidden="true">↗</span>
    `;
    button.addEventListener("click", () => choose(choice));
    elements.choiceList.append(button);
  });
  elements.choicePanel.hidden = false;
  elements.backButton.disabled = false;
  saveGame();
}

function choose(choice) {
  elements.choicePanel.hidden = true;
  state.flags = { ...state.flags, ...(choice.set ?? {}) };
  state.nodeId = choice.next;
  renderNode();
}

function advance() {
  if (elements.gameScreen.hidden || !elements.choicePanel.hidden) return;
  if (!state.typingDone) {
    finishTyping();
    return;
  }

  const node = story[state.nodeId];
  if (node.ending) {
    showEnding(node.ending);
    return;
  }
  if (!node.next) return;
  state.nodeId = node.next;
  renderNode();
}

function scheduleAutoAdvance() {
  clearTimeout(state.autoTimer);
  const textLength = localized(story[state.nodeId].text).length;
  const delay = Math.min(4400, Math.max(1700, textLength * 42));
  state.autoTimer = setTimeout(advance, delay);
}

function startAuto() {
  if (!elements.choicePanel.hidden) return;
  state.autoMode = true;
  updateAutoButton();
  if (!state.typingDone) {
    finishTyping();
  }
  scheduleAutoAdvance();
}

function stopAuto() {
  state.autoMode = false;
  clearTimeout(state.autoTimer);
  updateAutoButton();
}

function updateAutoButton() {
  elements.autoButton.textContent = state.autoMode ? getUi("autoStop") : getUi("auto");
  elements.autoButton.classList.toggle("is-active", state.autoMode);
}

function rewindToChoice() {
  if (!state.checkpoint) {
    showToast(getUi("noCheckpoint"));
    return;
  }
  stopAuto();
  state.nodeId = state.checkpoint.nodeId;
  state.flags = { ...state.checkpoint.flags };
  state.history = state.history.slice(0, state.checkpoint.historyLength);
  state.lineNumber = state.checkpoint.lineNumber;
  renderNode({ addHistory: false, animateText: false });
  showToast(getUi("restored"));
}

function openHistory() {
  stopAuto();
  elements.historyList.replaceChildren();
  state.history.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "history-item";
    const content = document.createElement("div");
    const speaker = document.createElement("p");
    const text = document.createElement("p");
    speaker.className = "history-speaker";
    text.className = "history-text";
    speaker.textContent = localized(speakerNames[entry.speaker]);
    text.textContent = localized(entry.text);
    content.append(speaker, text);
    item.append(content);
    elements.historyList.append(item);
  });
  elements.historyDialog.showModal();
  elements.historyList.scrollTop = elements.historyList.scrollHeight;
}

function showEnding(endingId) {
  stopAuto();
  state.endingId = endingId;
  localStorage.removeItem(STORAGE_KEY);
  elements.continueButton.hidden = true;
  renderEnding(endingId);
  setScreen("ending");
}

function renderEnding(endingId) {
  const ending = endings[endingId];
  elements.endingNumber.textContent = ending.number;
  elements.endingTitle.textContent = localized(ending.title);
  elements.endingCopy.textContent = localized(ending.copy);
}

function restartStory({ confirmFirst = true } = {}) {
  if (confirmFirst && !window.confirm(getUi("restartConfirm"))) return;
  resetState();
  startStory();
}

function returnToTitle() {
  stopAuto();
  setScreen("title");
}

function showToast(message) {
  clearTimeout(showToast.timer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  showToast.timer = setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 1800);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

function bindEvents() {
  document.querySelectorAll(".lang-button").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang));
  });
  elements.startButton.addEventListener("click", () => startStory());
  elements.continueButton.addEventListener("click", () => {
    if (!loadGame()) startStory();
  });
  elements.dialogueBox.addEventListener("click", advance);
  elements.historyButton.addEventListener("click", openHistory);
  elements.backButton.addEventListener("click", rewindToChoice);
  elements.restartButton.addEventListener("click", () => restartStory());
  elements.autoButton.addEventListener("click", () => {
    if (state.autoMode) stopAuto();
    else startAuto();
  });
  elements.fullscreenButton.addEventListener("click", toggleFullscreen);
  elements.closeHistoryButton.addEventListener("click", () =>
    elements.historyDialog.close(),
  );
  elements.historyDialog.addEventListener("click", (event) => {
    if (event.target === elements.historyDialog) elements.historyDialog.close();
  });
  elements.endingRestartButton.addEventListener("click", () =>
    restartStory({ confirmFirst: false }),
  );
  elements.titleButton.addEventListener("click", returnToTitle);
  window.addEventListener("keydown", (event) => {
    if (elements.historyDialog.open) return;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      advance();
    }
    if (event.key.toLowerCase() === "a") {
      state.autoMode ? stopAuto() : startAuto();
    }
    if (event.key.toLowerCase() === "h") openHistory();
    if (event.key === "Escape" && !elements.gameScreen.hidden) returnToTitle();
  });
}

function initialize() {
  Object.values(IMAGE_PATHS).forEach((src) => {
    const image = new Image();
    image.src = src;
  });

  let initialLang = "ja";
  try {
    const settings = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    if (settings?.lang) initialLang = settings.lang;
  } catch {
    localStorage.removeItem(SETTINGS_KEY);
  }

  applyLanguage(initialLang, { render: false });
  elements.continueButton.hidden = !localStorage.getItem(STORAGE_KEY);
  elements.backgroundA.style.backgroundImage = `url("${IMAGE_PATHS.observatory}")`;
  bindEvents();
}

initialize();
