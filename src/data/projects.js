// Projects on the Work page. `repo` and `live` are optional; leave them out to hide the link.
// `status` is an optional short label shown when a project has no public link.

const gh = "https://github.com/Arnav-Code-hub/";

export const projects = [
  {
    name: "briefready",
    blurb: "turns a vague project request into an editable brief: confirmed requirements, unclear wording and missing decisions, each quoting the requester, plus a deliverables checklist and client questions. top contributor (55 of 78 commits).",
    stack: ["python", "fastapi", "typescript", "react"],
    repo: "https://github.com/RealSpidey69/BriefReady",
    live: "https://briefready-rosy-five.vercel.app",
  },
  {
    name: "quizorbit",
    blurb: "an anime and sports quiz. 203 questions, a daily challenge, a 20-second timer, english and hindi.",
    stack: ["flutter", "dart", "firebase"],
    repo: gh + "GDG-APP-DEV-PREREQUISITES",
    live: "https://quizorbit-gdg-26.web.app",
  },
  {
    name: "ocular burnout detector",
    blurb: "eyewear that tracks your blink rate with an infrared sensor and warns you about eye strain through a web app. co-inventor on the published patent application.",
    stack: ["infrared sensor", "bluetooth low energy", "pwa"],
    status: "patent application published", // shown where the links would be
  },
  {
    name: "vr hand-tracking glove",
    blurb: "a glove with five flex sensors and an mpu6050 that moves a rigged 3d hand in unity in real time, streamed over serial from an arduino nano. ar/vr sig work.",
    stack: ["unity", "c#", "arduino"],
    repo: gh + "RA_ONE-2026-10-18_15-45-59",
  },
  {
    name: "council-ai",
    blurb: "five reviewers critique a student project and hand back a pdf report. it does not run your code.",
    stack: ["python", "sqlite", "docker"],
    repo: gh + "COUNCIL-AI",
  },
  {
    name: "doc_rag_llm",
    blurb: "a chatbot that answers from your pdfs, cites the page, and says so when it does not know. a prototype.",
    stack: ["fastapi", "qdrant", "streamlit"],
    repo: gh + "DOC_RAG_LLM",
  },
  {
    name: "jeevan",
    blurb: "a smart india hackathon portal that turns citizen issue reports into student projects. early days.",
    stack: ["nestjs", "postgresql", "expo"],
    repo: gh + "Jannmang_2.0",
  },
  {
    name: "aura 2.0",
    blurb: "an outfit recommender with a 3d preview and a wardrobe. it has opinions.",
    stack: ["next.js", "three.js"],
    repo: gh + "AURA_2.0",
  },
  {
    name: "safety vault",
    blurb: "an encrypted vault for android, sealed with the android keystore.",
    stack: ["kotlin", "jetpack compose", "keystore"],
  },
  {
    name: "dsa in c",
    blurb: "linked lists, stacks, queues and leetcode, one problem at a time.",
    stack: ["c"],
    repo: gh + "DS_PRACTICE",
  },
];
