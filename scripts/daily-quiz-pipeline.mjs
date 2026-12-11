import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const ngoDir = path.join(docsDir, "ngo");
const ngoQuizHubDir = path.join(ngoDir, "quizzes");
const queueDir = path.join(root, "release-queue");
const logoSource = path.join(docsDir, "quiz-01-role-field-scenarios", "PF_Logo.jpg");
const queueReadme = path.join(queueDir, "README.md");
const manifestPath = path.join(queueDir, "manifest.json");
const latestWhatsAppMessagePath = path.join(queueDir, "latest-whatsapp-message.txt");

const legacyQuizzes = [
  {
    href: "./beginner/",
    badge: "Beginner",
    count: "10 questions",
    title: "DPDP Beginner Quiz",
    description: "Scenario-based introduction for participants who are getting started with the Digital Personal Data Protection Act 2023 and key Piramal Foundation use cases.",
    audience: "General participants and new learners",
    focus: "Basics, consent, rights, breaches, and children's data",
    cta: "Open beginner quiz"
  },
  {
    href: "./mid-level/",
    badge: "Mid-level",
    count: "10 questions",
    title: "DPDP Mid-Level Quiz",
    description: "Practical scenario set for DPDP Working Group and Implementation Group members covering processors, consent design, rights handling, security safeguards, and readiness planning.",
    audience: "DPDP Working Group and Implementation Group members",
    focus: "Operational readiness and implementation judgment",
    cta: "Open mid-level quiz"
  },
  {
    href: "./mid-level-fresh/",
    badge: "Mid-level Fresh",
    count: "5 questions",
    title: "DPDP Mid-Level Fresh Quiz",
    description: "A fresh scenario set focused on vendor classification, standalone consent notices, rights contact routes, access control gaps, and early readiness actions.",
    audience: "DPDP Working Group and Implementation Group members",
    focus: "Refresher practice and readiness reinforcement",
    cta: "Open fresh quiz"
  },
  {
    href: "./mid-level-a/",
    badge: "Mid-level Quiz A",
    count: "5 questions",
    title: "DPDP Mid-Level Quiz A",
    description: "This set covers grievance timelines, photography consent, aggregate reporting, the Consent Manager milestone, and retention-linked automated erasure.",
    audience: "DPDP Working Group and Implementation Group members",
    focus: "Governance, reporting, timelines, and lifecycle controls",
    cta: "Open Quiz A"
  }
];

const ngoLegacyQuizzes = [
  {
    href: "./beginner/",
    badge: "Beginner",
    count: "10 questions",
    title: "DPDP Beginner Quiz",
    description: "Scenario-based introduction for participants who are getting started with the Digital Personal Data Protection Act 2023 and key NGO use cases in India.",
    audience: "General participants and new learners",
    focus: "Basics, consent, rights, breaches, and children's data",
    cta: "Open beginner quiz"
  },
  {
    href: "./mid-level/",
    badge: "Mid-level",
    count: "10 questions",
    title: "DPDP Mid-Level Quiz",
    description: "Practical scenario set for privacy, programme, and implementation team members covering processors, consent design, rights handling, security safeguards, and readiness planning.",
    audience: "privacy, programme, and implementation team members",
    focus: "Operational readiness and implementation judgment",
    cta: "Open mid-level quiz"
  },
  {
    href: "./mid-level-fresh/",
    badge: "Mid-level Fresh",
    count: "5 questions",
    title: "DPDP Mid-Level Fresh Quiz",
    description: "A fresh scenario set focused on vendor classification, standalone consent notices, rights contact routes, access control gaps, and early readiness actions.",
    audience: "privacy, programme, and implementation team members",
    focus: "Refresher practice and readiness reinforcement",
    cta: "Open fresh quiz"
  },
  {
    href: "./mid-level-a/",
    badge: "Mid-level Quiz A",
    count: "5 questions",
    title: "DPDP Mid-Level Quiz A",
    description: "This set covers grievance timelines, photography consent, aggregate reporting, the Consent Manager milestone, and retention-linked automated erasure.",
    audience: "privacy, programme, and implementation team members",
    focus: "Governance, reporting, timelines, and lifecycle controls",
    cta: "Open Quiz A"
  }
];

const quizCatalog = [
  {
    number: 1,
    slug: "role-field-scenarios",
    shortTitle: "Role Field Scenarios",
    pageTitle: "DPDP Quiz 01 - Role Field Scenarios",
    eyebrow: "DPDP Quiz 01 | Role Field Scenarios",
    heroTitle: "Field Scenarios: Roles, Children, Breaches, and Data Sharing",
    heroIntro: "5 fresh DPDP questions built from the Piramal Foundation DPDP learning pack. This set focuses on role-based judgment in Bihar and Jharkhand field settings, with no repeated question wording from the earlier published quizzes.",
    cardDescription: "Fresh field scenarios across Karuna Fellow, Program Officer, Developer, and BI analyst decisions, with Bihar and Jharkhand examples and no repeated wording from the earlier published quiz sets.",
    audience: "Daily refresher for DPDP learners and implementation teams",
    focus: "Children's data, breaches, consent design, access control, and sharing judgment",
    resultSummary: "This daily set reinforces decisions around children's data, breach response, access control, consent wording, and external sharing.",
    topics: [
      { label: "Role", text: "Karuna Fellow, Program Officer, Developer, and BI analyst decisions" },
      { label: "Field Setting", text: "Bihar and Jharkhand programme scenarios grounded in the training notes" },
      { label: "Focus", text: "Children's data, breach response, consent design, access control, and external sharing" }
    ],
    questions: [
      {
        module: "Children's data",
        topic: "Health camp care versus reporting",
        text: "At a nutrition camp in Bihar, a Karuna Fellow records a child's weight and MUAC for care. The team also wants to use the child's photo later in a donor deck. Which option best matches the DPDP guidance in the learning pack?",
        options: [
          "Both the health record and the donor-use photo can be taken without any further consent",
          "The care-related health recording can rely on the healthcare context, but the donor-use photo needs parental or guardian consent",
          "The photo is allowed without consent if the child's name is not written below it",
          "Neither the care record nor the photo can be collected in a health camp"
        ],
        correct: 1,
        explanation: "The references allow children's health data to be processed for health services in the relevant care context, but photography for reporting or donor use is a separate purpose and needs parental or guardian consent."
      },
      {
        module: "Breach SOP",
        topic: "Lost device response",
        text: "A field implementor in Jharkhand loses a phone carrying unsynced ODK forms with beneficiary details. According to the breach response SOP, what should happen first?",
        options: [
          "Wait until the device is definitely unrecoverable before telling anyone",
          "Delete related entries from the central system to avoid questions",
          "Report the loss to the supervisor and IT immediately so containment steps like remote wipe can begin",
          "Notify the donor first because external reporting has highest priority"
        ],
        correct: 2,
        explanation: "The breach-response SOP is clear that a lost or stolen device with personal data is treated as a breach scenario. The first move is immediate escalation so containment and documentation can start without delay."
      },
      {
        module: "Role guidance",
        topic: "Inactive accounts",
        text: "A developer reviewing a DHIS2 deployment notices old user accounts that have not logged in for over a year but still remain active. Which DPDP-oriented response is most appropriate?",
        options: [
          "Keep them active because unused accounts cannot create risk",
          "Review and deactivate or restrict inactive accounts as part of access-control hygiene",
          "Export the full user list to a public tracker so teams can comment on it",
          "Ignore the issue until the full compliance deadline arrives"
        ],
        correct: 1,
        explanation: "The role guidance and platform audit checklist treat stale access as a security concern. Access should be limited to authorised people who need it, and inactive accounts should be reviewed rather than left open."
      },
      {
        module: "Consent",
        topic: "Specific consent",
        text: "A Program Officer wants a single line in a form saying, \"I agree to all future Piramal Foundation uses of my data.\" Based on the consent guidance, how should this be treated?",
        options: [
          "It is valid because one signature covers all future uses",
          "It is valid if the beneficiary is already receiving programme benefits",
          "It is not valid because consent must be specific and understandable as a standalone notice",
          "It becomes valid if the form is translated into a local language"
        ],
        correct: 2,
        explanation: "The consent references reject blanket future-use language. Consent must be specific to defined purposes, presented clearly, and not hidden inside a broader form or agreement."
      },
      {
        module: "Cross-border sharing",
        topic: "Pseudonymisation",
        text: "A BI analyst plans to share a row-level dataset with an international partner after replacing names with ID numbers, but the IDs can still be linked back internally. What is the best interpretation from the reference notes?",
        options: [
          "This is still personal data because the individuals remain re-identifiable, so aggregation or stronger safeguards should be preferred before sharing",
          "It stops being personal data as soon as names are removed",
          "Cross-border sharing is always banned under DPDP",
          "Sharing is automatically allowed because the recipient is doing analysis"
        ],
        correct: 0,
        explanation: "The BI guidance distinguishes pseudonymisation from anonymisation. If the data can still be linked back to people, it remains personal data and should be handled with purpose, sharing, and agreement controls in mind."
      }
    ]
  },
  {
    number: 2,
    slug: "consent-notices",
    shortTitle: "Consent Notices",
    pageTitle: "DPDP Quiz 02 - Consent Notices",
    eyebrow: "DPDP Quiz 02 | Consent Notices",
    heroTitle: "Consent Notices: Itemised, Standalone, and Verifiable",
    heroIntro: "This daily quiz focuses on the structure of valid consent notices for enrolment, verbal consent, withdrawal, and deemed-consent boundaries in field programmes.",
    cardDescription: "A five-question refresher on what a DPDP-compliant notice must say, how verbal consent is documented, and what still applies when a programme relies on deemed consent.",
    audience: "Implementors, Fellows, and programme teams collecting data in the field",
    focus: "Standalone notices, itemised fields, withdrawal, verbal consent, and deemed-consent limits",
    resultSummary: "This set reinforces the mechanics of valid notice, documentation, and consent withdrawal in day-to-day enrolment workflows.",
    topics: [
      { label: "Obligation Area", text: "Rule 3 notice design and Section 6 consent practice" },
      { label: "Field Setting", text: "Beneficiary enrolment, low-literacy verbal consent, and programme forms" },
      { label: "Focus", text: "Itemised data fields, withdrawal, burden of proof, and consent scope" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Standalone notice",
        text: "A programme team wants to tuck the consent paragraph into page 7 of a long MOU that beneficiaries sign at enrolment. Which response fits the DPDP notice guidance?",
        options: [
          "This is fine as long as the form is signed",
          "This is fine if the MOU is translated into Hindi",
          "The notice should be understandable independently, not buried inside a longer document",
          "It is allowed only for government welfare programmes"
        ],
        correct: 2,
        explanation: "Rule 3 guidance requires the notice to stand on its own so the person can understand the data collection independently of other terms."
      },
      {
        module: "Consent templates",
        topic: "Itemised data collection",
        text: "Which notice wording is closer to the required itemised approach for enrolment?",
        options: [
          "\"We may collect anything useful for programme administration\"",
          "\"We are collecting your name, mobile number, village, and pregnancy status for ANC follow-up\"",
          "\"Your data may be used in any future Piramal Foundation activity\"",
          "\"Details will be explained later if needed\""
        ],
        correct: 1,
        explanation: "The template and Rule 3 guidance call for itemised data fields and a specific purpose, not broad catch-all language."
      },
      {
        module: "Consent",
        topic: "Withdrawing consent",
        text: "A beneficiary asks how to withdraw consent after enrolment. What should the notice already have provided?",
        options: [
          "A reminder that consent cannot be withdrawn once a form is signed",
          "A contact or mechanism for withdrawal that is as easy as giving consent",
          "Only the district office postal address, because field contacts are optional",
          "A statement that withdrawal is available only after one year"
        ],
        correct: 1,
        explanation: "The references say the notice must explain how to withdraw consent, and withdrawal should be as easy as giving consent."
      },
      {
        module: "Verbal consent",
        topic: "Low-literacy settings",
        text: "A Karuna Fellow is collecting data from a beneficiary who cannot read or sign. Which documentation approach matches the reference templates?",
        options: [
          "Record the verbal agreement with date, location, language used, and a witness",
          "Skip documentation because verbal consent is informal",
          "Take a thumb impression without explaining the fields",
          "Ask a neighbour to answer on the beneficiary's behalf"
        ],
        correct: 0,
        explanation: "The verbal-consent template requires the notice to be read out in plain language and the response to be documented with a witness."
      },
      {
        module: "Legitimate uses",
        topic: "Deemed consent limits",
        text: "If a government programme relies on a Section 7 legitimate-use basis instead of a fresh consent form, which statement remains true?",
        options: [
          "Security safeguards and rights handling still matter",
          "The team no longer needs to protect the data carefully",
          "The programme can now use the data for any unrelated purpose",
          "Breach-reporting rules stop applying"
        ],
        correct: 0,
        explanation: "The act-and-rules summary is explicit that deemed consent does not remove obligations around minimisation, security, breach response, or rights requests."
      }
    ]
  },
  {
    number: 3,
    slug: "breach-readiness",
    shortTitle: "Breach Readiness",
    pageTitle: "DPDP Quiz 03 - Breach Readiness",
    eyebrow: "DPDP Quiz 03 | Breach Readiness",
    heroTitle: "Breach Readiness: The First 72 Hours",
    heroIntro: "This set tests immediate judgment when a device is lost, a file goes to the wrong recipient, or a system account is compromised.",
    cardDescription: "Five practical questions on what counts as a breach, when the reporting clock starts, and what must be preserved and notified during the first 72 hours.",
    audience: "IT teams, programme leads, and field staff who may discover incidents first",
    focus: "Breach identification, containment, logs, DPBI notifications, and Data Principal alerts",
    resultSummary: "This quiz strengthens first-response judgment so teams escalate early, preserve evidence, and notify within the required windows.",
    topics: [
      { label: "Project Stage", text: "Incident containment, assessment, and early reporting" },
      { label: "Operational Setting", text: "Lost devices, wrong-channel sharing, and system compromise" },
      { label: "Focus", text: "72-hour clock, evidence preservation, and required notification content" }
    ],
    questions: [
      {
        module: "Breach SOP",
        topic: "What counts as a breach",
        text: "A spreadsheet containing beneficiary names and phone numbers is emailed to the wrong external address. No one knows yet whether the recipient opened it. How should this be classified?",
        options: [
          "Not a breach unless the recipient confirms they opened it",
          "A breach only if more than 100 people were affected",
          "A personal data breach that should be reported and documented",
          "A routine mistake that can be ignored if the sender apologises"
        ],
        correct: 2,
        explanation: "The breach SOP lists wrongful disclosure to an unintended recipient as a breach scenario and says actual harm does not need to be proven first."
      },
      {
        module: "Breach SOP",
        topic: "Clock start",
        text: "When does the 72-hour reporting clock begin under the Piramal Foundation breach SOP?",
        options: [
          "When the legal team finishes investigating",
          "When any person in Piramal Foundation becomes aware of the breach",
          "When the DPBI asks for a report",
          "When the IT team confirms that data left the system"
        ],
        correct: 1,
        explanation: "The SOP says the countdown runs from when any person in the organisation becomes aware, not from when the investigation ends."
      },
      {
        module: "Breach SOP",
        topic: "Technical compromise",
        text: "A developer sees signs of unauthorised access in a programme database. What is the most defensible immediate action sequence from the SOP?",
        options: [
          "Fix the database first and collect logs later if needed",
          "Preserve logs, isolate the affected system, and revoke compromised credentials",
          "Wait for the next business day before involving IT governance",
          "Delete suspicious accounts and avoid screenshots to reduce confusion"
        ],
        correct: 1,
        explanation: "For technical breaches, the SOP prioritises preserving logs before they change, isolating the system, and revoking compromised access."
      },
      {
        module: "Breach SOP",
        topic: "Data Principal notice",
        text: "Which item belongs in the notification to affected Data Principals?",
        options: [
          "Only an apology and no detail, to avoid causing concern",
          "Description of the breach, likely consequences, mitigation steps, and a contact point",
          "The names of internal staff under suspicion",
          "A promise that the incident will never happen again"
        ],
        correct: 1,
        explanation: "Rule 7 notice content includes what happened, likely consequences, mitigation, self-protection guidance, and how to contact Piramal Foundation."
      },
      {
        module: "Breach SOP",
        topic: "Initial DPBI report",
        text: "What should the first DPBI notification include?",
        options: [
          "Only the final root-cause analysis",
          "Nature of breach, approximate extent, timing, location, and likely impact",
          "A list of all future policy changes the organisation might consider",
          "Nothing until every affected beneficiary has replied"
        ],
        correct: 1,
        explanation: "The initial DPBI report is meant to go out without delay with the broad facts available at that stage, not only after a complete investigation."
      }
    ]
  },
  {
    number: 4,
    slug: "childrens-data",
    shortTitle: "Children's Data",
    pageTitle: "DPDP Quiz 04 - Children's Data",
    eyebrow: "DPDP Quiz 04 | Children's Data",
    heroTitle: "Children's Data: Care, Consent, and Prohibited Uses",
    heroIntro: "This quiz concentrates on the under-18 threshold, parental consent, care-related exemptions, and the handling limits that apply to children's data.",
    cardDescription: "A five-question set on child-specific DPDP rules, including healthcare exemptions, photography consent, and prohibited profiling or behavioural tracking.",
    audience: "Karuna Fellows, school-linked teams, and anyone working with minors' data",
    focus: "Under-18 status, parental consent, healthcare and education exemptions, and prohibited uses",
    resultSummary: "This set reinforces when children's data can be processed for care or education and when separate parental permission remains necessary.",
    topics: [
      { label: "Obligation Area", text: "Section 9, Rule 10, Rule 12, and the 4th Schedule" },
      { label: "Field Setting", text: "Nutrition camps, school settings, and donor-facing media use" },
      { label: "Focus", text: "Parental consent, care exemptions, and no profiling or targeted advertising" }
    ],
    questions: [
      {
        module: "Act summary",
        topic: "Who is a child",
        text: "Under the DPDP materials used in this repo, who is treated as a child?",
        options: [
          "Anyone under 16 years of age",
          "Anyone under 18 years of age",
          "Only school-going minors",
          "Only children below 14 years of age"
        ],
        correct: 1,
        explanation: "The act summary defines a child as any individual under 18."
      },
      {
        module: "Children's data",
        topic: "Education setting",
        text: "A school-linked programme tracks attendance and child safety during educational activities. Which statement best fits the listed exemptions?",
        options: [
          "Educational institutions may process that child data for educational activities and safety tracking",
          "All school records require donor consent before they are stored",
          "Children's data can never be processed without Aadhaar verification",
          "Education-related tracking is allowed only after May 2027"
        ],
        correct: 0,
        explanation: "The 4th Schedule includes educational activities and safety tracking as relevant exemption examples for educational institutions."
      },
      {
        module: "Role guidance",
        topic: "Photography",
        text: "A Gandhi Fellow wants to photograph a child at a village event for the Piramal Foundation website. What is the safer DPDP-aligned answer from the role guidance?",
        options: [
          "It is fine if the child smiles on camera",
          "Parental or guardian consent is required before taking or using the photo for that purpose",
          "The photo is fine without consent if no caption is used",
          "Only audio recordings need family permission, not photos"
        ],
        correct: 1,
        explanation: "The field guidance treats identifiable child photography as requiring parental consent, especially for reporting or public-facing use."
      },
      {
        module: "Act summary",
        topic: "Prohibited uses",
        text: "Which use of children's data is explicitly ruled out in the summary guidance?",
        options: [
          "Tracking a child's MUAC for nutrition care",
          "Educational safety monitoring within a school context",
          "Behavioural tracking or targeted advertising aimed at children",
          "Maintaining a clinic record for treatment"
        ],
        correct: 2,
        explanation: "The children's-data section says no behavioural tracking, targeted advertising, or profiling of children."
      },
      {
        module: "Karuna Fellow guidance",
        topic: "Care versus programme use",
        text: "A mother brings her child to a health camp. The team records the child's symptoms for treatment and also wants to upload the same child's identifiable details to a donor-facing story bank. Which option is most accurate?",
        options: [
          "Both uses fall under the same care exemption",
          "Treatment-related recording may rely on the care context, but donor-story use needs separate parental consent",
          "Neither action is allowed because children's data can never be stored",
          "Donor-story use is automatically allowed if the child received services first"
        ],
        correct: 1,
        explanation: "The care exemption is tied to providing health services. Using the child's details for donor-facing storytelling is a different purpose that needs parental consent."
      }
    ]
  },
  {
    number: 5,
    slug: "data-rights",
    shortTitle: "Data Rights",
    pageTitle: "DPDP Quiz 05 - Data Rights",
    eyebrow: "DPDP Quiz 05 | Data Rights",
    heroTitle: "Data Rights: Access, Correction, Erasure, and Grievances",
    heroIntro: "This quiz focuses on what beneficiaries can ask for, how requests are handled, and the 90-day response expectation built into the readiness materials.",
    cardDescription: "A five-question rights refresher covering access, correction, erasure, grievance handling, and the right to nominate another person.",
    audience: "Programme officers, field supervisors, and privacy focal points",
    focus: "Rights logging, escalation, response timelines, and lawful retention exceptions",
    resultSummary: "This set sharpens recognition of beneficiary rights and the steps teams should take when requests arrive through field channels.",
    topics: [
      { label: "Obligation Area", text: "Sections 11 to 14 and Rule 14 grievance handling" },
      { label: "Field Setting", text: "Requests made through Fellows, supervisors, and programme offices" },
      { label: "Focus", text: "Access, correction, erasure, grievances, and nomination" }
    ],
    questions: [
      {
        module: "Rights",
        topic: "Access",
        text: "A beneficiary asks, \"What data do you have about me, and who have you shared it with?\" Which right is being exercised?",
        options: [
          "Right to Access",
          "Right to targeted advertising opt-out",
          "Right to portability",
          "Right to algorithm explanation"
        ],
        correct: 0,
        explanation: "The rights summary defines access as the ability to ask what data is held, how it is used, and who it has been shared with."
      },
      {
        module: "Program Officer guidance",
        topic: "Correction",
        text: "An implementor learns that a beneficiary's age was entered incorrectly in the MIS. What should happen next according to the role guidance?",
        options: [
          "Leave the record unchanged unless the district office instructs otherwise",
          "Correct the data, document the change, and inform the beneficiary it has been updated",
          "Delete the entire record immediately",
          "Tell the beneficiary to come back after the full compliance deadline"
        ],
        correct: 1,
        explanation: "The rights workflow expects inaccurate data to be corrected and the action to be documented."
      },
      {
        module: "Rights",
        topic: "Erasure limits",
        text: "A person asks Piramal Foundation to erase data that may still need to be retained under a government programme record requirement. Which answer is most consistent with the references?",
        options: [
          "The request can be ignored because rights never apply to programme data",
          "The team should log and assess the request because erasure may be limited where retention is legally required",
          "The team must always erase immediately, even if law requires retention",
          "The request is invalid unless it is filed through a lawyer"
        ],
        correct: 1,
        explanation: "The materials say erasure applies unless retention is required by law, so the request must be assessed rather than dismissed or blindly granted."
      },
      {
        module: "Rule 14",
        topic: "Response timeline",
        text: "What is the maximum response timeline the readiness materials use for grievances and rights responses?",
        options: [
          "30 days",
          "45 days",
          "72 hours",
          "90 days"
        ],
        correct: 3,
        explanation: "The rights and grievance references consistently use 90 days as the maximum response timeline."
      },
      {
        module: "Rights",
        topic: "Nomination",
        text: "What does the right to nomination allow?",
        options: [
          "A donor can nominate which fields Piramal Foundation must collect",
          "A beneficiary can designate someone to exercise rights on their behalf in case of death or incapacity",
          "A supervisor can nominate which app to use for data collection",
          "A field worker can nominate a substitute to approve consent"
        ],
        correct: 1,
        explanation: "The nomination right is about appointing someone to act for the Data Principal if they die or become incapacitated."
      }
    ]
  },
  {
    number: 6,
    slug: "bihar-enrolment",
    shortTitle: "Bihar Enrolment",
    pageTitle: "DPDP Quiz 06 - Bihar Enrolment",
    eyebrow: "DPDP Quiz 06 | Bihar Enrolment",
    heroTitle: "Bihar Enrolment: Consent in Real Field Conversations",
    heroIntro: "This set moves into village-level collection practice, including partial refusals, sharing explanations, recording consent, and unsafe communication habits.",
    cardDescription: "Five field-facing questions set in Bihar-style enrolment and survey workflows, with emphasis on respecting refusal and explaining purpose clearly.",
    audience: "Gandhi Fellows, implementors, and programme officers handling household or health enrolment",
    focus: "Partial refusal, sharing explanations, audio consent, photo consent, and WhatsApp risk",
    resultSummary: "This quiz reinforces practical consent behaviour for enrolment visits, household surveys, and beneficiary communication channels.",
    topics: [
      { label: "Location", text: "Village and block-level enrolment scenarios grounded in Bihar programme workflows" },
      { label: "People Role", text: "Gandhi Fellows, implementors, and Programme Officers" },
      { label: "Focus", text: "Respecting refusal, clear explanation, and avoiding insecure sharing" }
    ],
    questions: [
      {
        module: "Learning modules",
        topic: "Partial refusal",
        text: "During a household survey, a beneficiary agrees to most questions but says, \"I do not want to share my income.\" What should the field worker do?",
        options: [
          "Stop the entire survey and leave",
          "Respect the refusal on that field and continue only with the agreed questions",
          "Record an estimated income anyway because one missing field reduces data quality",
          "Tell the beneficiary the programme requires a complete form"
        ],
        correct: 1,
        explanation: "The learning module uses this exact type of scenario to show that a person can refuse a specific data point while still participating in the other agreed collection."
      },
      {
        module: "Consent templates",
        topic: "Explaining sharing",
        text: "Before collecting data, which statement is most aligned with the standard enrolment notice?",
        options: [
          "\"We will explain who sees your data only if you ask later\"",
          "\"This information may be shared with programme staff and the named government partner for the stated programme purpose\"",
          "\"Once collected, your information may be shared with anyone supporting social impact\"",
          "\"The sharing details do not matter if the form is signed\""
        ],
        correct: 1,
        explanation: "The template expects teams to explain who will see the data and keep that sharing within the stated purpose."
      },
      {
        module: "Gandhi Fellow guidance",
        topic: "Audio recording",
        text: "A Fellow wants to record a beneficiary interview on a phone for note-taking. What is the DPDP-aligned move first?",
        options: [
          "Start recording quietly so the conversation stays natural",
          "Explain the recording purpose and ask whether the person agrees before recording",
          "Record first and ask for permission later if the clip is useful",
          "Avoid asking because voice recordings are not personal data"
        ],
        correct: 1,
        explanation: "The field guidance treats recordings as personal data processing and says the person should be told and asked before recording begins."
      },
      {
        module: "Consent templates",
        topic: "Separate media consent",
        text: "A beneficiary already signed an enrolment consent notice for health services. The team now wants to feature her photo in a donor report. Which answer fits the templates?",
        options: [
          "The old enrolment signature automatically covers the donor report photo",
          "A separate photography consent notice should be used for that purpose",
          "Photography needs no consent if the report is internal",
          "Only children's photos need a separate notice"
        ],
        correct: 1,
        explanation: "The templates separate enrolment consent from photography, video, and audio use because those are distinct purposes."
      },
      {
        module: "Breach SOP",
        topic: "Unsafe channels",
        text: "Which practice is directly flagged as a breach risk in the source material?",
        options: [
          "Sharing a named beneficiary health list in a WhatsApp group",
          "Using a witness for verbal consent",
          "Logging a correction request in a rights register",
          "Explaining withdrawal rights in plain language"
        ],
        correct: 0,
        explanation: "Both the learning modules and breach SOP warn against sending named beneficiary data through WhatsApp groups or similar uncontrolled channels."
      }
    ]
  },
  {
    number: 7,
    slug: "developer-safeguards",
    shortTitle: "Developer Safeguards",
    pageTitle: "DPDP Quiz 07 - Developer Safeguards",
    eyebrow: "DPDP Quiz 07 | Developer Safeguards",
    heroTitle: "Developer Safeguards: Logs, Access, Encryption, and Vendors",
    heroIntro: "This quiz is aimed at platform builders and reviewers who need to convert DPDP obligations into concrete technical controls.",
    cardDescription: "A five-question developer-focused set on log retention, ODK device controls, data export access, HTTPS, and vendor security clauses.",
    audience: "Developers, BIDA reviewers, and platform owners",
    focus: "Rule 6 controls, ODK safeguards, analytics access boundaries, and processor contracts",
    resultSummary: "This set reinforces the privacy-by-design controls developers are expected to implement before systems go live.",
    topics: [
      { label: "People Role", text: "Developers, platform owners, and BIDA reviewers" },
      { label: "Platform Setting", text: "DHIS2, ODK, dashboards, and vendor-managed systems" },
      { label: "Focus", text: "Encryption, log retention, role-based access, and security clauses" }
    ],
    questions: [
      {
        module: "Rule 6",
        topic: "Log retention",
        text: "What minimum retention period do the materials repeatedly call for on logs related to personal-data processing?",
        options: [
          "30 days",
          "90 days",
          "1 year",
          "5 years"
        ],
        correct: 2,
        explanation: "The act summary, audit checklist, and role guidance all point to a minimum 1-year retention period for logs."
      },
      {
        module: "ODK checklist",
        topic: "Field device safeguards",
        text: "Which pairing best matches the ODK-specific security expectations in the audit checklist?",
        options: [
          "Public Wi-Fi and longer offline storage",
          "Device encryption and remote wipe capability",
          "Shared passwords and faster exports",
          "Removing sync confirmation to keep forms hidden"
        ],
        correct: 1,
        explanation: "The ODK checklist calls out full-device encryption and remote wipe capability as key controls for lost or stolen field devices."
      },
      {
        module: "Role guidance",
        topic: "Analytics access",
        text: "How should a custom MIS or dashboard normally expose beneficiary-level data to analysts?",
        options: [
          "Show row-level data to every analyst by default",
          "Prefer aggregated or masked views unless someone is explicitly authorised for individual-level access",
          "Export all raw data nightly to avoid access delays",
          "Hide only names but leave everything else open"
        ],
        correct: 1,
        explanation: "The role guidance says analysts should usually work from aggregated or masked views, with row-level access limited to authorised cases."
      },
      {
        module: "DHIS2 checklist",
        topic: "Transport security",
        text: "Which statement is closest to the checklist expectation for DHIS2 access?",
        options: [
          "DHIS2 may be accessed over HTTP if staff are trusted",
          "DHIS2 should be accessed only over HTTPS and keep audit trails enabled",
          "TLS matters only after the full compliance deadline",
          "Audit trails are optional if a password policy exists"
        ],
        correct: 1,
        explanation: "The DHIS2 checklist explicitly asks whether access is HTTPS-only and whether the audit trail is enabled."
      },
      {
        module: "Processor controls",
        topic: "Vendor agreements",
        text: "A platform vendor processes beneficiary data on Piramal Foundation's behalf. What does the source material expect from the contract?",
        options: [
          "No written security clause is needed if the vendor is well known",
          "The contract should require equivalent security safeguards from the Data Processor",
          "Only pricing terms matter because DPDP applies to Piramal Foundation alone",
          "The vendor can decide its own notice and rights process without alignment"
        ],
        correct: 1,
        explanation: "The audit checklist and role guidance both require Data Processor agreements to include equivalent security obligations."
      }
    ]
  },
  {
    number: 8,
    slug: "retention-erasure",
    shortTitle: "Retention and Erasure",
    pageTitle: "DPDP Quiz 08 - Retention and Erasure",
    eyebrow: "DPDP Quiz 08 | Retention and Erasure",
    heroTitle: "Retention and Erasure: Purpose End, Notice, and Legal Hold",
    heroIntro: "This daily set turns to lifecycle decisions after collection: how long data should stay, when it should be erased, and what notice must come before automated deletion.",
    cardDescription: "Five scenario questions on withdrawal, purpose completion, 48-hour pre-erasure notice, legal retention exceptions, and lifecycle cleanup.",
    audience: "Programme managers, system owners, and teams designing deletion workflows",
    focus: "Purpose limitation, legal retention, pre-erasure notice, and end-of-use deletion",
    resultSummary: "This set reinforces that retention must be justified, documented, and linked to purpose, with notice before automated erasure where applicable.",
    topics: [
      { label: "Lifecycle Stage", text: "Retention, deletion, and end-of-purpose cleanup" },
      { label: "Operational Setting", text: "MIS records, recordings, and programme archives" },
      { label: "Focus", text: "Withdrawal, legal retention, and 48-hour notice" }
    ],
    questions: [
      {
        module: "Rule 8",
        topic: "When erasure is triggered",
        text: "According to the summary guidance, when should personal data normally be erased?",
        options: [
          "Only when a donor asks for it",
          "When consent is withdrawn or the specified purpose is no longer being served, unless law requires retention",
          "Exactly one year after collection in every case",
          "Only if the record contains health information"
        ],
        correct: 1,
        explanation: "Section 8(7) and Rule 8 are summarised as requiring erasure when consent is withdrawn or the purpose ends, subject to legal retention requirements."
      },
      {
        module: "Rule 8",
        topic: "Pre-erasure notice",
        text: "What notice should precede automated erasure under the readiness notes?",
        options: [
          "No notice is needed if the policy is written down somewhere",
          "At least 48 hours' notice to the Data Principal before erasure",
          "A one-year notice period",
          "A notice only to the internal audit team"
        ],
        correct: 1,
        explanation: "The retention section says at least 48 hours before erasure, the Data Principal should be notified."
      },
      {
        module: "Rule 6 and 8",
        topic: "Minimum baseline retention",
        text: "Which statement best reflects the baseline retention guidance that appears across the materials?",
        options: [
          "Logs and related personal data should be retained for a minimum of 1 year from processing",
          "All personal data must be deleted within 7 days",
          "Logs are optional if backups exist",
          "Retention is never documented because purpose varies"
        ],
        correct: 0,
        explanation: "The materials repeatedly refer to a minimum 1-year retention expectation for logs, alongside documented retention controls more broadly."
      },
      {
        module: "Program Officer guidance",
        topic: "Legal retention exception",
        text: "A beneficiary asks to delete a record tied to a programme where records may need to be retained by law. What is the most defensible response?",
        options: [
          "Erase it immediately without checking",
          "Refuse the request without logging it",
          "Log and assess it because legally required retention may limit immediate deletion",
          "Tell the beneficiary deletion rights apply only after May 2027"
        ],
        correct: 2,
        explanation: "The references emphasise that deletion requests should be logged and assessed against legal retention obligations rather than ignored or auto-approved."
      },
      {
        module: "Gandhi Fellow guidance",
        topic: "Recordings after purpose ends",
        text: "A field worker recorded an interview only for note-taking and has already used it for the intended summary. What should happen next?",
        options: [
          "Keep the recording forever because storage is cheap",
          "Delete the recording once the purpose is served",
          "Post the recording to the team group for transparency",
          "Transfer it to a personal device for safekeeping"
        ],
        correct: 1,
        explanation: "The field guidance says recordings are personal data and should be deleted after the purpose they served has ended."
      }
    ]
  },
  {
    number: 9,
    slug: "audit-readiness",
    shortTitle: "Audit Readiness",
    pageTitle: "DPDP Quiz 09 - Audit Readiness",
    eyebrow: "DPDP Quiz 09 | Audit Readiness",
    heroTitle: "Audit Readiness: Data Inventory, Backups, and Control Gaps",
    heroIntro: "This quiz covers the questions a platform or programme team should be able to answer before November 2026 readiness reviews.",
    cardDescription: "Five questions built from the platform audit checklist: data inventory, backup testing, VAPT, cross-border hosting visibility, and rights-handling ownership.",
    audience: "BIDA, IT governance, and programme teams preparing platform reviews",
    focus: "Readiness checks, remediation evidence, and ownership of controls",
    resultSummary: "This set helps teams think like auditors: what data exists, where it sits, which controls are provable, and who owns the gaps.",
    topics: [
      { label: "Project Stage", text: "Readiness reviews and pre-compliance gap assessment" },
      { label: "Platform Setting", text: "DHIS2, AMRIT, ODK, Nikshay, and custom MIS" },
      { label: "Focus", text: "Inventory, backups, VAPT, hosting, and rights operations" }
    ],
    questions: [
      {
        module: "Audit checklist",
        topic: "Data inventory",
        text: "What is one of the first audit questions every platform owner should be able to answer?",
        options: [
          "Which logo colour the dashboard uses",
          "Exactly what personal data the platform stores and where it is stored",
          "How many training certificates the team has collected",
          "Which vendor gives the fastest discount"
        ],
        correct: 1,
        explanation: "The general checklist begins with data inventory questions about what personal data exists and where it lives across tables, files, or buckets."
      },
      {
        module: "Audit checklist",
        topic: "Backup confidence",
        text: "Why does the checklist ask whether backups are tested for restorability?",
        options: [
          "Because having backups matters less than restoring them after compromise",
          "Because an untested backup may not actually support continued processing after an incident",
          "Because restore testing is only a finance requirement",
          "Because backups are needed only for public websites"
        ],
        correct: 1,
        explanation: "Rule 6 readiness is not just about having backups on paper; they should work when data is compromised and continued processing is needed."
      },
      {
        module: "Audit checklist",
        topic: "VAPT",
        text: "Which control area does the checklist connect to VAPT scheduling or recent VAPT reports?",
        options: [
          "Security safeguards",
          "Photography consent",
          "Nomination rights",
          "Language translation only"
        ],
        correct: 0,
        explanation: "VAPT is part of the security-safeguards evidence expected for platforms such as AMRIT and other systems handling personal data."
      },
      {
        module: "Audit checklist",
        topic: "Hosting visibility",
        text: "The platform audit asks whether data is transferred to servers outside India. Why is that worth documenting even when transfers may currently be allowed?",
        options: [
          "Because cross-border hosting is never relevant under DPDP",
          "Because the hosting arrangement should be known, documented, and monitored against future restrictions",
          "Because only donors care where data is hosted",
          "Because foreign servers automatically convert the platform into a government system"
        ],
        correct: 1,
        explanation: "The checklist treats hosting location as part of data mapping and cross-border awareness so the organisation can monitor restrictions and explain its setup."
      },
      {
        module: "Rights workflow",
        topic: "Operational ownership",
        text: "What does the audit checklist expect regarding Data Principal rights handling?",
        options: [
          "Rights requests should be handled informally with no owner",
          "There should be a designated person and a process capable of resolving grievances within 90 days",
          "Only the software vendor needs to understand rights requests",
          "Rights handling starts only after a breach occurs"
        ],
        correct: 1,
        explanation: "The rights section of the checklist asks for a designated handler and the ability to resolve grievances within the 90-day limit."
      }
    ]
  },
  {
    number: 10,
    slug: "intermediate-sharing",
    shortTitle: "Intermediate Sharing",
    pageTitle: "DPDP Quiz 10 - Intermediate Sharing",
    eyebrow: "DPDP Quiz 10 | Intermediate Sharing",
    heroTitle: "Intermediate Sharing Decisions: Partners, Reports, and Transfer Boundaries",
    heroIntro: "This quiz takes an intermediate look at external sharing choices, from donor reports and processors to cross-border transfers and government reporting.",
    cardDescription: "Five sharing scenarios covering aggregated reports, processor agreements, lawful government disclosure, pseudonymised files, and the current transfer model.",
    audience: "Intermediate learners, programme leads, and BI or partnership teams",
    focus: "Purpose limitation, partner agreements, aggregation, and transfer conditions",
    resultSummary: "This set sharpens judgment about when sharing is lower risk, when it needs contracts, and when a dataset still remains personal data.",
    topics: [
      { label: "Difficulty Level", text: "Intermediate applied judgment across sharing scenarios" },
      { label: "Partnership Setting", text: "Donors, vendors, government systems, and overseas partners" },
      { label: "Focus", text: "Aggregation, agreements, lawful disclosure, and transfer limits" }
    ],
    questions: [
      {
        module: "Cross-border transfers",
        topic: "Current transfer model",
        text: "As described in the allowed source material, how do cross-border transfers currently work?",
        options: [
          "All cross-border transfers are banned until a licence is granted",
          "Transfers are generally permitted unless the government restricts a specific country or entity",
          "Only health programmes may transfer data internationally",
          "Only anonymised statistics may leave India under any circumstances"
        ],
        correct: 1,
        explanation: "The act summary describes a negative-list model: transfers are allowed unless the government later restricts a particular country or entity."
      },
      {
        module: "Audit checklist",
        topic: "External processors",
        text: "A vendor will process beneficiary-level data on Piramal Foundation's behalf for a platform feature. What should exist before treating that as routine sharing?",
        options: [
          "A data processing agreement with security requirements",
          "Only a pricing schedule",
          "A donor appreciation letter",
          "Nothing written if the vendor is already trusted"
        ],
        correct: 0,
        explanation: "The audit checklist asks whether a Data Processing Agreement is in place when data is shared with external processors."
      },
      {
        module: "Learning modules",
        topic: "Lower-risk reporting",
        text: "Which reporting approach is presented as lower risk in the source material?",
        options: [
          "Sharing named case records with every donor by default",
          "Using aggregate or anonymised statistics where individuals cannot be identified",
          "Publishing row-level exports without names",
          "Using beneficiary photos whenever numbers look too small"
        ],
        correct: 1,
        explanation: "The materials repeatedly point to aggregated or anonymised reporting as lower risk, provided re-identification is avoided."
      },
      {
        module: "Legitimate uses",
        topic: "Government disclosure",
        text: "Which sharing situation is explicitly recognised in the act summary as a legal-basis example?",
        options: [
          "Sending beneficiary data to any private company that asks for it",
          "Disclosing information where law requires reporting to the State for programme purposes",
          "Reusing programme data for unrelated marketing",
          "Forwarding personal records through unofficial groups because the programme is urgent"
        ],
        correct: 1,
        explanation: "Section 7 and related examples include lawful disclosure for State functions or mandatory reporting under relevant programme laws."
      },
      {
        module: "Role guidance",
        topic: "Linked IDs",
        text: "A data file sent to a partner removes names but keeps IDs that Piramal Foundation can map back to individuals. What is the most accurate classification?",
        options: [
          "The file is fully anonymous because names are gone",
          "The file remains personal data because the individuals can still be re-identified",
          "The file becomes exempt from every security safeguard",
          "The file is automatically public information"
        ],
        correct: 1,
        explanation: "The role guidance distinguishes true anonymisation from linked pseudonyms that can still point back to people."
      }
    ]
  },
  {
    number: 11,
    slug: "bi-analyst-transfers",
    shortTitle: "BI Analyst Transfers",
    pageTitle: "DPDP Quiz 11 - BI Analyst Transfers",
    eyebrow: "DPDP Quiz 11 | BI Analyst Transfers",
    heroTitle: "BI Analyst Judgment: Small Counts, Exports, and Transfers",
    heroIntro: "This advanced daily set looks at data-analysis risks that arise after collection, especially around re-identification, exports, and hosted systems.",
    cardDescription: "Five BI-oriented questions on small-cell disclosure, export logs, compromise of cloud accounts, row-level access, and the still-unpublished restricted-country list.",
    audience: "BI analysts, reporting teams, and data governance reviewers",
    focus: "Re-identification risk, export controls, cloud incidents, access scope, and transfer monitoring",
    resultSummary: "This set reinforces that analytical convenience does not remove privacy obligations around identifiability, exports, or hosted infrastructure.",
    topics: [
      { label: "People Role", text: "BI and reporting teams working with programme datasets" },
      { label: "Difficulty Level", text: "Advanced judgment on analysis and transfer scenarios" },
      { label: "Focus", text: "Small counts, cloud compromise, export logs, and transfer monitoring" }
    ],
    questions: [
      {
        module: "Mid-level guidance",
        topic: "Small counts",
        text: "Why can a very small count in an aggregated health table still be risky?",
        options: [
          "Because small counts can make re-identification easier in rare conditions or small geographies",
          "Because counts below 10 are automatically illegal",
          "Because aggregation never reduces risk",
          "Because the DPDP materials forbid all reporting summaries"
        ],
        correct: 0,
        explanation: "The existing quiz set and learning notes warn that tiny cell sizes can still reveal individuals in rare-condition or small-area contexts."
      },
      {
        module: "Custom MIS checklist",
        topic: "Export controls",
        text: "What is the checklist trying to control when it asks whether bulk data exports are logged and restricted?",
        options: [
          "Whether analysts can change the company logo",
          "Who downloaded beneficiary-level data and when",
          "How often newsletters are sent",
          "Which browser staff prefer"
        ],
        correct: 1,
        explanation: "The audit checklist wants visibility into who exported data and whether that ability is limited to authorised roles."
      },
      {
        module: "Breach SOP",
        topic: "Compromised cloud storage",
        text: "A cloud storage account containing beneficiary files is compromised. How is that treated in the SOP?",
        options: [
          "As a breach scenario that triggers the incident workflow",
          "As a routine infrastructure issue unrelated to DPDP",
          "As a low-priority event only if files were encrypted",
          "As a problem only if the account was outside India"
        ],
        correct: 0,
        explanation: "The breach SOP explicitly lists compromised cloud storage accounts as breach scenarios."
      },
      {
        module: "Role guidance",
        topic: "Dashboard scope",
        text: "Which design choice best matches the guidance for analytical dashboards?",
        options: [
          "Expose beneficiary-level rows to all viewers to reduce friction",
          "Use aggregated views by default and limit row-level access to authorised cases",
          "Disable logging so analysts feel less monitored",
          "Let each analyst decide whether consent was broad enough"
        ],
        correct: 1,
        explanation: "The role guidance for custom MIS and dashboards prefers aggregated or masked views with restricted row-level access."
      },
      {
        module: "Cross-border transfers",
        topic: "Restricted-country list",
        text: "What do the source materials say about the government's restricted-country list as of mid-2026?",
        options: [
          "It had already banned every major cloud provider",
          "It had not yet been published",
          "It applied only to paper records",
          "It required Piramal Foundation to stop all international reporting immediately"
        ],
        correct: 1,
        explanation: "The act summary states that, as of mid-2026, the government had not yet published the restricted-country list."
      }
    ]
  },
  {
    number: 12,
    slug: "advanced-field-escalations",
    shortTitle: "Advanced Field Escalations",
    pageTitle: "DPDP Quiz 12 - Advanced Field Escalations",
    eyebrow: "DPDP Quiz 12 | Advanced Field Escalations",
    heroTitle: "Advanced Field Escalations: Distress, Sharing Pressure, and Deadline Judgment",
    heroIntro: "This final queued set focuses on harder field calls where teams are pressured to share, improvise, or postpone action beyond what the references support.",
    cardDescription: "Five advanced questions on distressed beneficiaries, third-party sharing pressure, out-of-scope data requests, Phase I obligations, and rollout-date planning.",
    audience: "Experienced field leads, programme managers, and escalation points",
    focus: "Calm escalation, out-of-scope requests, complaint readiness, and date-based planning",
    resultSummary: "This set reinforces that difficult field situations still need calm rights handling, scope checks, and immediate escalation rather than improvisation.",
    topics: [
      { label: "Difficulty Level", text: "Advanced scenario judgment under pressure" },
      { label: "People Role", text: "Field leads, programme managers, and escalation contacts" },
      { label: "Focus", text: "Distress handling, third-party pressure, complaints, and rollout dates" }
    ],
    questions: [
      {
        module: "Karuna Fellow guidance",
        topic: "Distressed beneficiary",
        text: "A family member becomes upset during data collection and says they do not want the team writing anything further. What is the safer DPDP-aligned response?",
        options: [
          "Continue quickly before they change their mind again",
          "Stop, reassure them, and escalate the concern through the programme chain",
          "Tell them the programme rules make consent optional",
          "Ask a neighbour to persuade them on the team's behalf"
        ],
        correct: 1,
        explanation: "The role guidance says distress about data collection is a stop-and-escalate moment, not something to push through."
      },
      {
        module: "Karuna Fellow guidance",
        topic: "Third-party request",
        text: "A local employer asks a Fellow to share a beneficiary's health information \"just to help coordinate support.\" What should the Fellow do?",
        options: [
          "Share it if the employer sounds trustworthy",
          "Do not share it without the beneficiary's knowledge; escalate the request",
          "Share only the diagnosis but hide the phone number",
          "Post the update in the work WhatsApp group first"
        ],
        correct: 1,
        explanation: "The health-role guidance is direct: do not share beneficiary health information with third parties without proper basis and escalation."
      },
      {
        module: "Program Officer guidance",
        topic: "Out-of-scope partner ask",
        text: "A partner requests individual-level programme data, but the existing consent notice did not clearly cover sharing with that partner. What is the best next step?",
        options: [
          "Send the file anyway because the partner works on social impact",
          "Check whether the sharing is within scope; if not, escalate before sharing",
          "Rename the columns and send the data immediately",
          "Assume implied consent because the data was collected for a good cause"
        ],
        correct: 1,
        explanation: "The programme guidance says individual-level sharing requests outside the normal scope should be checked against the notice and escalated if not clearly covered."
      },
      {
        module: "Compliance timeline",
        topic: "Current obligations",
        text: "What does the timeline say is already true from Phase I, dated 13 November 2025?",
        options: [
          "The DPBI exists and grievance complaints are already possible",
          "All core rules became fully enforceable on that date",
          "Consent Manager registration had already become mandatory for Piramal Foundation",
          "Children's-data workflows no longer needed preparation"
        ],
        correct: 0,
        explanation: "Phase I is when the DPBI was constituted and complaints became live; it is not the full compliance date."
      },
      {
        module: "Compliance timeline",
        topic: "Planning target",
        text: "Which planning stance matches the timeline note in the allowed references as of mid-2026?",
        options: [
          "Ignore November 2026 entirely and wait until 2028",
          "Assume the gazette already moved everything to November 2026",
          "Treat 13 November 2026 as the readiness target while keeping 13 May 2027 as the confirmed hard deadline",
          "Postpone every DPDP workstream until a formal DPO is appointed"
        ],
        correct: 2,
        explanation: "The timeline note says the proposed acceleration had not been confirmed, so teams should prepare for November 2026 while treating 13 May 2027 as the hard deadline."
      }
    ]
  },
  {
    number: 13,
    slug: "jharkhand-health-outreach",
    shortTitle: "Jharkhand Health Outreach",
    pageTitle: "DPDP Quiz 13 - Jharkhand Health Outreach",
    eyebrow: "DPDP Quiz 13 | Jharkhand Health Outreach",
    heroTitle: "Jharkhand Health Outreach: Care Data, Photos, and Referrals",
    heroIntro: "This queue set uses Jharkhand outreach scenarios to test when health-related processing can rely on care delivery and when teams still need separate consent or tighter sharing discipline.",
    cardDescription: "Five field-health questions on care versus reporting, referral sharing, voice notes, and how to handle data during direct outreach work.",
    audience: "Karuna Fellows, implementors, and programme leads working in field health settings",
    focus: "Health-service processing, referral sharing, media consent, and field handling judgment",
    resultSummary: "This set reinforces how health outreach teams should separate direct care activity from reporting, media, and informal sharing.",
    topics: [
      { label: "Location", text: "Jharkhand outreach and camp-based service settings" },
      { label: "People Role", text: "Karuna Fellows, implementors, and referral coordinators" },
      { label: "Focus", text: "Care context, referral scope, and extra consent for non-care uses" }
    ],
    questions: [
      {
        module: "Karuna Fellow guidance",
        topic: "Care-linked processing",
        text: "At a maternal-health outreach visit in Jharkhand, a Karuna Fellow records symptoms and referral notes so a beneficiary can be connected to care. Which legal framing best matches the source material?",
        options: [
          "This can sit within the healthcare or care context for service delivery",
          "This always needs a donor-facing photography consent form first",
          "This is banned unless a district magistrate signs the register",
          "This is allowed only after the full Phase III deadline arrives"
        ],
        correct: 0,
        explanation: "The role guidance and act summary treat care-related health processing in the healthcare context differently from separate media or reporting uses."
      },
      {
        module: "Consent templates",
        topic: "Referral sharing",
        text: "A field worker wants to pass a beneficiary's phone number and referral note to the named health partner already described in the enrolment explanation. What makes that sharing easier to justify under the templates?",
        options: [
          "The sharing was within the stated purpose and explained recipient list",
          "The worker personally knows the doctor receiving it",
          "The beneficiary data is always public after enrolment",
          "Any health-related sharing is exempt from documentation"
        ],
        correct: 0,
        explanation: "The enrolment notice template expects teams to state who will see the data and keep sharing inside that explained purpose."
      },
      {
        module: "Karuna Fellow guidance",
        topic: "Voice note summary",
        text: "A Fellow records a beneficiary's explanation as a voice note for later follow-up. Once the note has been used for the intended follow-up, what is the better practice from the role guidance?",
        options: [
          "Keep the note permanently in a personal phone archive",
          "Delete the note once the purpose has been served",
          "Forward the note to all field staff for cross-learning",
          "Upload it to social media to document field realities"
        ],
        correct: 1,
        explanation: "The field-role guidance treats recordings as personal data and says they should not be retained once the intended purpose is over."
      },
      {
        module: "Children's data",
        topic: "Camp photography",
        text: "During a child-health camp, a team member says the medical check-up already happened, so a photo for the annual impact story can now be taken without further steps. What is the more accurate answer?",
        options: [
          "The check-up automatically covers every later storytelling use",
          "The impact-story photo is a separate purpose and still needs parental or guardian consent",
          "Photos stop being personal data if the child is not named",
          "Children's images may be reused freely after any health interaction"
        ],
        correct: 1,
        explanation: "The allowed references separate care-related processing from photography and donor-storytelling uses, especially for children."
      },
      {
        module: "Breach SOP",
        topic: "Field register handling",
        text: "A paper register with names and health details is left behind after an outreach activity. Which response best matches the breach mindset in the source material?",
        options: [
          "Treat it as a potential breach event and escalate rather than quietly replacing it",
          "Ignore it because the register was not digital",
          "Wait a week in case the notebook turns up on its own",
          "Post a photo of the missing register in a public group for help"
        ],
        correct: 0,
        explanation: "The breach guidance emphasises early reporting of loss or exposure rather than waiting for confirmed harm or improvising in public channels."
      }
    ]
  },
  {
    number: 14,
    slug: "processor-contracts",
    shortTitle: "Processor Contracts",
    pageTitle: "DPDP Quiz 14 - Processor Contracts",
    eyebrow: "DPDP Quiz 14 | Processor Contracts",
    heroTitle: "Processor Contracts: Vendors, Scope, and Security Clauses",
    heroIntro: "This set focuses on what Piramal Foundation should lock down when another organisation processes personal data on its behalf.",
    cardDescription: "Five operational questions on processor agreements, role clarity, security clauses, hosted services, and vendor access boundaries.",
    audience: "Programme managers, IT governance leads, developers, and procurement reviewers",
    focus: "Data Processor role clarity, equivalent safeguards, and contract-backed control",
    resultSummary: "This set reinforces that vendor convenience is not enough; processing relationships need documented scope and equivalent security obligations.",
    topics: [
      { label: "Obligation Area", text: "Data Processor contracts and role clarity" },
      { label: "People Role", text: "IT governance, legal, BIDA, and platform teams" },
      { label: "Focus", text: "Scope, security clauses, hosted access, and review triggers" }
    ],
    questions: [
      {
        module: "Act summary",
        topic: "Processor definition",
        text: "Which description best matches a Data Processor in the DPDP materials used for this repo?",
        options: [
          "An organisation that processes data on behalf of a Data Fiduciary",
          "Any beneficiary who provides information to a programme",
          "Only a government office that mandates reporting",
          "A volunteer who explains a consent notice in the field"
        ],
        correct: 0,
        explanation: "The act summary defines a processor as an entity handling data on behalf of the organisation that decides purpose and means."
      },
      {
        module: "Audit checklist",
        topic: "Before sharing to a vendor",
        text: "A custom MIS vendor will store beneficiary-level records for Piramal Foundation. What should be in place before treating that as ordinary workflow?",
        options: [
          "A written agreement requiring equivalent security safeguards",
          "Only a verbal understanding because the vendor is familiar with the programme",
          "A promise that the vendor will decide rights responses alone",
          "Nothing further if the data is useful for service improvement"
        ],
        correct: 0,
        explanation: "Both the audit checklist and role guidance call for processor contracts to include equivalent security obligations."
      },
      {
        module: "Nikshay checklist",
        topic: "Role clarity",
        text: "Why does the Nikshay integration checklist ask teams to clarify whether Piramal Foundation is acting as a processor or in another role?",
        options: [
          "Because role clarity affects what contract and operational obligations should be documented",
          "Because the label changes the colour theme of the dashboard",
          "Because only processors need to protect personal data",
          "Because the answer decides whether data becomes public"
        ],
        correct: 0,
        explanation: "The source notes tie role clarity to the right agreement structure and to how processing obligations are framed."
      },
      {
        module: "Developer guidance",
        topic: "Vendor access",
        text: "A vendor engineer asks for broad always-on access to production beneficiary data \"just in case.\" Which response best fits the repo's DPDP references?",
        options: [
          "Grant broad access because speed matters more than scope control",
          "Limit access to what is necessary and align it with role-based controls",
          "Send weekly exports instead so access logs are unnecessary",
          "Replace all account review with a confidentiality email"
        ],
        correct: 1,
        explanation: "The guidance repeatedly pushes minimum necessary access, RBAC, and auditable control rather than broad standing visibility."
      },
      {
        module: "Audit checklist",
        topic: "Hosted location awareness",
        text: "A vendor says the platform may use cloud regions outside India. What does the checklist suggest Piramal Foundation should at least do?",
        options: [
          "Document the hosting arrangement and monitor it against transfer restrictions",
          "Assume the vendor's architecture is irrelevant to DPDP",
          "Ban the platform automatically without reviewing the setup",
          "Treat external hosting as a branding issue, not a data issue"
        ],
        correct: 0,
        explanation: "The audit checklist asks teams to know and document where data is stored or transferred so the setup can be explained and monitored."
      }
    ]
  },
  {
    number: 15,
    slug: "consent-manager-readiness",
    shortTitle: "Consent Manager Readiness",
    pageTitle: "DPDP Quiz 15 - Consent Manager Readiness",
    eyebrow: "DPDP Quiz 15 | Consent Manager Readiness",
    heroTitle: "Consent Manager Readiness: ABDM, Timeline, and Scope Checks",
    heroIntro: "This set focuses on the timeline and practical planning questions around Consent Manager readiness and ABDM-aligned workflows.",
    cardDescription: "Five timeline and design questions on the Consent Manager milestone, ABDM gaps, and how teams should plan before the formal framework becomes active.",
    audience: "ABDM teams, platform owners, developers, and implementation planners",
    focus: "Phase II timing, readiness planning, ABDM notice gaps, and withdrawal design",
    resultSummary: "This set reinforces that Consent Manager work is a planning track with concrete dates and unresolved notice-design checks, not an excuse to defer DPDP basics.",
    topics: [
      { label: "Project Stage", text: "Consent Manager readiness and pre-activation planning" },
      { label: "Platform Setting", text: "ABDM-linked systems and consent workflow design" },
      { label: "Focus", text: "Phase II date, scope questions, and withdrawal usability" }
    ],
    questions: [
      {
        module: "Compliance timeline",
        topic: "Phase II milestone",
        text: "According to the allowed reference timeline, when does the Consent Manager framework become active?",
        options: [
          "13 November 2025",
          "13 May 2027",
          "13 November 2026",
          "13 January 2026"
        ],
        correct: 2,
        explanation: "The compliance timeline marks 13 November 2026 as the Phase II milestone for the Consent Manager framework."
      },
      {
        module: "Developer guidance",
        topic: "ABDM gap check",
        text: "What is one of the explicit DPDP questions the developer guidance says teams should assess about ABDM-linked consent flows?",
        options: [
          "Whether the notice satisfies Rule 3 itemised-notice requirements",
          "Whether the app icon uses government colours",
          "Whether every user has a private printer",
          "Whether beneficiary records can be used for any later analytics"
        ],
        correct: 0,
        explanation: "The ABDM note in the role guidance specifically asks whether its consent notice covers Rule 3 style itemisation and related DPDP expectations."
      },
      {
        module: "Consent",
        topic: "Withdrawal ease",
        text: "Which design principle from the source material still applies when a platform team builds a consent-management experience?",
        options: [
          "Withdrawal should be as easy as giving consent",
          "Withdrawal may be hidden as long as a legal team can find it",
          "Withdrawal works only for children, not adults",
          "Withdrawal is optional if the platform is modern"
        ],
        correct: 0,
        explanation: "The consent guidance is explicit that withdrawal must be as easy as the original act of giving consent."
      },
      {
        module: "Compliance timeline",
        topic: "Readiness stance",
        text: "Why do the timeline notes encourage work before November 2026 even though the full compliance hard deadline remains later?",
        options: [
          "Because November 2026 is treated as a prudent readiness target",
          "Because every rule already became enforceable in 2025",
          "Because only field teams need to prepare early",
          "Because the Act stops applying after Phase II begins"
        ],
        correct: 0,
        explanation: "The timeline guidance explicitly says teams should treat November 2026 as a readiness target even while retaining May 2027 as the hard deadline."
      },
      {
        module: "Role guidance",
        topic: "Beyond ABDM",
        text: "If a platform uses ABDM-linked consent but also processes data for a use that goes beyond ABDM-consented record sharing, what does the repo guidance suggest?",
        options: [
          "Assume ABDM automatically covers every additional purpose",
          "Treat ABDM consent as complementary and assess whether an extra DPDP-specific layer is needed",
          "Ignore DPDP because ABDM predates it",
          "Convert all extra uses into public-interest research by default"
        ],
        correct: 1,
        explanation: "The developer guidance says ABDM consent may be complementary rather than sufficient for every additional processing purpose."
      }
    ]
  },
  {
    number: 16,
    slug: "donor-reporting",
    shortTitle: "Donor Reporting",
    pageTitle: "DPDP Quiz 16 - Donor Reporting",
    eyebrow: "DPDP Quiz 16 | Donor Reporting",
    heroTitle: "Donor Reporting: Aggregation, Stories, and Identifiability",
    heroIntro: "This set concentrates on how reporting teams should handle programme evidence without stretching consent or exposing identifiable people unnecessarily.",
    cardDescription: "Five reporting questions on photos, aggregate statistics, small cell risk, personal stories, and international partner sharing.",
    audience: "BI teams, communication leads, donor-reporting teams, and programme managers",
    focus: "Aggregate reporting, identifiable stories, small counts, and scope-conscious sharing",
    resultSummary: "This set reinforces how to keep donor reporting useful while avoiding casual drift into unnecessary identifiable sharing.",
    topics: [
      { label: "Lifecycle Stage", text: "Reporting and evidence-sharing after programme delivery" },
      { label: "People Role", text: "BI, communications, and donor-reporting teams" },
      { label: "Focus", text: "Aggregation, story consent, small counts, and recipient scope" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Media purpose specificity",
        text: "A communications team wants to reuse a beneficiary photo in a donor report, but the original explanation covered only internal programme documentation. What is the safer interpretation?",
        options: [
          "Internal documentation automatically includes donor-facing publication",
          "The donor-report use is a separate purpose that should be covered specifically",
          "The photo is free to use because it helps a good cause",
          "No consent issue arises if the beneficiary's district is omitted"
        ],
        correct: 1,
        explanation: "The photography template calls for purpose-specific use rather than assuming one media explanation covers later external publication."
      },
      {
        module: "Role guidance",
        topic: "Aggregate preference",
        text: "Which reporting approach is more aligned with the DPDP guidance when a donor only needs programme performance patterns?",
        options: [
          "Aggregate or anonymised reporting where individuals cannot be identified",
          "Row-level exports because donors prefer detail",
          "Screenshots of the full MIS with names masked by hand",
          "Health lists shared through chat for convenience"
        ],
        correct: 0,
        explanation: "The BI and reporting guidance points toward aggregated or anonymised reporting when individual-level records are not necessary."
      },
      {
        module: "Mid-level guidance",
        topic: "Rare-condition table",
        text: "A donor table shows only two cases of a rare condition in a single small block. Why might that still deserve caution even if names are absent?",
        options: [
          "Because a very small count can still make people easier to identify",
          "Because counts below five are always unlawful by rule",
          "Because donor reports cannot contain any numbers",
          "Because block-level data is automatically classified as biometric"
        ],
        correct: 0,
        explanation: "The repo's existing BI guidance warns that small-cell outputs can still create re-identification risk in narrow geographies or rare conditions."
      },
      {
        module: "Cross-border transfers",
        topic: "International funder sharing",
        text: "The source material notes that international sharing may be permissible under the current transfer model. What still continues to matter?",
        options: [
          "Purpose limitation and minimisation still apply",
          "Every cross-border share becomes public-domain data",
          "Security controls no longer matter once a donor is involved",
          "The transfer model removes the need for recipient scrutiny"
        ],
        correct: 0,
        explanation: "The transfer section says current permissibility does not remove the need for purpose discipline and data minimisation."
      },
      {
        module: "Consent templates",
        topic: "Story bank assumptions",
        text: "A programme team argues that once a beneficiary gave a positive interview, the quotes can be archived forever for any future donor pack. What is the better answer from the repo's guidance?",
        options: [
          "Future donor use is automatically covered by goodwill",
          "The use should stay tied to a clearly explained purpose rather than blanket future reuse",
          "Interview quotes are never personal data",
          "Any archive is exempt if kept on a foundation laptop"
        ],
        correct: 1,
        explanation: "The consent guidance rejects blanket future-use assumptions and expects purpose-specific explanation, especially when people can be identified."
      }
    ]
  },
  {
    number: 17,
    slug: "verbal-consent-rights",
    shortTitle: "Verbal Consent and Rights",
    pageTitle: "DPDP Quiz 17 - Verbal Consent and Rights",
    eyebrow: "DPDP Quiz 17 | Verbal Consent and Rights",
    heroTitle: "Verbal Consent and Rights: Low-Literacy Field Handling",
    heroIntro: "This set returns to low-literacy settings, where the quality of explanation, witnessing, and rights handoff matters more than formality alone.",
    cardDescription: "Five questions on reading out notices, witness records, rights escalation, correction requests, and respectful handling in low-literacy contexts.",
    audience: "Gandhi Fellows, Karuna Fellows, and programme officers in direct field collection",
    focus: "Read-aloud notices, witness records, rights logging, and respectful escalation",
    resultSummary: "This set reinforces that verbal workflows still need structure: clear explanation, documented agreement, and prompt routing of rights requests.",
    topics: [
      { label: "Field Setting", text: "Low-literacy village, camp, and household interactions" },
      { label: "People Role", text: "Fellows, implementors, and first-line supervisors" },
      { label: "Focus", text: "Read-aloud notice quality, witness records, and rights handoff" }
    ],
    questions: [
      {
        module: "Verbal consent template",
        topic: "What to capture",
        text: "When a beneficiary cannot read and gives verbal agreement, which combination best matches the template's expected record?",
        options: [
          "Date, location, language used, beneficiary response, staff name, and witness",
          "Only the staff member's memory of what was said",
          "A village nickname plus rough age estimate",
          "No record at all if the interaction felt straightforward"
        ],
        correct: 0,
        explanation: "The verbal consent record template is specific about documenting the context, the response, and the witnessing details."
      },
      {
        module: "Gandhi Fellow guidance",
        topic: "Explaining purpose",
        text: "Why does the field guidance insist on explaining what data is being collected and why before questions begin?",
        options: [
          "Because informed notice is part of valid consent, not an optional courtesy",
          "Because field staff need longer conversations to fill time",
          "Because every beneficiary must hear the Act title in English",
          "Because only the purpose explanation matters and rights do not"
        ],
        correct: 0,
        explanation: "The guidance ties valid consent to an understandable explanation of the data being collected and the purpose behind it."
      },
      {
        module: "Rights workflow",
        topic: "Correction request at the doorstep",
        text: "A beneficiary points out that her phone number was captured incorrectly during an earlier enrolment. What is the more DPDP-aligned first response?",
        options: [
          "Dismiss the point because only office staff can discuss records",
          "Note the correction request and route it through the programme workflow for update",
          "Ask her to wait until the next annual survey",
          "Delete her entire enrolment to avoid future mistakes"
        ],
        correct: 1,
        explanation: "The rights workflow expects correction requests to be received respectfully, logged, and pushed through the update process."
      },
      {
        module: "Rights",
        topic: "Field escalation",
        text: "A person says, \"I want you to remove my name from your list.\" What should a field worker avoid doing according to the source guidance?",
        options: [
          "Logging the request and informing a supervisor",
          "Arguing that the request does not matter and can be ignored",
          "Explaining that the request will be escalated",
          "Treating the concern calmly and respectfully"
        ],
        correct: 1,
        explanation: "The role guidance specifically warns staff not to dismiss or argue away requests about records or deletion."
      },
      {
        module: "Consent templates",
        topic: "Partial decline note",
        text: "In a verbal-consent record, why is there space to note that a beneficiary declined part of the requested data?",
        options: [
          "Because the record should reflect scope-limited agreement rather than forcing all-or-nothing collection",
          "Because partial refusal automatically converts the programme into a breach",
          "Because any incomplete form becomes unusable by law",
          "Because witnesses must decide which fields are optional"
        ],
        correct: 0,
        explanation: "The template and learning modules both support specific, limited agreement rather than assuming every field must be accepted together."
      }
    ]
  },
  {
    number: 18,
    slug: "odk-device-hygiene",
    shortTitle: "ODK Device Hygiene",
    pageTitle: "DPDP Quiz 18 - ODK Device Hygiene",
    eyebrow: "DPDP Quiz 18 | ODK Device Hygiene",
    heroTitle: "ODK Device Hygiene: Offline Forms, Sync, and Loss Response",
    heroIntro: "This set is focused on ODK-based field collection, where offline storage, sync discipline, and device safeguards strongly affect breach exposure.",
    cardDescription: "Five ODK-specific questions on encryption, sync cleanup, offline duration, remote wipe, and how to react when a device disappears.",
    audience: "Field implementors, ODK administrators, and programme tech leads",
    focus: "Offline collection risk, post-sync cleanup, remote wipe, and lost-device readiness",
    resultSummary: "This set reinforces how ODK teams should reduce exposure before and after sync, not just after a device goes missing.",
    topics: [
      { label: "Platform Setting", text: "ODK Collect and ODK Central workflows" },
      { label: "Project Stage", text: "Collection, sync, storage, and incident response" },
      { label: "Focus", text: "Encryption, deletion after sync, offline limits, and remote wipe" }
    ],
    questions: [
      {
        module: "ODK checklist",
        topic: "Baseline safeguard",
        text: "Which control is explicitly named in the ODK checklist for field devices storing offline forms?",
        options: [
          "Full device encryption",
          "Daily photo backups to personal drives",
          "Open guest access for troubleshooting",
          "Permanent local retention of every submission"
        ],
        correct: 0,
        explanation: "The checklist specifically calls for device-level encryption as a core safeguard for offline form storage."
      },
      {
        module: "ODK checklist",
        topic: "After successful sync",
        text: "What does the ODK-specific checklist expect teams to think about after forms have synced successfully?",
        options: [
          "Whether personal-data forms are deleted from devices after sync",
          "Whether synced forms are copied into a WhatsApp backup",
          "Whether the device should keep every historical submission forever",
          "Whether the phone wallpaper reflects programme branding"
        ],
        correct: 0,
        explanation: "The checklist explicitly asks whether forms containing personal data are deleted from devices once sync has succeeded."
      },
      {
        module: "ODK checklist",
        topic: "Long offline periods",
        text: "Why does the checklist ask about local storage duration and a maximum offline-period policy?",
        options: [
          "Because longer offline retention can increase exposure if a device is lost or stolen",
          "Because offline collection is prohibited under DPDP",
          "Because the law requires every form to sync within one hour",
          "Because beneficiaries may withdraw consent only while a device is online"
        ],
        correct: 0,
        explanation: "The guidance treats local storage duration as a risk-management question because unsynced personal data on a device widens exposure."
      },
      {
        module: "ODK checklist",
        topic: "Remote wipe readiness",
        text: "Why does remote wipe capability appear in the ODK checklist and breach SOP together?",
        options: [
          "Because it can help contain a lost or stolen device incident",
          "Because it replaces the need to report a breach",
          "Because it lets staff erase evidence before review",
          "Because it is only a cosmetic mobile-device feature"
        ],
        correct: 0,
        explanation: "Remote wipe is a containment tool, not a substitute for the incident workflow, which is why it appears in both places."
      },
      {
        module: "Breach SOP",
        topic: "Immediate reaction",
        text: "A field tablet carrying unsynced ODK submissions is stolen on a bus ride back from camp. Which response is closest to the combined checklist and SOP guidance?",
        options: [
          "Escalate immediately so containment and device-response steps can begin",
          "Wait until the weekly review because a stolen device may reappear",
          "Erase the central logs first to avoid confusion",
          "Replace the tablet and do not document the event"
        ],
        correct: 0,
        explanation: "The breach SOP is clear that loss of a device holding personal data should be escalated immediately so containment and documentation can begin."
      }
    ]
  },
  {
    number: 19,
    slug: "government-program-basis",
    shortTitle: "Government Program Basis",
    pageTitle: "DPDP Quiz 19 - Government Program Basis",
    eyebrow: "DPDP Quiz 19 | Government Program Basis",
    heroTitle: "Government Program Basis: Welfare, Law, and Purpose Boundaries",
    heroIntro: "This set focuses on how Section 7-type legitimate uses interact with government-linked programmes, legal obligations, and field assumptions.",
    cardDescription: "Five questions on welfare programmes, State-function processing, legal disclosure obligations, and the limits of implied expansion beyond programme purpose.",
    audience: "Programme officers, implementation leads, and teams working with government-linked systems",
    focus: "Section 7 examples, reporting by law, purpose boundaries, and discipline under legitimate use",
    resultSummary: "This set reinforces that government-programme processing may have a lawful basis, but it still remains scoped, protected, and purpose-bound.",
    topics: [
      { label: "Obligation Area", text: "Section 7 legitimate uses in government-linked programmes" },
      { label: "People Role", text: "Programme officers, implementors, and reporting teams" },
      { label: "Focus", text: "Lawful basis, legal disclosure, and no drift into unrelated use" }
    ],
    questions: [
      {
        module: "Act summary",
        topic: "Welfare programme example",
        text: "Which example is directly used in the source material to illustrate a government welfare or service context under Section 7?",
        options: [
          "Beneficiaries enrolled in programmes such as PMMVY or Nikshay",
          "Private influencer campaigns for public health awareness",
          "Open social media community groups",
          "Volunteer photo contests run for fundraising"
        ],
        correct: 0,
        explanation: "The act summary gives programme examples such as PMMVY and Nikshay when describing legitimate-use scenarios linked to government benefits or services."
      },
      {
        module: "Legitimate uses",
        topic: "What remains in force",
        text: "If a team relies on a government-programme legal basis for processing rather than fresh consent, what should they not assume?",
        options: [
          "That security and breach obligations still continue",
          "That the legal basis allows any unrelated future reuse of the same data",
          "That programme scope still matters",
          "That rights requests may still need handling"
        ],
        correct: 1,
        explanation: "The references explicitly reject the idea that legitimate use removes purpose limitation or other protective obligations."
      },
      {
        module: "Act summary",
        topic: "Disclosure required by law",
        text: "Which sharing situation is specifically recognised in the source materials as a lawful example?",
        options: [
          "Disclosure required to the State under a legal obligation or mandated reporting context",
          "Forwarding records to any interested partner for insight generation",
          "Sending spreadsheets to informal volunteer groups",
          "Posting data summaries with identifiers in public channels"
        ],
        correct: 0,
        explanation: "The summary includes examples where law requires disclosure to the State for programme or statutory purposes."
      },
      {
        module: "Program Officer guidance",
        topic: "Scope check",
        text: "A programme team collected data for a government-linked service workflow and now wants to repurpose the same identifiable records for a separate internal showcase deck. What is the safer reading?",
        options: [
          "The original lawful basis automatically covers any later internal reuse",
          "A scope check is still needed because purpose boundaries remain important",
          "Every internal use is exempt from DPDP review",
          "Government-linked data may never be stored in any form"
        ],
        correct: 1,
        explanation: "The guidance stresses purpose limitation even where processing has a lawful basis other than consent."
      },
      {
        module: "Compliance timeline",
        topic: "Operational now",
        text: "Why do the references still push teams to formalise grievance and incident handling even before full Phase III enforcement?",
        options: [
          "Because the DPBI and complaint environment are already operational from Phase I",
          "Because every programme must already appoint a mandatory DPO",
          "Because cross-border transfer rules have been fully frozen",
          "Because consent forms stop mattering after 2025"
        ],
        correct: 0,
        explanation: "The timeline notes say DPBI is already operational and complaints are already possible, so teams should not treat readiness as entirely future-tense."
      }
    ]
  },
  {
    number: 20,
    slug: "child-safety-settings",
    shortTitle: "Child Safety Settings",
    pageTitle: "DPDP Quiz 20 - Child Safety Settings",
    eyebrow: "DPDP Quiz 20 | Child Safety Settings",
    heroTitle: "Child Safety Settings: School, Creche, and Care Boundaries",
    heroIntro: "This set revisits children's data through school and care-environment examples, focusing on what the listed exemptions do and do not cover.",
    cardDescription: "Five questions on school safety tracking, creche settings, parental permission, and the difference between care operations and public storytelling.",
    audience: "Education teams, child-focused programme staff, and field supervisors",
    focus: "School and creche exemptions, parental permission, and no casual expansion beyond the child-safety context",
    resultSummary: "This set reinforces that child-safety and care exemptions are specific, not blanket permission for any later collection or publication.",
    topics: [
      { label: "Field Setting", text: "Educational and care environments involving children" },
      { label: "Obligation Area", text: "4th Schedule child-related exemptions and boundaries" },
      { label: "Focus", text: "Safety tracking, care use, parental permission, and no broad reuse" }
    ],
    questions: [
      {
        module: "Children's data",
        topic: "Creche example",
        text: "Which child-related setting is explicitly named in the summary as an exemption example for safety monitoring?",
        options: [
          "Creches and day care centres",
          "Outdoor donor events",
          "Public social media campaigns",
          "Private marketplace apps"
        ],
        correct: 0,
        explanation: "The children's-data summary names creches and day care centres as an example where safety monitoring of children in care is allowed."
      },
      {
        module: "Children's data",
        topic: "School attendance and safety",
        text: "A school-linked programme wants to track attendance and safety movement for children during educational activity. How does the repo's source material frame that?",
        options: [
          "As one of the directly relevant educational exemption examples",
          "As prohibited profiling by default",
          "As valid only if used for donor social media content too",
          "As impossible without a biometric gate"
        ],
        correct: 0,
        explanation: "The educational-activity and safety-tracking example appears directly in the listed exemptions."
      },
      {
        module: "Children's data",
        topic: "Public website reuse",
        text: "A child was photographed during a school safety activity, and a team member now wants to post that image on the foundation website because the activity itself was permitted. What is the better answer?",
        options: [
          "The activity exemption automatically covers the website publication",
          "Website publication is a separate use and should not be assumed covered by the operational exemption alone",
          "Any school-linked photo is never personal data",
          "The website use becomes lawful only if comments are disabled"
        ],
        correct: 1,
        explanation: "The sources distinguish operational or care activity from later media and publication purposes, especially where children are identifiable."
      },
      {
        module: "Act summary",
        topic: "Detrimental effect boundary",
        text: "Which broad restriction on children's data appears in the summary materials?",
        options: [
          "No processing likely to cause detrimental effect on a child's well-being",
          "No storage of any child-related information under any circumstances",
          "No use of school records for safety purposes",
          "No collection of child data after 2026"
        ],
        correct: 0,
        explanation: "The summary materials state that processing likely to cause detrimental effect on a child's well-being should not occur."
      },
      {
        module: "Karuna Fellow guidance",
        topic: "Beyond care",
        text: "Which example best shows a child-data use moving beyond the care or safety exemption and into a separate consent question?",
        options: [
          "Recording symptoms to guide direct treatment",
          "Tracking a child's presence during a supervised educational activity",
          "Using an identifiable child story in a donor-facing publicity package",
          "Maintaining a care note needed for the immediate service episode"
        ],
        correct: 2,
        explanation: "The guidance repeatedly separates direct care or safety operations from donor-facing storytelling or publicity uses."
      }
    ]
  },
  {
    number: 21,
    slug: "privacy-contact-grievances",
    shortTitle: "Privacy Contact and Grievances",
    pageTitle: "DPDP Quiz 21 - Privacy Contact and Grievances",
    eyebrow: "DPDP Quiz 21 | Privacy Contact and Grievances",
    heroTitle: "Privacy Contact and Grievances: Publish, Receive, and Respond",
    heroIntro: "This set focuses on the public-facing mechanics that make rights and grievance handling real for a Data Principal.",
    cardDescription: "Five questions on the privacy point of contact, website publication, rights routing, complaint readiness, and response expectations.",
    audience: "Privacy focal points, website owners, programme managers, and governance teams",
    focus: "Rule 9 publication, grievance workflow, and practical responsiveness",
    resultSummary: "This set reinforces that rights handling is not just an internal concept; people must be able to find a contact and receive timely responses.",
    topics: [
      { label: "Obligation Area", text: "Rule 9 contact publication and grievance handling workflow" },
      { label: "People Role", text: "Privacy contacts, web owners, and programme managers" },
      { label: "Focus", text: "Public contact details, request routing, and response discipline" }
    ],
    questions: [
      {
        module: "Rule 9",
        topic: "What to publish",
        text: "What does the source material say should be published on the website or app under the contact-information requirement?",
        options: [
          "The business contact information of the privacy point of contact or DPO, where applicable",
          "Only the name of the software vendor maintaining the platform",
          "Only a generic no-reply email address",
          "Only a donor-relations helpline"
        ],
        correct: 0,
        explanation: "The summary materials say the website or app should publish the business contact information of the designated privacy contact."
      },
      {
        module: "Rights workflow",
        topic: "Why publication matters",
        text: "Why is publishing a privacy contact operationally important in the repo's DPDP guidance?",
        options: [
          "Because people need a practical route to ask questions, exercise rights, or raise grievances",
          "Because it replaces the need for any internal workflow",
          "Because only public websites, not apps, ever process personal data",
          "Because it lets teams skip notice and consent design"
        ],
        correct: 0,
        explanation: "The materials connect the published contact point with real rights exercise and grievance handling."
      },
      {
        module: "Rights",
        topic: "Field intake",
        text: "A beneficiary raises a complaint verbally with a field worker rather than through email. What is the better handling pattern from the repo's guidance?",
        options: [
          "Ignore it until it arrives in writing",
          "Receive it respectfully, log it, and route it into the grievance process",
          "Ask the person to contact the donor instead",
          "Treat verbal complaints as outside DPDP scope"
        ],
        correct: 1,
        explanation: "The field and rights workflows emphasise logging and escalating requests or complaints even when they first arise verbally."
      },
      {
        module: "Compliance timeline",
        topic: "Readiness by date",
        text: "By when does the timeline guidance expect the privacy point of contact to be published as part of full readiness planning?",
        options: [
          "By the broader May 2027 compliance deadline, with preparation earlier",
          "Only after Piramal Foundation becomes an SDF",
          "Not until an international transfer restriction is issued",
          "Only when a donor insists on it"
        ],
        correct: 0,
        explanation: "The timeline links publication of the privacy point of contact to the overall readiness path toward full compliance, with earlier preparation encouraged."
      },
      {
        module: "Rule 14",
        topic: "Complaint exhaustion logic",
        text: "What does the source material say about how Data Principals generally approach the DPBI complaint route?",
        options: [
          "They should normally exhaust the organisation's grievance mechanism first",
          "They must never raise a concern internally",
          "They can complain only after a court order",
          "They can use DPBI only for children's-data cases"
        ],
        correct: 0,
        explanation: "The rights summary says Data Principals are expected to exhaust the organisation's grievance mechanism before approaching DPBI."
      }
    ]
  },
  {
    number: 22,
    slug: "final-readiness-check",
    shortTitle: "Final Readiness Check",
    pageTitle: "DPDP Quiz 22 - Final Readiness Check",
    eyebrow: "DPDP Quiz 22 | Final Readiness Check",
    heroTitle: "Final Readiness Check: Dates, Gaps, and Cross-Team Priorities",
    heroIntro: "This set closes the next queued block with a multi-angle readiness check spanning timeline planning, training, platform audits, and incident preparation.",
    cardDescription: "Five cross-functional questions on readiness targets, staff training, data inventory, breach protocols, and why early preparation matters.",
    audience: "Cross-functional implementation teams, governance leads, and programme managers",
    focus: "Timeline discipline, pre-deadline remediation, staff training, and readiness gaps",
    resultSummary: "This set reinforces the repo's core message: full compliance has a later hard deadline, but serious preparation should happen much earlier and across teams.",
    topics: [
      { label: "Difficulty Level", text: "Advanced cross-team readiness judgment" },
      { label: "Project Stage", text: "Gap assessment, remediation, and launch planning" },
      { label: "Focus", text: "Dates, inventories, training, breach preparation, and ownership" }
    ],
    questions: [
      {
        module: "Compliance timeline",
        topic: "Hard deadline",
        text: "According to the repo's allowed timeline sources, what should teams currently treat as the hard full-compliance deadline?",
        options: [
          "13 May 2027",
          "13 November 2025",
          "13 January 2026",
          "13 November 2026"
        ],
        correct: 0,
        explanation: "The timeline guidance says teams should keep 13 May 2027 as the confirmed hard deadline while preparing earlier."
      },
      {
        module: "Compliance timeline",
        topic: "Why train early",
        text: "Why do the readiness materials put staff training into the 2026 preparation window rather than waiting for final enforcement?",
        options: [
          "Because people need to know the rights, breach, and collection steps before the deadline",
          "Because training replaces the need for technical controls",
          "Because only HR has duties under DPDP",
          "Because training is required only for donor audits"
        ],
        correct: 0,
        explanation: "The timeline explicitly places staff training into the earlier readiness period because many obligations depend on routine behaviour, not just documents."
      },
      {
        module: "Audit checklist",
        topic: "Inventory before remediation",
        text: "Why do the source materials keep returning to data inventory and platform mapping as early tasks?",
        options: [
          "Because teams cannot fix control gaps until they know what data exists and where",
          "Because inventory is needed only for branding reports",
          "Because mapping removes the need for contracts",
          "Because the Act applies only to platforms with diagrams"
        ],
        correct: 0,
        explanation: "The readiness guidance treats inventory and mapping as foundational because the later controls depend on knowing systems, fields, and flows."
      },
      {
        module: "Breach SOP",
        topic: "Practice before crisis",
        text: "Why does the breach SOP recommend practice runs before the final compliance deadline?",
        options: [
          "Because real incident response depends on speed and coordination, not just reading the SOP after a breach occurs",
          "Because practice runs eliminate the need to notify anyone later",
          "Because simulations are required only for cloud vendors",
          "Because practice turns every breach into a low-severity event"
        ],
        correct: 0,
        explanation: "The breach SOP notes that practice is useful because the first hours of a real breach demand immediate coordinated action."
      },
      {
        module: "Compliance timeline",
        topic: "Preparation target meaning",
        text: "What is the best reading of the repo's repeated use of November 2026 as a preparation target?",
        options: [
          "It is a practical milestone for getting major controls and workflows in place before the hard deadline",
          "It means the Act stops mattering after that month",
          "It means every remaining gap becomes acceptable until 2027",
          "It applies only to privacy contacts and not to any other stream"
        ],
        correct: 0,
        explanation: "The timeline uses November 2026 as a pragmatic readiness milestone so teams are not waiting until the hard deadline to build core controls."
      }
    ]
  },
  {
    number: 23,
    slug: "platform-operations-controls",
    shortTitle: "Platform Operations Controls",
    pageTitle: "DPDP Quiz 23 - Platform Operations Controls",
    eyebrow: "DPDP Quiz 23 | Platform Operations Controls",
    heroTitle: "Platform Operations Controls: Logs, Devices, Tokens, and Escalation",
    heroIntro: "This next queued set shifts back to platform operations, focusing on the day-to-day controls developers and system owners need before privacy promises can be trusted in practice.",
    cardDescription: "Five platform-operations questions on log retention, ODK device hygiene, API token control, ABDM consent gaps, and first-response breach discipline.",
    audience: "Developers, BIDA platform owners, and IT operations teams",
    focus: "Audit logs, device controls, consent architecture gaps, and incident-first actions",
    resultSummary: "This set reinforces that DPDP readiness depends on practical controls: retained logs, cleaned devices, restricted tokens, scoped consent, and disciplined escalation.",
    topics: [
      { label: "People Role", text: "Developers, platform owners, and IT operations teams" },
      { label: "Platform Setting", text: "DHIS2, ODK, ABDM-linked workflows, and custom systems" },
      { label: "Focus", text: "Log retention, token hygiene, device handling, and breach response" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Audit-log retention",
        text: "A platform lead says application audit logs can be deleted after three months because storage is expensive. What is the closer DPDP-aligned reading from the source pack?",
        options: [
          "That is acceptable if backups are kept somewhere else",
          "Logs connected to personal-data processing should be retained for at least one year",
          "Only financial systems need log retention at all",
          "Logs can be removed early if no breach has happened yet"
        ],
        correct: 1,
        explanation: "The act summary and developer guidance both point to Rule 6 and the expectation that logs tied to personal-data processing are retained for a minimum of one year."
      },
      {
        module: "Audit checklist",
        topic: "Synced ODK forms",
        text: "After a field phone successfully syncs beneficiary forms to ODK Central, which control question from the checklist matters most for reducing avoidable local exposure?",
        options: [
          "Whether old forms containing personal data are deleted from the device after sync",
          "Whether the wallpaper uses the programme logo",
          "Whether the phone has two messaging apps installed",
          "Whether the same form can be printed in colour"
        ],
        correct: 0,
        explanation: "The ODK checklist explicitly asks whether forms containing personal data are deleted from devices after successful sync so extra local copies do not linger."
      },
      {
        module: "Audit checklist",
        topic: "API tokens",
        text: "Why does the DHIS2-specific checklist care about rotating API keys or tokens and logging API calls?",
        options: [
          "Because those controls help limit silent misuse and show who accessed data programmatically",
          "Because token rotation is required only for social-media integrations",
          "Because API calls stop counting as processing once they are automated",
          "Because rotation removes the need for role-based access control"
        ],
        correct: 0,
        explanation: "The platform checklist treats token rotation and API-call logging as part of access control and traceability for personal-data access through system integrations."
      },
      {
        module: "Role guidance",
        topic: "ABDM versus DPDP notice",
        text: "A team assumes ABDM consent by itself automatically covers every later health-data use in its programme workflow. Based on the developer guidance, what is the safer interpretation?",
        options: [
          "ABDM consent should be treated as complementary, and extra DPDP-specific consent may still be needed for processing beyond that health-record sharing context",
          "ABDM consent makes Rule 3 notice requirements irrelevant for every case",
          "ABDM consent allows unlimited donor reporting with identified records",
          "ABDM consent matters only if the programme never stores data digitally"
        ],
        correct: 0,
        explanation: "The role guidance says ABDM consent architecture predates the DPDP Rules and may need an added DPDP-specific layer where processing goes beyond the original health-record sharing context."
      },
      {
        module: "Breach SOP",
        topic: "First move in a compromise",
        text: "A developer notices signs that a dashboard database account was misused overnight. Before trying to clean up the system, what does the breach SOP prioritise first?",
        options: [
          "Preserve the logs and isolate the affected system before remediation changes erase evidence",
          "Quietly reset the password and avoid creating incident records",
          "Wait for a full root-cause analysis before telling IT governance",
          "Delete suspicious entries so the export list looks normal again"
        ],
        correct: 0,
        explanation: "The breach SOP is explicit that teams should preserve logs and isolate the affected system first, because evidence can be lost if remediation starts before documentation."
      }
    ]
  },
  {
    number: 24,
    slug: "readiness-timeline",
    shortTitle: "Readiness Timeline",
    pageTitle: "DPDP Quiz 24 - Readiness Timeline",
    eyebrow: "DPDP Quiz 24 | Readiness Timeline",
    heroTitle: "Readiness Timeline: What Must Happen Now, by November 2026, and by May 2027",
    heroIntro: "This queued set shifts from platform controls to rollout planning. It focuses on the DPDP compliance calendar, what is already in force, and what programme and governance teams should sequence next.",
    cardDescription: "Five rollout-planning questions on live Phase I obligations, Consent Manager timing, the May 2027 deadline, readiness sequencing, and privacy-contact publication.",
    audience: "Programme managers, IT governance leads, BIDA reviewers, and readiness coordinators",
    focus: "Rollout phases, deadline sequencing, grievance readiness, and privacy-governance milestones",
    resultSummary: "This set reinforces that DPDP planning is a staged programme: complaint readiness now, build-out through 2026, and full operational compliance by May 2027.",
    topics: [
      { label: "Project Stage", text: "Readiness planning across immediate, November 2026, and May 2027 milestones" },
      { label: "Difficulty", text: "Intermediate governance and rollout judgment for teams sequencing compliance work" },
      { label: "Focus", text: "Phase triggers, preparation priorities, and ownership of published privacy contacts" }
    ],
    questions: [
      {
        module: "Compliance timeline",
        topic: "What is already live",
        text: "A programme lead says DPDP can be ignored until May 2027 because that is the full compliance deadline. Which response best fits the compliance timeline note?",
        options: [
          "That is correct because nothing is enforceable before May 2027",
          "Only children's-data rules apply before May 2027",
          "That is incorrect because the DPBI and grievance complaint pathway are already operational from Phase I",
          "That is correct unless the programme uses a digital platform"
        ],
        correct: 2,
        explanation: "The timeline note says Phase I began on 13 November 2025, so the DPBI is already constituted and complaints can already arise even though the full compliance pack lands later."
      },
      {
        module: "Compliance timeline",
        topic: "Consent Manager date",
        text: "What is the significance of 13 November 2026 in the DPDP rollout plan used in the source pack?",
        options: [
          "It is the hard deadline for every Rule 3 to Rule 16 obligation",
          "It is when the Consent Manager framework becomes active under Phase II",
          "It is when cross-border transfers stop entirely",
          "It is when Piramal Foundation automatically becomes a Significant Data Fiduciary"
        ],
        correct: 1,
        explanation: "The compliance-timeline reference marks 13 November 2026 as Phase II, when the Consent Manager framework becomes active."
      },
      {
        module: "Compliance timeline",
        topic: "Hard planning date",
        text: "Stakeholder discussion suggested accelerating the compliance deadline to November 2026. Until a new gazette changes the rule, what planning stance does the source pack recommend?",
        options: [
          "Treat November 2026 as the legal deadline and ignore May 2027",
          "Assume the deadline is undecided and pause all preparation",
          "Plan for May 13 2027 as the hard deadline while using November 2026 as the readiness target",
          "Wait for a donor instruction before scheduling any DPDP work"
        ],
        correct: 2,
        explanation: "The timeline note is explicit: the acceleration idea was not confirmed by gazette notification, so teams should plan for 13 May 2027 as the hard deadline and use November 2026 as the preparation target."
      },
      {
        module: "Compliance timeline",
        topic: "Q3 2026 priority",
        text: "A team can fund only one readiness activity this quarter. Which option most closely matches the timeline's 'start now' priorities for 2026?",
        options: [
          "Launch a public donor microsite before documenting data flows",
          "Begin data inventory and platform audit work across systems handling beneficiary data",
          "Delay internal mapping until after the Consent Manager framework goes live",
          "Rewrite every consent form first and leave platform review for 2027"
        ],
        correct: 1,
        explanation: "The compliance timeline marks data inventory and platform audit as start-now items feeding the wider readiness programme, rather than work to postpone until the end."
      },
      {
        module: "Act and rules summary",
        topic: "Privacy contact",
        text: "By the full-compliance stage, what does Rule 9 require Piramal Foundation to publish on its website or app?",
        options: [
          "The names of all staff who ever processed personal data",
          "Business contact information for the privacy point of contact or DPO, as applicable",
          "The internal passwords used by grievance handlers",
          "A public list of every rights request ever received"
        ],
        correct: 1,
        explanation: "The act-and-rules summary says Rule 9 requires business contact information for the DPO if one exists, or otherwise a designated privacy point of contact who can answer questions about processing."
      }
    ]
  },
  {
    number: 25,
    slug: "program-officer-rights-desk",
    shortTitle: "Program Officer Rights Desk",
    pageTitle: "DPDP Quiz 25 - Program Officer Rights Desk",
    eyebrow: "DPDP Quiz 25 | Program Officer Rights Desk",
    heroTitle: "Program Officer Rights Desk: Access, Correction, Erasure, and Escalation",
    heroIntro: "This queued set moves from rollout planning into frontline rights handling. It focuses on the Program Officer's job when beneficiaries ask what data is held, request corrections, seek erasure, or want to escalate a grievance.",
    cardDescription: "Five rights-handling questions on logging requests, correcting MIS data, retention-based limits on erasure, the 90-day response window, and the DPBI escalation path.",
    audience: "Program Officers, implementors, grievance handlers, and privacy contacts",
    focus: "Rights workflow, escalation discipline, record correction, erasure limits, and grievance response timing",
    resultSummary: "This set reinforces that rights handling is operational work: log the request, check the actual record, correct what is wrong, escalate hard cases, and respond within the defined window.",
    topics: [
      { label: "People Role", text: "Program Officers, implementors, grievance handlers, and privacy contacts" },
      { label: "Project Stage", text: "Live rights-request intake, record review, correction, and grievance follow-through" },
      { label: "Focus", text: "Access requests, correction, erasure, nomination, and DPBI escalation conditions" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Access request intake",
        text: "A beneficiary says, \"What data do you have on me?\" According to the role guidance, what should a Program Officer do first?",
        options: [
          "Log the request, route it to the supervisor or privacy contact, and provide a record-based summary rather than guessing",
          "Answer from memory on the spot so the person does not have to wait",
          "Refuse to respond because only the DPBI can ask for record details",
          "Ask the beneficiary to come back after the next audit cycle"
        ],
        correct: 0,
        explanation: "The role guidance says staff should log the request, refer it through the rights workflow, and use the actual record for the response rather than guessing."
      },
      {
        module: "Role guidance",
        topic: "Correction workflow",
        text: "A beneficiary points out that her village name is wrong in the MIS. Which response is closest to the source guidance?",
        options: [
          "Leave it unchanged until the next annual review",
          "Correct the MIS entry, document the correction, and inform the beneficiary that it has been done",
          "Delete the full record because any mistake makes the whole file invalid",
          "Tell her corrections are allowed only if she submits a court affidavit"
        ],
        correct: 1,
        explanation: "The role guidance is explicit that inaccurate information should be corrected in the MIS, the correction should be documented, and the beneficiary should be informed."
      },
      {
        module: "Act and rules summary",
        topic: "Erasure limit",
        text: "A TB-program beneficiary asks for all her records to be deleted immediately. What is the most defensible DPDP-aligned response from the source pack?",
        options: [
          "Delete everything at once because erasure must always be immediate",
          "Reject the request automatically because DPDP never allows erasure",
          "Log and escalate the request, because data can be erased unless retention is legally required",
          "Ignore the request unless it comes by email to the DPBI"
        ],
        correct: 2,
        explanation: "The source materials say erasure requests should be logged and escalated. Data can be erased unless there is a legal retention requirement, such as programme records that must be kept by law."
      },
      {
        module: "Consent templates",
        topic: "Response window tracking",
        text: "In the rights-request tracking template, how should the response due date be set?",
        options: [
          "Exactly 30 days from the request date",
          "Only after the next monthly programme review",
          "Request date plus 90 days maximum",
          "Whenever the beneficiary next visits the field office"
        ],
        correct: 2,
        explanation: "The rights-request record template states that the response due date should be set as the request date plus the maximum 90-day response window."
      },
      {
        module: "Act and rules summary",
        topic: "Escalation beyond the organisation",
        text: "When can a beneficiary normally approach the DPBI about a grievance, according to the allowed sources?",
        options: [
          "Immediately after making the request to any field worker",
          "Only after a criminal complaint has been filed",
          "After the organisation's grievance mechanism has been exhausted",
          "Only when the matter involves children's data"
        ],
        correct: 2,
        explanation: "The act summary states that Data Principals generally need to exhaust the organisation's grievance redressal mechanism before approaching the DPBI."
      }
    ]
  },
  {
    number: 26,
    slug: "cross-border-donor-sharing",
    shortTitle: "Cross-Border Donor Sharing",
    pageTitle: "DPDP Quiz 26 - Cross-Border Donor Sharing",
    eyebrow: "DPDP Quiz 26 | Cross-Border Donor Sharing",
    heroTitle: "Cross-Border Donor Sharing: Transfers, Agreements, and Safe Reporting",
    heroIntro: "This queued set moves from frontline rights handling into international data sharing. It focuses on what BI and programme teams should check before sending beneficiary-linked information to overseas donors, evaluators, or cloud services.",
    cardDescription: "Five transfer questions on the negative-list rule, donor datasets, anonymisation limits, partner agreements, and when aggregate reporting is the safer choice.",
    audience: "BI analysts, donor-reporting teams, programme managers, and privacy reviewers",
    focus: "Cross-border transfer judgment, partner agreements, anonymisation discipline, and safe external reporting",
    resultSummary: "This set reinforces that cross-border sharing is not banned by default, but it still requires purpose discipline, minimisation, contracts, and a preference for aggregated outputs when possible.",
    topics: [
      { label: "Obligation Area", text: "Cross-border transfers, partner sharing checks, and donor-reporting safeguards" },
      { label: "Difficulty", text: "Advanced judgment for BI, reporting, and governance teams handling external disclosures" },
      { label: "Focus", text: "Negative-list status, DPA coverage, anonymisation limits, and safer reporting choices" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Transfer baseline",
        text: "A donor asks whether DPDP blocks all transfers of beneficiary data to servers outside India. Which answer best matches the allowed sources?",
        options: [
          "Yes, all international transfers are prohibited until MeitY publishes an approval list",
          "No. Transfers are currently allowed unless the government restricts a country or entity under the negative-list approach",
          "Yes, but only for NGOs working in health programmes",
          "No approval is ever needed because cross-border sharing is outside DPDP"
        ],
        correct: 1,
        explanation: "The act-and-rules summary says DPDP follows a negative-list model: cross-border transfers are permitted unless the government restricts a specific country or entity."
      },
      {
        module: "Role guidance",
        topic: "First check before donor sharing",
        text: "Before sending an individual-level beneficiary dataset to an international donor, what should the BI team check first according to the role guidance?",
        options: [
          "Whether the original consent notice covered sharing for that purpose",
          "Whether the donor promises to delete the file after reading it",
          "Whether the donor prefers Excel over CSV",
          "Whether the report deadline is within the same month"
        ],
        correct: 0,
        explanation: "The BI role guidance lists the first question as whether the original consent notice covered sharing with that partner or for that purpose."
      },
      {
        module: "Role guidance",
        topic: "Pseudonymisation limit",
        text: "A dataset replaces names with beneficiary ID numbers, but the team can still map those IDs back to people internally. How should this dataset be treated?",
        options: [
          "As fully anonymous data that can be shared freely",
          "As personal data, because pseudonymisation does not remove re-identification risk",
          "As exempt from DPDP once names are removed",
          "As outside scope only if it is sent to a research partner"
        ],
        correct: 1,
        explanation: "The BI guidance is explicit that pseudonymisation is not anonymisation. If the IDs can be linked back to people, the data remains personal data."
      },
      {
        module: "Role guidance",
        topic: "Agreement gap",
        text: "A global evaluation partner wants row-level records, but there is no data sharing agreement in place yet. What is the safest DPDP-aligned next step from the source pack?",
        options: [
          "Share the file if the partner says it is urgent",
          "Share only after legal review and a proper sharing or processing agreement is in place",
          "Upload the file to a shared drive first and negotiate the agreement later",
          "Send the data if the partner promises not to publish names"
        ],
        correct: 1,
        explanation: "The BI role guidance says do not share individual-level data with an external partner without consent coverage and a data sharing or processing agreement; legal review is required when those checks fail."
      },
      {
        module: "Role guidance",
        topic: "Safer donor reporting",
        text: "Which donor-reporting option is described in the allowed sources as the lower-risk default when the programme goal can be met without personal records?",
        options: [
          "Case studies with full names and village details",
          "Before-and-after photographs without a media consent record",
          "Aggregate district or programme-level reporting",
          "A raw line list containing phone numbers and health status"
        ],
        correct: 2,
        explanation: "The donor-reporting guidance says aggregate or anonymised reporting is the lower-risk path and should be preferred when it meets the reporting purpose."
      }
    ]
  },
  {
    number: 27,
    slug: "beginner-readiness-calendar",
    shortTitle: "Beginner Readiness Calendar",
    pageTitle: "DPDP Quiz 27 - Beginner Readiness Calendar",
    eyebrow: "DPDP Quiz 27 | Beginner Readiness Calendar",
    heroTitle: "Beginner Readiness Calendar: What Must Happen Now, By November 2026, and By May 2027",
    heroIntro: "This queued set shifts into a beginner timeline view. It checks whether teams can place the main DPDP obligations in the right phase and identify which readiness work should already be underway.",
    cardDescription: "Five timeline questions on the live phases, the November 2026 readiness target, May 2027 full compliance, and priority actions that cannot be postponed.",
    audience: "New programme staff, team leads, coordinators, and anyone building their first DPDP roadmap",
    focus: "Timeline sequencing, practical preparation targets, and distinguishing current duties from full-enforcement duties",
    resultSummary: "This set reinforces that DPDP is already operational, that November 2026 is the practical readiness milestone, and that May 2027 remains the hard full-compliance deadline in the source pack.",
    topics: [
      { label: "Project Stage", text: "Roadmap and readiness sequencing across Phase I, II, and III" },
      { label: "Difficulty", text: "Beginner-friendly timeline and obligation mapping" },
      { label: "Focus", text: "What is live now, what should be prepared by November 2026, and what becomes enforceable by May 2027" }
    ],
    questions: [
      {
        module: "Compliance timeline",
        topic: "Current phase",
        text: "According to the allowed timeline source, what changed immediately on 13 November 2025?",
        options: [
          "All notice, consent, and children's-data rules became fully enforceable",
          "The Data Protection Board of India became operational and grievance complaints became possible",
          "Cross-border transfers were frozen until a country list was published",
          "Every NGO had to appoint a full-time Data Protection Officer"
        ],
        correct: 1,
        explanation: "The compliance timeline says Phase I began on 13 November 2025, when the DPBI became operational and grievance complaints became live."
      },
      {
        module: "Compliance timeline",
        topic: "Preparation target",
        text: "What does the source pack treat as the prudent readiness target even though full enforcement is later?",
        options: [
          "13 November 2026",
          "31 March 2026",
          "1 January 2027",
          "13 November 2025"
        ],
        correct: 0,
        explanation: "The timeline note says Piramal Foundation should treat 13 November 2026 as the preparation target even though the hard full-compliance deadline remains May 2027."
      },
      {
        module: "Compliance timeline",
        topic: "Full compliance date",
        text: "By what date does the source material tell teams to treat full DPDP compliance as mandatory unless the gazette changes?",
        options: [
          "13 May 2027",
          "13 November 2026",
          "31 December 2027",
          "13 May 2026"
        ],
        correct: 0,
        explanation: "The compliance timeline explicitly says to plan for 13 May 2027 as the hard full-compliance deadline unless a later gazette changes it."
      },
      {
        module: "Compliance timeline",
        topic: "Q3 2026 priority",
        text: "Which of these is listed as a Q3 2026 preparation action rather than something to leave until the final deadline month?",
        options: [
          "Drafting consent notice templates",
          "Waiting for a breach to happen before defining a response path",
          "Postponing privacy-contact publication until after May 2027",
          "Deferring all staff training until the final week"
        ],
        correct: 0,
        explanation: "The timeline lists consent notice drafting as a Q3 2026 action alongside grievance documentation, privacy-contact publication, and staff training."
      },
      {
        module: "Compliance timeline",
        topic: "Programme action now",
        text: "A DHIS2 owner asks what should start immediately under the timeline guidance. Which answer fits the source pack best?",
        options: [
          "A platform audit and review of inactive accounts should start now",
          "Nothing should begin until the restricted-country list is notified",
          "Only child-consent processes matter before May 2027",
          "The team should stop using all digital systems until the rules mature"
        ],
        correct: 0,
        explanation: "The timeline guidance says data inventory, platform audit, and related access-control work should start now rather than wait for the full deadline."
      }
    ]
  },
  {
    number: 28,
    slug: "developer-audit-log-controls",
    shortTitle: "Developer Audit Log Controls",
    pageTitle: "DPDP Quiz 28 - Developer Audit Log Controls",
    eyebrow: "DPDP Quiz 28 | Developer Audit Log Controls",
    heroTitle: "Developer Audit Log Controls: RBAC, Logging, and Release Readiness",
    heroIntro: "This developer-focused set stays inside platform obligations. It tests whether engineering and IT teams can spot the non-negotiable DPDP controls that make privacy and incident response workable in real systems.",
    cardDescription: "Five developer questions on 1-year log retention, RBAC, encrypted backups, export logging, and why inactive accounts are a real DPDP risk.",
    audience: "Developers, DHIS2 and MIS administrators, platform owners, and IT governance reviewers",
    focus: "Security safeguards, auditability, access control, and privacy-by-design checks before release",
    resultSummary: "This set reinforces that developers are expected to build logging, RBAC, backup, and vendor-control mechanisms into the platform instead of treating DPDP as a later documentation exercise.",
    topics: [
      { label: "People Role", text: "Developer and platform-owner responsibilities under Rule 6 style controls" },
      { label: "Difficulty", text: "Intermediate platform-control judgment for technical teams" },
      { label: "Focus", text: "Logs, exports, backups, inactive accounts, and least-privilege analytics access" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Least privilege",
        text: "In the developer quick card, what is the expected default for analysts using dashboard views with beneficiary-linked data?",
        options: [
          "They should see aggregated data unless row-level access is explicitly authorised",
          "They should automatically receive all records so they can troubleshoot faster",
          "They should get full exports once they sign a confidentiality email",
          "They should use shared admin accounts to avoid access delays"
        ],
        correct: 0,
        explanation: "The developer guidance says analysts should see aggregated data unless they are explicitly authorised for individual-level access."
      },
      {
        module: "Act and rules summary",
        topic: "Log retention",
        text: "What minimum retention period does the source pack require for logs and personal data used for ongoing processing safeguards?",
        options: [
          "30 days",
          "90 days",
          "1 year",
          "3 years in every case"
        ],
        correct: 2,
        explanation: "The act summary states that logs and personal data needed for continued processing safeguards must be retained for a minimum of one year."
      },
      {
        module: "Data audit checklist",
        topic: "Export monitoring",
        text: "A custom MIS allows CSV downloads of beneficiary-level records, but nobody can tell who exported what. In the checklist, what is the missing control?",
        options: [
          "Bulk export logging and restriction to authorised roles",
          "A brighter dashboard colour palette",
          "A donor-facing consent manager account",
          "A rule that exports are allowed only on Fridays"
        ],
        correct: 0,
        explanation: "The custom MIS checklist asks whether bulk data exports are logged and restricted, making export monitoring a specific DPDP readiness control."
      },
      {
        module: "Role guidance",
        topic: "Inactive accounts",
        text: "Why do the developer notes call inactive DHIS2 accounts a DPDP problem rather than just a housekeeping issue?",
        options: [
          "Because unused accounts weaken access control and increase unauthorised access risk",
          "Because inactive accounts automatically delete audit logs",
          "Because DPDP allows only 100 total accounts in a platform",
          "Because deactivation is required only for significant data fiduciaries"
        ],
        correct: 0,
        explanation: "The developer guidance flags inactive accounts as a security risk because they undermine access control, which is part of the required safeguards."
      },
      {
        module: "Data audit checklist",
        topic: "Backups",
        text: "A team says it takes backups but has never checked whether they can be restored. How would the audit checklist treat that position?",
        options: [
          "As incomplete, because backups should also be tested for restorability",
          "As fully compliant once a backup folder exists",
          "As irrelevant because DPDP mentions only encryption",
          "As acceptable if the platform is hosted in India"
        ],
        correct: 0,
        explanation: "The general audit checklist asks both whether a backup process exists and whether those backups are tested for restorability."
      }
    ]
  },
  {
    number: 29,
    slug: "privacy-contact-grievance-channel",
    shortTitle: "Privacy Contact Grievance Channel",
    pageTitle: "DPDP Quiz 29 - Privacy Contact Grievance Channel",
    eyebrow: "DPDP Quiz 29 | Privacy Contact Grievance Channel",
    heroTitle: "Privacy Contact Grievance Channel: Publishing the Contact Point and Handling Complaints",
    heroIntro: "This set focuses on a practical obligation teams often postpone: publishing a real privacy contact and running a grievance mechanism that people can actually use before they escalate further.",
    cardDescription: "Five obligation questions on the website contact point, grievance handling, the 90-day response ceiling, and why channel design matters operationally.",
    audience: "Programme leads, operations teams, web owners, and privacy coordinators",
    focus: "Rule 9 contact publication, grievance workflow design, and beneficiary-facing accountability",
    resultSummary: "This set reinforces that the privacy contact and grievance path are not optional back-office extras; they are part of the published public interface required by the source materials.",
    topics: [
      { label: "Obligation Area", text: "Contact publication, rights intake, and grievance redressal operations" },
      { label: "Difficulty", text: "Beginner to intermediate operational compliance" },
      { label: "Focus", text: "Published contacts, 90-day handling, and getting complaints into the right workflow" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Website requirement",
        text: "What does Rule 9 require Piramal Foundation to publish on its website or app according to the source pack?",
        options: [
          "The business contact information of the designated privacy point of contact",
          "Only a generic social media handle",
          "A public copy of every beneficiary record",
          "The names of all field staff who collect data"
        ],
        correct: 0,
        explanation: "The act-and-rules summary says the website or app should publish the business contact information of the designated privacy contact."
      },
      {
        module: "Compliance timeline",
        topic: "Readiness milestone",
        text: "In the timeline guidance, when should publication of the privacy point of contact be targeted as part of readiness work?",
        options: [
          "Q3 2026",
          "Only after the first data breach",
          "After cross-border restrictions are notified",
          "No earlier than May 2028"
        ],
        correct: 0,
        explanation: "The compliance timeline lists publication of the privacy point of contact as a Q3 2026 readiness action."
      },
      {
        module: "Act and rules summary",
        topic: "Grievance response ceiling",
        text: "Once a grievance is raised through the organisation's mechanism, what maximum response window do the allowed sources give?",
        options: [
          "7 days",
          "30 days",
          "90 days",
          "180 days"
        ],
        correct: 2,
        explanation: "The act summary says grievances should be responded to within a maximum of 90 days."
      },
      {
        module: "Role guidance",
        topic: "Complaint intake",
        text: "A beneficiary says, \"I don't remember agreeing to this.\" What is the closest source-aligned first response from programme staff?",
        options: [
          "Acknowledge the concern calmly and refer the person to the privacy contact or rights workflow",
          "Tell them consent challenges are invalid after one week",
          "Refuse to discuss the matter until they quote the law section",
          "Ask them to raise it only on the DPBI portal"
        ],
        correct: 0,
        explanation: "The Implementor / Program Officer guidance says staff should acknowledge the concern calmly, explain that rights can be exercised, and refer the person into the proper workflow."
      },
      {
        module: "Act and rules summary",
        topic: "Escalation sequence",
        text: "Why does the source pack treat the published grievance channel as especially important before a DPBI complaint?",
        options: [
          "Because people generally need to exhaust the organisation's grievance mechanism before going to DPBI",
          "Because DPBI accepts only complaints sent by the organisation first",
          "Because the channel replaces the need for any record-keeping",
          "Because published contacts remove the need to answer access requests"
        ],
        correct: 0,
        explanation: "The source material says Data Principals generally need to exhaust the organisation's grievance mechanism before approaching the DPBI."
      }
    ]
  },
  {
    number: 30,
    slug: "karuna-child-health-exemptions",
    shortTitle: "Karuna Child Health Exemptions",
    pageTitle: "DPDP Quiz 30 - Karuna Child Health Exemptions",
    eyebrow: "DPDP Quiz 30 | Karuna Child Health Exemptions",
    heroTitle: "Karuna Child Health Exemptions: Care Activities, Consent Boundaries, and Safe Escalation",
    heroIntro: "This health-outreach set moves back to child and camp scenarios. It checks whether Karuna Fellows can tell the difference between care-related processing that fits the exemption and extra uses that still need parental consent.",
    cardDescription: "Five child-health questions on care exemptions, camp photography, verbal explanation, distress handling, and when programme databases need separate consent coverage.",
    audience: "Karuna Fellows, camp coordinators, MCH teams, and supervisors",
    focus: "Children's data, care-vs-non-care boundaries, and low-literacy field handling",
    resultSummary: "This set reinforces that child-health processing for care can fit the exemption, but photography, donor use, and broader programme systems still need explicit consent discipline.",
    topics: [
      { label: "Location", text: "Maternal and child health camps and village outreach settings" },
      { label: "Difficulty", text: "Intermediate field judgment for health teams" },
      { label: "Focus", text: "What care processing can proceed, what still needs consent, and how to respond when families are uneasy" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Care exemption",
        text: "At a nutrition camp, a Karuna Fellow weighs a child and records MUAC to guide care. According to the source pack, why can this happen without separate parental consent for that care step?",
        options: [
          "Because child health processing for providing care can fall within the healthcare exemption",
          "Because all data collected at camps is outside DPDP",
          "Because a field worker can always rely on oral community approval",
          "Because only photographs count as personal data for children"
        ],
        correct: 0,
        explanation: "The role guidance explains that health-service processing for a child can rely on the healthcare exemption when it is limited to providing care."
      },
      {
        module: "Role guidance",
        topic: "Beyond care",
        text: "The same team now wants to use the child's photo in a donor deck. What changes under the allowed sources?",
        options: [
          "Parental consent is needed because donor-use photography goes beyond care delivery",
          "Nothing changes because the camp visit already covered every later use",
          "The Fellow may post the image if the child's name is omitted",
          "Only the donor needs to approve the photo use"
        ],
        correct: 0,
        explanation: "The source pack draws a line between care processing and later uses like photography or donor reporting, which need consent."
      },
      {
        module: "Consent templates",
        topic: "Low-literacy handling",
        text: "When the parent cannot read the consent notice at a camp, what is the better source-aligned approach?",
        options: [
          "Read it aloud in the parent's language and document verbal agreement with a witness",
          "Skip the explanation because health work is urgent",
          "Collect a signature from any nearby volunteer instead",
          "Ask the parent to return later only if they can read English"
        ],
        correct: 0,
        explanation: "The verbal-consent template says the notice should be read aloud in plain language and the verbal agreement documented with a witness."
      },
      {
        module: "Role guidance",
        topic: "Distress response",
        text: "A family becomes visibly uncomfortable about entering camp details into a programme system. What does the Karuna guidance say to do first?",
        options: [
          "Stop, reassure them, and escalate rather than pushing through the collection",
          "Continue because camp data cannot be refused",
          "Delete every existing record immediately without review",
          "Tell them only the government can object to the entry"
        ],
        correct: 0,
        explanation: "The Karuna Fellow guidance says if a beneficiary or family member is distressed about data collection, staff should stop, reassure, and escalate."
      },
      {
        module: "Role guidance",
        topic: "Programme database boundary",
        text: "Why does the source pack treat entry into ODK or another programme monitoring system separately from the immediate care interaction?",
        options: [
          "Because programme monitoring and reporting should be covered by an enrolment consent notice even when care itself can rely on the exemption",
          "Because ODK entries are never personal data",
          "Because only paper records trigger DPDP duties",
          "Because health camps may not keep any digital records"
        ],
        correct: 0,
        explanation: "The Karuna guidance explains that while care may rely on the exemption, entry into programme systems should be covered by the enrolment consent notice."
      }
    ]
  },
  {
    number: 31,
    slug: "gandhi-fellow-media-boundaries",
    shortTitle: "Gandhi Fellow Media Boundaries",
    pageTitle: "DPDP Quiz 31 - Gandhi Fellow Media Boundaries",
    eyebrow: "DPDP Quiz 31 | Gandhi Fellow Media Boundaries",
    heroTitle: "Gandhi Fellow Media Boundaries: Surveys, Audio, and Photography with Real Consent",
    heroIntro: "This field-facing set focuses on collection behavior closest to the community. It checks whether Fellows can distinguish ordinary explanation from valid consent and avoid casual media habits that create privacy problems later.",
    cardDescription: "Five field questions on survey explanations, refusing optional fields, audio recording, child photography, and why private memories are still personal data if the person is identifiable.",
    audience: "Gandhi Fellows, community mobilisers, and field supervisors",
    focus: "Consent quality, respectful refusal handling, and media collection discipline in villages and events",
    resultSummary: "This set reinforces that community-facing staff must explain purpose clearly, accept selective refusal, and treat photos and recordings as personal data from the start.",
    topics: [
      { label: "People Role", text: "Gandhi Fellow consent and community-collection practices" },
      { label: "Difficulty", text: "Beginner to intermediate field judgment" },
      { label: "Focus", text: "Survey notice, optional fields, recordings, and child-photo boundaries" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Purpose explanation",
        text: "Before starting a household survey, which explanation is closest to what the Gandhi Fellow guidance expects?",
        options: [
          "Explain what information will be collected, why it is needed, and that the person can refuse",
          "Start the form first and explain only if the person asks later",
          "Say the survey is compulsory because the project is important",
          "Collect the details first and ask about consent during data cleaning"
        ],
        correct: 0,
        explanation: "The Gandhi Fellow quick card says staff should explain what data is being collected, why, and that the person can say no before collection begins."
      },
      {
        module: "Learning modules",
        topic: "Selective refusal",
        text: "A woman agrees to a maternal-health survey but does not want to disclose household income. What does the source pack suggest the Fellow should do?",
        options: [
          "Record income as declined and continue with the rest only if she still agrees",
          "End the full survey because partial responses are invalid",
          "Guess an income band from the house condition",
          "Tell her the programme requires every field"
        ],
        correct: 0,
        explanation: "The learning module example says optional information that a person declines should be left as declined rather than guessed or forced."
      },
      {
        module: "Role guidance",
        topic: "Audio recording",
        text: "A Fellow wants to record a village interview only for later note-taking. What is the safer source-aligned step before recording?",
        options: [
          "Explain the recording purpose and ask if the person agrees before starting",
          "Record silently because the file is only for internal use",
          "Send the phone to the supervisor first and record automatically",
          "Record first and ask for retroactive consent after the interview"
        ],
        correct: 0,
        explanation: "The Gandhi Fellow guidance says audio recording is processing personal data and should be explained before asking for agreement."
      },
      {
        module: "Role guidance",
        topic: "Child photography",
        text: "At a school event, a Fellow wants one close-up photo of an identifiable child for a programme update. Which answer best matches the allowed sources?",
        options: [
          "Parental consent is required before taking or using the identifiable photo",
          "It is allowed automatically because the event is educational",
          "It is allowed if the Fellow promises not to tag the child",
          "It is allowed only if another staff member also takes a copy"
        ],
        correct: 0,
        explanation: "The Gandhi Fellow guidance says photographing a child requires parental consent."
      },
      {
        module: "Role guidance",
        topic: "Personal-memory argument",
        text: "Why does the source pack still treat a beneficiary photo as personal data even if a Fellow says it is only for personal field memory?",
        options: [
          "Because an identifiable photograph is personal data regardless of the informal label given to it",
          "Because DPDP governs only images stored on social media",
          "Because the issue disappears if the photo stays on a private phone",
          "Because only donors are responsible for image consent"
        ],
        correct: 0,
        explanation: "The field guidance says an identifiable photograph is personal data, so informal personal-use language does not remove the privacy obligation."
      }
    ]
  },
  {
    number: 32,
    slug: "breach-first-six-hours",
    shortTitle: "Breach First Six Hours",
    pageTitle: "DPDP Quiz 32 - Breach First Six Hours",
    eyebrow: "DPDP Quiz 32 | Breach First Six Hours",
    heroTitle: "Breach First Six Hours: Contain, Notify, and Preserve Evidence",
    heroIntro: "This set moves into incident response. It tests whether teams can act inside the first six hours without waiting for a perfect investigation or accidentally destroying the evidence they need later.",
    cardDescription: "Five breach-response questions on the 72-hour clock, immediate containment, preserving logs, notifying affected people, and the first DPBI report.",
    audience: "Programme officers, IT teams, supervisors, and anyone who may discover a breach first",
    focus: "Initial incident handling, evidence preservation, and parallel notification duties",
    resultSummary: "This set reinforces that the clock starts on awareness, that evidence should be preserved before remedial tinkering, and that affected people and DPBI both have to hear quickly.",
    topics: [
      { label: "Project Stage", text: "Incident discovery and first-response handling" },
      { label: "Difficulty", text: "Intermediate operational incident judgment" },
      { label: "Focus", text: "Awareness trigger, containment, documentation, and parallel notifications" }
    ],
    questions: [
      {
        module: "Breach response SOP",
        topic: "Clock start",
        text: "Under the breach SOP, when does the 72-hour reporting clock begin?",
        options: [
          "When any person in Piramal Foundation becomes aware of the breach",
          "Only after legal counsel confirms the incident",
          "When the final root-cause analysis is signed",
          "Only once at least 100 people are known to be affected"
        ],
        correct: 0,
        explanation: "The breach SOP says the 72-hour deadline runs from when any person in Piramal Foundation becomes aware of the breach."
      },
      {
        module: "Breach response SOP",
        topic: "Wrong-recipient email",
        text: "A spreadsheet with beneficiary details is sent to the wrong external address. Which immediate step is explicitly listed in the SOP for this kind of physical or file-sharing breach?",
        options: [
          "Contact the recipient, request deletion, and document the response",
          "Delete the sent-mail record so the mistake is less visible",
          "Wait to see if the person opens it before recording anything",
          "Treat it as a non-breach if the recipient is outside the programme"
        ],
        correct: 0,
        explanation: "The SOP says that if a file was sent to the wrong recipient, staff should contact them, request deletion, and document the response."
      },
      {
        module: "Breach response SOP",
        topic: "System compromise",
        text: "An admin suspects unauthorised access to a platform. Before trying to fix the system, what does the SOP say should happen?",
        options: [
          "Preserve logs and evidence first, then proceed with containment",
          "Immediately wipe all recent logs to stop further risk",
          "Reset every password and ignore evidence collection",
          "Delay action until the exact attacker is identified"
        ],
        correct: 0,
        explanation: "The technical-breach SOP says logs should be preserved before remediation so the facts are not lost."
      },
      {
        module: "Breach response SOP",
        topic: "Affected individuals",
        text: "What is one required element of the notification to affected Data Principals under the source pack?",
        options: [
          "Likely consequences of the breach and the contact point for questions",
          "A full copy of the organisation's legal defence",
          "Only a promise that no breach will ever happen again",
          "The names of every internal employee involved"
        ],
        correct: 0,
        explanation: "The SOP lists required content for affected people, including what happened, likely consequences, mitigation steps, and contact details."
      },
      {
        module: "Breach response SOP",
        topic: "Initial DPBI report",
        text: "What belongs in the first DPBI notification according to the allowed breach SOP?",
        options: [
          "The nature, approximate extent, timing, location, and likely impact of the breach",
          "Only a final list of every remedial action taken over 30 days",
          "Only the name of the suspected individual who caused it",
          "No details until the 72-hour detailed report"
        ],
        correct: 0,
        explanation: "The SOP says the initial DPBI report should include the nature of the breach, approximate scope, timing, location, and likely impact."
      }
    ]
  },
  {
    number: 33,
    slug: "field-rights-request-desk",
    shortTitle: "Field Rights Request Desk",
    pageTitle: "DPDP Quiz 33 - Field Rights Request Desk",
    eyebrow: "DPDP Quiz 33 | Field Rights Request Desk",
    heroTitle: "Field Rights Request Desk: Logging, Routing, and Responding Without Guesswork",
    heroIntro: "This set returns to rights-handling but from the field desk angle. It checks whether teams can route access, correction, erasure, and grievance requests correctly instead of improvising from memory.",
    cardDescription: "Five rights-workflow questions on logging requests, record-based responses, correction tracking, lawful retention exceptions, and the request register.",
    audience: "Program Officers, block coordinators, helpline teams, and supervisors",
    focus: "Rights intake discipline, recordkeeping, and avoiding off-the-cuff answers",
    resultSummary: "This set reinforces that staff should log first, route through the rights mechanism, and respond from records rather than memory, especially where deletion interacts with legal retention duties.",
    topics: [
      { label: "People Role", text: "Program Officer and frontline rights-handling responsibilities" },
      { label: "Difficulty", text: "Intermediate workflow discipline for service teams" },
      { label: "Focus", text: "Access, correction, erasure, and request-register use" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Request register",
        text: "Which field appears in the rights-request tracking template so that teams do not lose the legal deadline?",
        options: [
          "A response due date calculated from the request date",
          "The beneficiary's political preference",
          "A donor approval signature",
          "A screenshot of the whole MIS export"
        ],
        correct: 0,
        explanation: "The rights-request record template includes a response due date so the case can be tracked against the maximum response window."
      },
      {
        module: "Role guidance",
        topic: "Access answer quality",
        text: "A beneficiary asks at the block office, \"Tell me exactly what you have on me.\" Why is answering from memory the wrong move under the source guidance?",
        options: [
          "Because staff should use the actual record and provide a record-based summary, not guess",
          "Because access requests must always be refused verbally",
          "Because only developers may ever view records",
          "Because the beneficiary must first bring two witnesses"
        ],
        correct: 0,
        explanation: "The Implementor guidance says staff should not guess; they should obtain the actual record and route the response properly."
      },
      {
        module: "Role guidance",
        topic: "Correction evidence",
        text: "After fixing a wrong village name in the MIS, what additional action does the source pack expect?",
        options: [
          "Document the correction and inform the beneficiary that it was done",
          "Erase the rest of the record to avoid future disputes",
          "Keep the fix secret until the annual audit",
          "Create a second duplicate record with the new village"
        ],
        correct: 0,
        explanation: "The role guidance says corrections should be documented and the beneficiary informed."
      },
      {
        module: "Act and rules summary",
        topic: "Erasure limit",
        text: "Which answer best reflects the source pack when someone asks for deletion of data that may also be tied to a legal retention duty?",
        options: [
          "The request should be logged and assessed, because data may be kept where retention is legally required",
          "Deletion must always happen instantly in every case",
          "Deletion is never allowed under DPDP",
          "The request should be ignored unless it comes through social media"
        ],
        correct: 0,
        explanation: "The source materials say erasure can be requested, but legal retention duties may limit whether the record can be deleted."
      },
      {
        module: "Learning modules",
        topic: "Sensitive phone request",
        text: "Why does the learning pack warn staff not to confirm detailed record contents casually over the phone in a sensitive complaint?",
        options: [
          "Because even confirming record status can itself create a confidentiality risk in sensitive cases",
          "Because phone calls are never allowed for any grievance intake",
          "Because the DPBI requires paper-only communication",
          "Because verbal complaints fall outside the rights process"
        ],
        correct: 0,
        explanation: "The learning module on the TB helpline scenario says staff should avoid casually confirming detailed record contents because that itself can create a data-protection risk."
      }
    ]
  },
  {
    number: 34,
    slug: "partner-sharing-checks",
    shortTitle: "Partner Sharing Checks",
    pageTitle: "DPDP Quiz 34 - Partner Sharing Checks",
    eyebrow: "DPDP Quiz 34 | Partner Sharing Checks",
    heroTitle: "Partner Sharing Checks: Scope, Agreements, and Safer Alternatives",
    heroIntro: "This set looks at ordinary partner requests before they become a problem. It focuses on what programme and BI teams should verify before sending identifiable data to evaluators, donors, state teams, or vendors.",
    cardDescription: "Five sharing questions on purpose coverage, processing agreements, anonymised alternatives, role clarity, and when escalation is required.",
    audience: "Program managers, BI teams, partnership staff, and IT governance reviewers",
    focus: "Data-sharing checks, legal coverage, and choosing aggregated outputs where they work",
    resultSummary: "This set reinforces that partner requests should be checked against consent scope, agreements, and minimisation before any identifiable file moves.",
    topics: [
      { label: "Obligation Area", text: "External sharing, role clarity, and agreement-based controls" },
      { label: "Difficulty", text: "Intermediate operational and governance judgment" },
      { label: "Focus", text: "Consent scope, DPA coverage, anonymisation, and escalation triggers" }
    ],
    questions: [
      {
        module: "Implementor / Program Officer guidance",
        topic: "State-partner request",
        text: "A programme partner asks for individual records outside the normal reporting flow. What is the safer first check from the allowed sources?",
        options: [
          "Check whether the original consent notice covered sharing for that partner or purpose",
          "Send the file first and formalise the purpose later",
          "Assume every government-linked request is automatically broad enough",
          "Replace names with initials and treat the issue as solved"
        ],
        correct: 0,
        explanation: "The role guidance says teams should first check whether the original consent notice covered that sharing purpose or partner."
      },
      {
        module: "Data audit checklist",
        topic: "Agreement control",
        text: "When the general platform checklist asks whether shared data has a Data Processing Agreement in place, what risk is it trying to control?",
        options: [
          "That external parties receive personal data without contractual security obligations",
          "That partners might request reports in PDF instead of Excel",
          "That staff might forget to use district abbreviations",
          "That the platform may have too many dashboard filters"
        ],
        correct: 0,
        explanation: "The checklist explicitly checks whether external sharing is backed by a Data Processing Agreement so security and processing duties are contractually covered."
      },
      {
        module: "Role guidance",
        topic: "Safer alternative",
        text: "If the reporting purpose can be met without identifiable records, what does the BI guidance prefer?",
        options: [
          "Aggregate or properly anonymised reporting",
          "A raw beneficiary line list with masked first names",
          "A screenshot of the entire database table",
          "A shared folder with all source exports"
        ],
        correct: 0,
        explanation: "The BI guidance says aggregate or anonymised reporting is the lower-risk default when it satisfies the purpose."
      },
      {
        module: "Data audit checklist",
        topic: "Role clarity",
        text: "Why does the Nikshay checklist ask whether Piramal Foundation's Data Processor role is formally documented?",
        options: [
          "Because role clarity affects the authority and conditions under which Nikshay data may be processed",
          "Because formal role notes automatically replace all contracts",
          "Because DPDP forbids government-platform access without a DPO",
          "Because documenting the role means consent is no longer relevant"
        ],
        correct: 0,
        explanation: "The Nikshay checklist ties role clarity to the legal basis and documented authority for processing government-platform data."
      },
      {
        module: "Role guidance",
        topic: "Escalation trigger",
        text: "When should a staff member escalate a partner's data request instead of deciding alone according to the source pack?",
        options: [
          "When the request falls outside normal programme scope or existing agreement coverage",
          "Only when the partner is based outside the district",
          "Only if the file contains more than 500 rows",
          "Only after the beneficiary complains"
        ],
        correct: 0,
        explanation: "The role guidance says out-of-scope partner or government data requests should be escalated rather than handled casually by frontline staff."
      }
    ]
  },
  {
    number: 35,
    slug: "retention-erasure-operations",
    shortTitle: "Retention Erasure Operations",
    pageTitle: "DPDP Quiz 35 - Retention Erasure Operations",
    eyebrow: "DPDP Quiz 35 | Retention Erasure Operations",
    heroTitle: "Retention Erasure Operations: Keeping What Is Needed and Deleting What Is Not",
    heroIntro: "This set moves into lifecycle management. It tests whether teams can separate genuine retention obligations from lazy record-hoarding and understand the procedural steps around erasure and notice.",
    cardDescription: "Five lifecycle questions on purpose completion, legal retention limits, 48-hour pre-erasure notice, local device copies, and documented retention policies.",
    audience: "Operations leads, MIS owners, programme teams, and governance reviewers",
    focus: "Retention policy discipline, erasure triggers, and reducing unnecessary lingering copies",
    resultSummary: "This set reinforces that records should not linger without purpose, that legal retention exceptions must be real and documented, and that systems need enforceable erasure processes.",
    topics: [
      { label: "Data Lifecycle", text: "Retention, erasure, and records that outlive their purpose" },
      { label: "Difficulty", text: "Intermediate operational data-lifecycle judgment" },
      { label: "Focus", text: "Purpose completion, pre-erasure notice, and technical deletion readiness" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Core erasure trigger",
        text: "According to the source pack, when should personal data generally be erased if no separate legal retention duty applies?",
        options: [
          "When consent is withdrawn or the specified purpose is no longer being served, whichever is earlier",
          "Only after three years in every programme",
          "Only after a beneficiary files a court petition",
          "Never, because archived records are always safer to keep"
        ],
        correct: 0,
        explanation: "The act-and-rules summary says personal data should be erased when consent is withdrawn or the specified purpose is no longer being served, unless law requires retention."
      },
      {
        module: "Act and rules summary",
        topic: "Pre-erasure notice",
        text: "What timing does the source material give for notifying a Data Principal before erasure?",
        options: [
          "At least 48 hours before erasure",
          "Within 24 hours after deletion",
          "Only at the end of the financial year",
          "Notice is never mentioned"
        ],
        correct: 0,
        explanation: "The act summary states that the Data Principal should be notified at least 48 hours before erasure."
      },
      {
        module: "Data audit checklist",
        topic: "System capability",
        text: "Why does the checklist ask whether individual records can actually be deleted on request?",
        options: [
          "Because rights compliance depends on technical controls, not just policy language",
          "Because deletion tools matter only for large e-commerce companies",
          "Because a paper policy alone satisfies Rule 8",
          "Because deleting one record automatically deletes audit logs too"
        ],
        correct: 0,
        explanation: "The audit checklist asks whether records can be deleted on request because erasure rights need real technical support."
      },
      {
        module: "Data audit checklist",
        topic: "Field-device copies",
        text: "In the ODK checklist, what is the DPDP concern if forms remain on devices long after they are synced?",
        options: [
          "Unnecessary local copies extend exposure and should be controlled by an offline-duration and deletion process",
          "Long local storage automatically changes the legal basis to deemed consent",
          "The data becomes anonymous after two weeks offline",
          "Device copies are outside audit scope once synced"
        ],
        correct: 0,
        explanation: "The ODK checklist asks about local storage duration and deletion of synced forms because lingering copies increase exposure."
      },
      {
        module: "Compliance timeline",
        topic: "Platform readiness",
        text: "Which of these is treated as part of readiness rather than something to improvise when a deletion request arrives?",
        options: [
          "Documented retention periods and an erasure policy",
          "A promise to clean old records if anyone notices them",
          "Waiting for the first audit finding before mapping data stores",
          "Leaving each platform owner to invent their own deadline later"
        ],
        correct: 0,
        explanation: "The timeline and audit materials both treat retention and erasure policy as proactive readiness work, not an ad hoc afterthought."
      }
    ]
  },
  {
    number: 36,
    slug: "advanced-research-exemption",
    shortTitle: "Advanced Research Exemption",
    pageTitle: "DPDP Quiz 36 - Advanced Research Exemption",
    eyebrow: "DPDP Quiz 36 | Advanced Research Exemption",
    heroTitle: "Advanced Research Exemption: Statistical Use, Anonymisation, and Decision Boundaries",
    heroIntro: "This advanced set closes the new block with BI and evaluation judgment. It tests whether teams can use the research or statistical pathway correctly without treating it as a blanket excuse for identifiable data sharing.",
    cardDescription: "Five advanced BI questions on Section 17(2)(b), decision-specific use, true anonymisation, secure statistical processing, and when exemptions do not remove governance duties.",
    audience: "BI analysts, evaluation partners, research teams, and data-governance leads",
    focus: "Research and statistical processing, anonymisation discipline, and limits of the exemption",
    resultSummary: "This set reinforces that the research exemption is narrow, depends on statistical or archival use, and does not excuse sloppy identifiable-data handling or decision-making about specific people.",
    topics: [
      { label: "Difficulty", text: "Advanced BI and evaluation judgment" },
      { label: "Obligation Area", text: "Research exemption, anonymisation, and accountable statistical processing" },
      { label: "Focus", text: "When Section 17-style relief can apply and what controls still matter" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Exemption condition",
        text: "According to the BI guidance, when is analysis most likely to fit the research or statistical exemption path?",
        options: [
          "When it is statistical or research work and is not used to make a decision about a specific individual",
          "Whenever the team prefers not to obtain consent",
          "Whenever the partner is a nonprofit organisation",
          "Whenever names are shortened to initials"
        ],
        correct: 0,
        explanation: "The BI guidance says the research or statistical pathway depends on the work being statistical in nature and not used for decisions about a specific Data Principal."
      },
      {
        module: "Role guidance",
        topic: "Anonymisation standard",
        text: "What is the key test for whether a dataset is truly anonymised under the source pack?",
        options: [
          "An individual cannot be re-identified directly or indirectly by any means",
          "Names have been replaced with serial numbers that the team can map back later",
          "The file contains more than 100 rows",
          "The dataset is stored by an external evaluator"
        ],
        correct: 0,
        explanation: "The BI guidance says true anonymisation means the individual cannot be re-identified directly or indirectly by any means."
      },
      {
        module: "Compliance timeline",
        topic: "Supporting rule",
        text: "Which compliance-timeline line explicitly calls out the need to document research or statistical exemption processes?",
        options: [
          "The Rule 16 line that says research or statistical exemption processes should follow the 2nd Schedule standards",
          "The Rule 9 line on publishing the privacy contact",
          "The Rule 10 line on child-consent verification",
          "The Rule 7 line on the initial breach notice"
        ],
        correct: 0,
        explanation: "The timeline lists a Rule 16 obligation to document research or statistical exemption processing using the 2nd Schedule standards."
      },
      {
        module: "Role guidance",
        topic: "Decision boundary",
        text: "A BI team uses a supposedly research dataset to decide which named beneficiaries will lose support next month. Why is that a problem under the allowed sources?",
        options: [
          "Because the exemption path is not for data used to make decisions specific to identifiable individuals",
          "Because statistical work is allowed only for international partners",
          "Because beneficiary decisions are fine as long as the file stays inside one department",
          "Because the only issue is whether the dashboard is encrypted"
        ],
        correct: 0,
        explanation: "The BI guidance says the research or statistical pathway does not apply when the processing is used to make a decision about a specific individual."
      },
      {
        module: "Role guidance",
        topic: "Residual controls",
        text: "Even when a statistical workflow may qualify for the exemption, what discipline does the source pack still expect?",
        options: [
          "Lawful, minimal, secure, and accountable processing rather than relaxed handling",
          "No contracts or safeguards because the exemption cancels them",
          "Unrestricted sharing with any evaluator who asks",
          "Permanent storage of every raw source file for convenience"
        ],
        correct: 0,
        explanation: "The BI guidance ties the exemption to accountable, minimal, and secure processing rather than treating it as a free pass."
      }
    ]
  },
  {
    number: 37,
    slug: "implementor-consent-records",
    shortTitle: "Implementor Consent Records",
    pageTitle: "DPDP Quiz 37 - Implementor Consent Records",
    eyebrow: "DPDP Quiz 37 | Implementor Consent Records",
    heroTitle: "Implementor Consent Records: Proving Notice, Choice, and Scope in the Field",
    heroIntro: "This next queued set moves back to frontline programme practice. It tests whether implementors can document consent properly, handle partial refusal calmly, and preserve evidence that the notice actually matched the data use.",
    cardDescription: "Five implementor-focused questions on verbal consent records, partial refusal, burden of proof, named sharing recipients, and documenting deemed-consent use correctly.",
    audience: "Program Officers, implementors, field coordinators, and enrolment reviewers",
    focus: "Consent documentation, evidence quality, notice scope, and disciplined field recording",
    resultSummary: "This set reinforces that good consent handling is not just saying the right words in the field. Teams need records that show what was explained, what the person agreed to, and when a different legal basis is actually being used.",
    topics: [
      { label: "People Role", text: "Implementor and Program Officer consent-handling judgment" },
      { label: "Difficulty", text: "Beginner to intermediate field documentation practice" },
      { label: "Focus", text: "Verbal records, refusal handling, sharing scope, and proof of consent" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Low-literacy documentation",
        text: "In a village enrolment where the beneficiary cannot read or sign, which record best matches the verbal-consent template from the approved source pack?",
        options: [
          "A note saying \"consent taken\" with no witness, no language used, and no fields listed",
          "A verbal-consent record showing the location, data fields collected, purpose explained, language used, exact agreement, and witness details",
          "A blank paper signed later at the block office by another staff member",
          "A WhatsApp message from the field worker saying the visit went fine"
        ],
        correct: 1,
        explanation: "The verbal-consent template expects a fuller record: where the consent happened, what data was involved, the purpose explained, the language used, the beneficiary's verbal response, and witness details."
      },
      {
        module: "Role guidance",
        topic: "Partial refusal",
        text: "During a household survey, a beneficiary agrees to share name and phone number but refuses to disclose income. What handling fits the role guidance best?",
        options: [
          "Record all fields anyway because partial refusal creates messy data",
          "Stop the entire survey permanently because one field was refused",
          "Skip the refused income field, record only what was agreed to, and continue within scope",
          "Tell the beneficiary benefits may be delayed unless every question is answered"
        ],
        correct: 2,
        explanation: "The role guidance says people must be allowed to refuse, and unnecessary collection should not continue just because a form contains the field."
      },
      {
        module: "Act and rules summary",
        topic: "Burden of proof",
        text: "Why is a supervisor wrong to say, \"Our staff usually explain the form, so we do not need proof for each beneficiary\"?",
        options: [
          "Because only digital signatures count as legal evidence",
          "Because the Data Fiduciary bears the burden of proof that notice was given and consent was obtained",
          "Because proof matters only if the programme shares data internationally",
          "Because explanation is optional when the form has more than one page"
        ],
        correct: 1,
        explanation: "The act-and-rules summary says the Data Fiduciary must be able to prove that notice was given and consent was obtained. Habit or assumption is not enough."
      },
      {
        module: "Consent templates",
        topic: "Named sharing scope",
        text: "An enrolment notice says data may be used for the programme but says nothing about sharing identifiable records with the district NHM office. Before that sharing happens, what is the safer reading from the source material?",
        options: [
          "Sharing is automatically covered because any government office can be added later",
          "The sharing should be treated carefully because the notice should identify who will see the information when consent is the basis",
          "The missing detail does not matter if the recipient promises confidentiality",
          "The team can solve the issue by changing the purpose line after collection"
        ],
        correct: 1,
        explanation: "The consent template includes a specific \"Who will see this information\" section. If consent is the basis, identifiable sharing should match what the notice actually described."
      },
      {
        module: "Consent templates",
        topic: "Government-program recordkeeping",
        text: "For a government-linked workflow where the team is relying on Section 7 deemed consent instead of the formal enrolment template, what should programme records still show?",
        options: [
          "Nothing, because deemed consent removes the need for any documentation",
          "Only the beneficiary's nickname so the file stays short",
          "The legal basis for processing should be documented in programme records rather than pretending a standard consent form was used",
          "That staff plan to collect a signature later if someone asks"
        ],
        correct: 2,
        explanation: "The consent-template notes say that when deemed consent applies, teams may not need the formal notice template, but they should document the legal basis for processing in programme records."
      }
    ]
  },
  {
    number: 38,
    slug: "jharkhand-odk-device-recovery",
    shortTitle: "Jharkhand ODK Device Recovery",
    pageTitle: "DPDP Quiz 38 - Jharkhand ODK Device Recovery",
    eyebrow: "DPDP Quiz 38 | Jharkhand ODK Device Recovery",
    heroTitle: "Jharkhand ODK Device Recovery: Protecting Offline Forms After a Field Incident",
    heroIntro: "This field-setting quiz follows the first response to a lost or compromised ODK device. It turns the breach SOP and ODK checklist into five practical choices for teams working with offline beneficiary forms.",
    cardDescription: "Five Jharkhand field questions on lost ODK devices, rapid escalation, preserving evidence, remote wipe, and reducing exposure from synced forms.",
    audience: "Field implementors, Program Officers, ODK administrators, and district IT coordinators",
    focus: "Lost-device response, breach evidence, ODK safeguards, and offline-form hygiene",
    resultSummary: "This set reinforces that an offline-device incident must be reported and contained immediately, while the team preserves evidence, assesses exposure, and follows the notification process.",
    topics: [
      { label: "Location", text: "Jharkhand field operations using offline ODK Collect forms" },
      { label: "Lifecycle Stage", text: "Incident response and recovery after collection" },
      { label: "Focus", text: "Rapid reporting, remote wipe, evidence preservation, and local-copy controls" }
    ],
    questions: [
      {
        module: "Breach response SOP",
        topic: "First report",
        text: "A Dumka field worker cannot find a phone containing unsynced ODK beneficiary forms. What should happen first under the breach SOP?",
        options: [
          "Report it to the supervisor and IT immediately, without waiting to see whether the phone turns up",
          "Wait until the end of the week so the team can search quietly",
          "Create replacement forms before telling anyone",
          "Delete the ODK account from another phone and assume that ends the incident"
        ],
        correct: 0,
        explanation: "The lost-device procedure requires immediate escalation to the supervisor and IT; delay can prevent containment and timely assessment."
      },
      {
        module: "Data audit checklist",
        topic: "Remote wipe readiness",
        text: "Which control makes it possible for IT to reduce exposure from a lost field device when the device is enrolled and reachable?",
        options: [
          "A remote wipe capability through device management",
          "A longer paper consent notice",
          "A new beneficiary ID format",
          "A public WhatsApp update about the missing phone"
        ],
        correct: 0,
        explanation: "The ODK checklist calls for remote-wipe capability for lost or stolen devices, and the SOP directs IT to attempt it promptly."
      },
      {
        module: "Breach response SOP",
        topic: "Evidence preservation",
        text: "After unauthorised access is suspected on the ODK server, what should the technical team avoid doing before preserving relevant evidence?",
        options: [
          "Trying to fix the incident before logs are preserved",
          "Recording the time the issue was noticed",
          "Alerting the IT and governance contacts",
          "Checking which accounts may have been affected"
        ],
        correct: 0,
        explanation: "The SOP says to preserve logs before actions change the environment and not to remediate first, because evidence is needed to understand and document the incident."
      },
      {
        module: "Data audit checklist",
        topic: "Synced-form deletion",
        text: "Why should an ODK team define and follow deletion of personal-data forms after successful sync?",
        options: [
          "It limits unnecessary local copies and the exposure they create on field devices",
          "It turns the form data into anonymous data automatically",
          "It removes the need for access controls on ODK Central",
          "It means a lost phone can never be a breach"
        ],
        correct: 0,
        explanation: "The audit checklist asks whether synced forms are deleted from devices because retaining unnecessary local copies increases exposure."
      },
      {
        module: "Breach response SOP",
        topic: "Incident scoping",
        text: "When documenting a stolen device with offline forms, which information is most useful for the initial assessment?",
        options: [
          "The device details, time and last location of loss, the data on it, and the approximate people affected",
          "Only the field worker's preferred replacement handset",
          "A promise that the forms were probably harmless",
          "A new schedule for next month's enrolment camp"
        ],
        correct: 0,
        explanation: "The SOP calls for documenting device details, loss timing and location, what data was present, and the scope of affected people so the incident can be assessed and handled."
      }
    ]
  },
  {
    number: 39,
    slug: "platform-audit-evidence",
    shortTitle: "Platform Audit Evidence",
    pageTitle: "DPDP Quiz 39 - Platform Audit Evidence",
    eyebrow: "DPDP Quiz 39 | Platform Audit Evidence",
    heroTitle: "Platform Audit Evidence: Proving What the System Stores, Shares, and Protects",
    heroIntro: "This queued quiz moves into the audit stage of the lifecycle. It checks whether platform owners can recognise the evidence an internal DPDP audit actually needs instead of treating readiness as a vague future exercise.",
    cardDescription: "Five audit-focused questions on data inventory, processor safeguards, backup evidence, hosted infrastructure visibility, and why the platform audit should already be underway.",
    audience: "BIDA reviewers, IT governance leads, platform owners, developers, and programme technology managers",
    focus: "Audit evidence, platform inventory, vendor safeguards, backup verification, and readiness sequencing",
    resultSummary: "This set reinforces that a DPDP platform audit needs concrete evidence about data flows, storage, sharing, and controls. Teams should be able to show where data sits, who can access it, what contracts apply, and whether safeguards really work.",
    topics: [
      { label: "Project Stage", text: "Readiness audit before full compliance becomes enforceable" },
      { label: "Obligation Area", text: "Rule 3 and Rule 6 evidence across platforms and vendors" },
      { label: "Focus", text: "Inventory, contracts, backups, hosting visibility, and remediation timing" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "Inventory evidence",
        text: "During a DPDP platform review, a system owner says, \"We know the MIS is useful, but we have never mapped exactly which personal data fields it stores or where they sit.\" In the checklist, what does that reveal first?",
        options: [
          "A gap in basic data inventory that should be fixed before the audit can be considered complete",
          "A harmless documentation issue because storage details matter only after May 2027",
          "A sign that the platform can skip consent review if the team knows the beneficiary names",
          "Proof that the vendor alone now owns all DPDP responsibilities"
        ],
        correct: 0,
        explanation: "The general checklist starts with data inventory: teams should know what personal data a platform stores, where it is stored, and whether it is shared externally."
      },
      {
        module: "Act and rules summary",
        topic: "Processor safeguards",
        text: "Why does the source pack treat a missing vendor or Data Processor security clause as more than a procurement detail?",
        options: [
          "Because DPDP expects contractual provisions requiring equivalent security safeguards from the Data Processor",
          "Because vendors automatically become Data Principals once a contract is signed",
          "Because contracts matter only when the data leaves India",
          "Because a contract can replace access controls inside the platform"
        ],
        correct: 0,
        explanation: "The act-and-rules summary says Data Processor arrangements should include contractual provisions requiring equivalent security safeguards."
      },
      {
        module: "Data audit checklist",
        topic: "Backup proof",
        text: "An infrastructure lead says, \"Backups run every night, so we do not need to test restores during the audit.\" What is the closer checklist answer?",
        options: [
          "That is enough because backup existence is the only thing the audit checks",
          "Restore testing still matters because the checklist asks whether backups are tested for restorability",
          "Restore testing matters only for Significant Data Fiduciaries",
          "Backups can be ignored if logs are retained for one year"
        ],
        correct: 1,
        explanation: "The checklist asks not only whether backups exist, but whether they are tested for restorability."
      },
      {
        module: "Data audit checklist",
        topic: "Hosted infrastructure visibility",
        text: "For a custom MIS hosted by an external provider, which detail is the audit checklist explicitly trying to surface before teams assume cross-border issues are understood?",
        options: [
          "The favourite browser of each analyst",
          "Where the MIS is hosted, including cloud region or vendor, and whether that is documented",
          "Only the colour scheme used in the dashboard",
          "Whether the homepage mentions DPDP in its footer"
        ],
        correct: 1,
        explanation: "The custom MIS checklist asks where the platform is hosted and whether that hosting arrangement is documented."
      },
      {
        module: "Compliance timeline",
        topic: "Readiness sequencing",
        text: "According to the timeline guidance, how should Piramal Foundation treat the platform-audit work for systems like DHIS2, AMRIT, ODK, and Nikshay-linked flows?",
        options: [
          "Leave the audit until after the Consent Manager framework goes live",
          "Start it now as part of the November 2026 readiness target rather than waiting for the final enforcement date",
          "Do it only if the organisation becomes a Significant Data Fiduciary",
          "Postpone it until the first beneficiary complaint arrives"
        ],
        correct: 1,
        explanation: "The compliance timeline says platform audit work should start now and be part of the November 2026 readiness target, even though full compliance is enforced later."
      }
    ]
  },
  {
    number: 40,
    slug: "notice-design-withdrawal-paths",
    shortTitle: "Notice Design Withdrawal Paths",
    pageTitle: "DPDP Quiz 40 - Notice Design Withdrawal Paths",
    eyebrow: "DPDP Quiz 40 | Notice Design Withdrawal Paths",
    heroTitle: "Notice Design and Withdrawal Paths: Making Consent Understandable and Actionable",
    heroIntro: "This queued quiz shifts from audit evidence to front-end notice design. It focuses on whether teams can recognise a valid standalone notice, explain sharing clearly, and give beneficiaries a real withdrawal route instead of vague wording.",
    cardDescription: "Five Rule 3 questions on standalone notices, itemised fields, named sharing, withdrawal channels, and proving that consent was actually documented.",
    audience: "Programme teams, implementors, privacy coordinators, field supervisors, and product owners designing enrolment flows",
    focus: "Notice structure, specific purpose wording, withdrawal mechanisms, and consent evidence quality",
    resultSummary: "This set reinforces that a DPDP notice is not a formality. It must stand on its own, explain specific data and sharing clearly, and leave behind evidence that the beneficiary truly agreed.",
    topics: [
      { label: "Obligation Area", text: "Rule 3 notice design and Section 6 consent practice" },
      { label: "Project Stage", text: "Data collection and enrolment workflow design before processing begins" },
      { label: "Focus", text: "Standalone notice quality, withdrawal paths, and burden-of-proof records" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Standalone notice",
        text: "A product owner wants the enrolment notice placed behind a small \"learn more\" link at the end of a long programme agreement so the main page looks cleaner. Based on the source pack, what is the better DPDP view?",
        options: [
          "That is acceptable because any linked notice counts as informed consent",
          "The notice should remain understandable independently rather than being buried inside a larger document flow",
          "The notice can stay hidden if field staff promise to explain it later only when asked",
          "The notice is required only when the platform collects Aadhaar numbers"
        ],
        correct: 1,
        explanation: "The consent templates and act summary say the notice must be understandable independently and should not be buried inside a longer agreement or MOU."
      },
      {
        module: "Consent templates",
        topic: "Specific sharing disclosure",
        text: "Which enrolment line is closer to the template guidance on explaining who may see the data?",
        options: [
          "\"Your information may go to anyone supporting development work\"",
          "\"Your information may be shared with Piramal Foundation programme staff and the named government partner for programme reporting\"",
          "\"Sharing details are internal and need not be disclosed to beneficiaries\"",
          "\"We will decide later who needs access once the programme scales\""
        ],
        correct: 1,
        explanation: "The template asks teams to explain who will see the information using named or clearly described recipients, not vague future-sharing language."
      },
      {
        module: "Act and rules summary",
        topic: "Withdrawal route",
        text: "A consent notice says beneficiaries may withdraw consent by sending a written request to the state office in another city during office hours. What is the main issue under the guidance?",
        options: [
          "There is no issue because any withdrawal method is automatically valid",
          "Withdrawal should be as easy as giving consent, so the mechanism should not be needlessly hard to use",
          "Withdrawal is relevant only for children's data",
          "Withdrawal is optional if the notice already lists the data fields"
        ],
        correct: 1,
        explanation: "The act-and-rules summary states that the notice must explain how to withdraw consent and that withdrawal should be as easy as giving consent."
      },
      {
        module: "Consent templates",
        topic: "Burden of proof",
        text: "After a beneficiary questions whether she ever agreed to programme monitoring, the team can show only a screenshot saying \"consent collected\" with no date, witness, form ID, or explanation record. Which DPDP principle is weakest here?",
        options: [
          "The burden of proof that notice was given and consent was obtained",
          "The rule on cross-border negative-list monitoring",
          "The requirement to appoint a Data Protection Officer immediately",
          "The rule that every notice must include a donor logo"
        ],
        correct: 0,
        explanation: "The source pack says Piramal Foundation bears the burden of proof for giving notice and obtaining consent, so records need enough detail to show what happened."
      },
      {
        module: "Consent templates",
        topic: "Itemised data wording",
        text: "A field app notice says, \"We collect details needed for service improvement.\" Which revision better matches the approved templates?",
        options: [
          "\"We collect anything useful for future programme expansion\"",
          "\"We collect your name, mobile number, village, and pregnancy status for antenatal follow-up and programme reporting\"",
          "\"Collection details can be shared verbally only after the form is submitted\"",
          "\"Specific fields do not need to be listed if the app belongs to Piramal Foundation\""
        ],
        correct: 1,
        explanation: "The templates require itemised data fields and a specific stated purpose rather than broad statements about collecting useful details."
      }
    ]
  },
  {
    number: 41,
    slug: "bihar-voice-consent-workflows",
    shortTitle: "Bihar Voice Consent Workflows",
    pageTitle: "DPDP Quiz 41 - Bihar Voice Consent Workflows",
    eyebrow: "DPDP Quiz 41 | Bihar Voice Consent Workflows",
    heroTitle: "Bihar Voice Consent Workflows: Recordings, Retention, and Programme Boundaries",
    heroIntro: "This queued quiz moves into Bihar field and livelihood workflows where staff may record voices for surveys, training, or AI support tools. It checks whether teams can separate valid recording consent from casual collection habits and manage audio files once the work is done.",
    cardDescription: "Five Bihar-focused questions on voice-recording consent, named AI Didi purpose, withdrawal clarity, audio retention, and JEEViKA role-boundary checks.",
    audience: "Gandhi Fellows, programme coordinators, AI Didi teams, JEEViKA-facing staff, and privacy reviewers",
    focus: "Audio consent, purpose limitation, retention discipline, and partnership role clarity",
    resultSummary: "This set reinforces that voice data is personal data. Teams should explain the exact recording purpose, avoid broad future-use wording, delete files when the stated use is complete, and clarify partner roles before scaling collection.",
    topics: [
      { label: "Location", text: "Bihar community and livelihood workflows including AI Didi-style voice use" },
      { label: "People Role", text: "Field staff, programme coordinators, and partnership teams handling recordings" },
      { label: "Focus", text: "Recording consent, withdrawal routes, retention, and role-boundary checks" }
    ],
    questions: [
      {
        module: "Compliance timeline",
        topic: "AI Didi consent trigger",
        text: "A Bihar team wants to collect Bank Sakhi voice samples for an AI Didi support feature. According to the approved source pack, what is the first privacy question the team should treat as real rather than optional?",
        options: [
          "Whether voice recordings are identifiable personal data that need consent before collection",
          "Whether the recordings can be treated as anonymous because they are audio instead of text",
          "Whether the samples can skip notice if the project is described as innovation",
          "Whether only the final AI model, and not the recordings, falls under DPDP"
        ],
        correct: 0,
        explanation: "The compliance timeline explicitly flags Bank Sakhi voice recordings for AI Didi as potentially personal data if identifiable, which means teams should address consent before collecting them."
      },
      {
        module: "Consent templates",
        topic: "Specific recording purpose",
        text: "Which notice line is closer to the approved template when staff want to record a participant's voice in Bihar for a defined support use case?",
        options: [
          "\"We may use your voice in any current or future digital initiative\"",
          "\"We would like to record your voice for AI Didi training support and explain whether it will be used in training materials, internal documentation, or another named purpose\"",
          "\"Recording details are internal, so staff can decide the use after collection\"",
          "\"If the person is already in the programme, a separate recording purpose need not be explained\""
        ],
        correct: 1,
        explanation: "The photography and audio consent template requires the purpose to be described specifically, not left as a broad future-use statement."
      },
      {
        module: "Act and rules summary",
        topic: "Withdrawal path",
        text: "A recording-consent flow says a participant may withdraw only by visiting the state office in person after the pilot ends. What is the main problem under the source guidance?",
        options: [
          "There is no issue because audio consent cannot be withdrawn once captured",
          "Withdrawal should be as easy as giving consent, so the route should not be made harder than the collection flow",
          "Withdrawal rules apply only to photographs, not to voice recordings",
          "The issue is only that the office is in Bihar rather than Delhi"
        ],
        correct: 1,
        explanation: "The act-and-rules summary says the notice must explain how to withdraw consent and that withdrawal should be as easy as giving consent."
      },
      {
        module: "Role guidance",
        topic: "Retention after purpose served",
        text: "A Gandhi Fellow recorded an explanatory voice note from a participant for follow-up support and has already used it for the intended task. What does the source pack point to next?",
        options: [
          "Keep the file indefinitely in case a future programme might find it useful",
          "Share the clip in the wider team group so others can learn from it",
          "Delete the recording once the purpose it served is complete",
          "Move it to a personal phone because private storage removes DPDP concerns"
        ],
        correct: 2,
        explanation: "The role guidance says recordings are personal data and should be deleted once the purpose they served has ended."
      },
      {
        module: "Compliance timeline",
        topic: "JEEViKA role clarity",
        text: "Before scaling a Bihar voice-data workflow with JEEViKA-NRLM, what does the compliance timeline say the programme should clarify in the partnership setup?",
        options: [
          "Whether JEEViKA is acting as a joint Data Fiduciary or a Data Processor",
          "Whether staff can skip a retention policy until May 2027",
          "Whether only English notices can be used for audio collection",
          "Whether every recording must be stored outside India"
        ],
        correct: 0,
        explanation: "The compliance timeline specifically flags JEEViKA role clarity and says teams should determine whether it is acting as a joint Data Fiduciary or a Data Processor."
      }
    ]
  },
  {
    number: 42,
    slug: "platform-data-inventory-kickoff",
    shortTitle: "Platform Data Inventory Kickoff",
    pageTitle: "DPDP Quiz 42 - Platform Data Inventory Kickoff",
    eyebrow: "DPDP Quiz 42 | Platform Data Inventory Kickoff",
    heroTitle: "Platform Data Inventory Kickoff: Know the Fields, Flows, and Owners",
    heroIntro: "This queued quiz shifts into audit-readiness work. It tests whether platform owners can start a DPDP review by identifying what personal data exists, where it sits, who can access it, and which linked obligations need evidence rather than assumptions.",
    cardDescription: "Five audit-readiness questions on data dictionaries, external sharing checks, standalone notices, one-year logs, and named rights-handling ownership.",
    audience: "BIDA reviewers, IT governance teams, platform owners, programme MIS leads, and privacy coordinators",
    focus: "Data inventory, notice evidence, processor oversight, log retention, and rights workflow ownership",
    resultSummary: "This set reinforces that audit readiness starts with a usable data inventory, visible sharing flows, proof of valid notices, one-year logs, and a named person who can route rights and grievances.",
    topics: [
      { label: "Project Stage", text: "Early audit-readiness and platform control review" },
      { label: "Obligation Area", text: "Data inventory, consent evidence, security safeguards, and rights handling" },
      { label: "Focus", text: "Field-level documentation, vendor checks, retention proof, and accountable ownership" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "Field-level inventory",
        text: "A platform owner says, \"We know the MIS stores beneficiary data, but we have never documented each field or table.\" Which audit artifact from the approved source pack best closes that gap first?",
        options: [
          "A data dictionary or schema that documents each field and where personal data is stored",
          "A promise to explain the system verbally during the audit meeting",
          "A screenshot of the login page because that shows the platform exists",
          "A broad note saying the platform stores only useful programme details"
        ],
        correct: 0,
        explanation: "The data-audit checklist asks whether the team knows exactly what personal data the platform stores and whether there is a data dictionary or schema documenting each field and storage location."
      },
      {
        module: "Data audit checklist",
        topic: "External sharing evidence",
        text: "During an audit, the team confirms that beneficiary data from the platform is shared with an outside vendor. What linked check does the approved checklist require next?",
        options: [
          "Whether a Data Processing Agreement is in place",
          "Whether the vendor has promised informally to be careful",
          "Whether the transfer happened only after working hours",
          "Whether the platform owner can remember the vendor's name"
        ],
        correct: 0,
        explanation: "The checklist explicitly asks: if data is shared with any external party, is there a Data Processing Agreement in place."
      },
      {
        module: "Act and rules summary",
        topic: "Notice proof",
        text: "An auditor asks how the platform proves people received a valid notice before collection. Which answer is closest to the source guidance?",
        options: [
          "The notice should be standalone, itemise the data fields, state the specific purpose, and explain withdrawal",
          "A signed MOU is enough even if the notice is buried inside it",
          "The team can leave the purpose blank if the platform is internal",
          "Specific data fields need not be listed when the platform is already in use"
        ],
        correct: 0,
        explanation: "Rule 3 in the act-and-rules summary requires a clear standalone notice that itemises the data collected, states the specific purpose, and explains how to withdraw consent."
      },
      {
        module: "Data audit checklist",
        topic: "Log retention evidence",
        text: "A reviewer finds access logs are enabled but rotated away after three months. Why is that still a DPDP gap under the approved source pack?",
        options: [
          "Logs are optional if the platform already has HTTPS",
          "DPDP expects access logs to be retained for a minimum of one year",
          "Only Significant Data Fiduciaries need any logs at all",
          "Three months is enough whenever the platform has backups"
        ],
        correct: 1,
        explanation: "Both the act-and-rules summary and the data-audit checklist state that logs should be retained for a minimum of one year."
      },
      {
        module: "Data audit checklist",
        topic: "Rights-handling ownership",
        text: "The audit shows there is no clearly named person to handle access, correction, deletion, or grievance requests. Which checklist line does this fail most directly?",
        options: [
          "Whether individual records can be exported to Excel",
          "Whether there is a designated person to handle rights requests",
          "Whether the platform uses a branded dashboard theme",
          "Whether field staff can make every privacy decision without escalation"
        ],
        correct: 1,
        explanation: "In the rights section, the checklist asks whether there is a designated person to handle rights requests and whether grievances can be resolved within 90 days."
      }
    ]
  },
  {
    number: 52,
    slug: "developer-export-access",
    shortTitle: "Developer Export Access",
    pageTitle: "DPDP Quiz 52 - Developer Export Access",
    eyebrow: "DPDP Quiz 52 | Developer Export Access",
    heroTitle: "Developer Export Access: Logs, Tokens, and Least-Privilege Controls",
    heroIntro: "This queued set shifts away from Bihar voice workflows into platform engineering. It checks whether developers and system owners can reduce export risk before beneficiary data leaves the system through APIs, spreadsheets, or admin tools.",
    cardDescription: "Five developer questions on export logging, inactive accounts, API token rotation, encrypted backups, and vendor-security clauses.",
    audience: "Developers, DHIS2 owners, MIS administrators, and IT governance reviewers",
    focus: "Rule 6 safeguards, least-privilege access, auditability, and processor-aligned security controls",
    resultSummary: "This set reinforces that export rights should be restricted, audit logs retained, stale accounts reviewed, backups protected, and vendors bound to equivalent security safeguards.",
    topics: [
      { label: "People Role", text: "Developers and platform owners shipping or maintaining data-heavy systems" },
      { label: "Project Stage", text: "Feature hardening before release and before granting export access" },
      { label: "Focus", text: "Least privilege, logging, token handling, backups, and processor contracts" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "CSV export restriction",
        text: "A custom MIS lets every logged-in user export beneficiary-level CSV files because the team wants convenience. Which DPDP-oriented correction is closest to the approved checklist?",
        options: [
          "Restrict export capability to authorised roles and keep a record of who downloaded what",
          "Leave exports open because the users are all internal staff",
          "Allow exports but disable audit logging so the interface feels faster",
          "Move the export button to a harder-to-find menu and treat that as enough"
        ],
        correct: 0,
        explanation: "The platform audit checklist says bulk data exports should be restricted and logged. Convenience does not replace RBAC or auditability."
      },
      {
        module: "Role guidance",
        topic: "Inactive account review",
        text: "During a DHIS2 review, a developer sees many enabled accounts that have not logged in for over a year. What does the source pack treat as the correct next step?",
        options: [
          "Keep them because only active misuse creates DPDP risk",
          "Publish the user list to all teams so anyone can judge who seems unnecessary",
          "Review and deactivate or limit stale accounts as part of access-control hygiene",
          "Wait until May 13, 2027 before changing account status"
        ],
        correct: 2,
        explanation: "The role guidance and audit checklist both describe inactive accounts as a security risk that should be reviewed and restricted, not left open."
      },
      {
        module: "Data audit checklist",
        topic: "API token discipline",
        text: "What does the DHIS2-focused checklist expect for API access used by integrations and scripts?",
        options: [
          "API calls do not need logging if they come from trusted internal systems",
          "API keys or tokens should be rotated regularly and API calls should be logged",
          "One shared permanent token is preferable because rotation complicates automation",
          "API controls matter only after the government issues a cross-border negative list"
        ],
        correct: 1,
        explanation: "The DHIS2 checklist explicitly asks whether API keys or tokens are rotated regularly and whether API calls are logged."
      },
      {
        module: "Act and rules summary",
        topic: "Backup protection",
        text: "A team has daily backups of a beneficiary database, but the backups are copied to an unprotected drive readable by many staff. Which interpretation fits Rule 6 guidance best?",
        options: [
          "This is acceptable because having any backup satisfies the safeguard requirement",
          "Backups should support continued processing, but they still need appropriate protection such as access control and encryption",
          "Backups fall outside DPDP because they are only for disaster recovery",
          "The problem disappears if the drive is located inside India"
        ],
        correct: 1,
        explanation: "Rule 6 requires safeguards such as encryption and access control, and backups are part of continued processing. A broadly accessible backup copy is not a compliant control posture."
      },
      {
        module: "Act and rules summary",
        topic: "Vendor contract baseline",
        text: "When Piramal Foundation uses a vendor to host or maintain a system processing beneficiary data, what must the written arrangement cover?",
        options: [
          "Only commercial pricing and uptime terms",
          "A promise that the vendor will share data only on request from donors",
          "Equivalent security safeguards for the Data Processor under contract",
          "No contract is needed if the vendor is already technically skilled"
        ],
        correct: 2,
        explanation: "The act summary says Data Processor contracts must include data security requirements, and Rule 6 expects equivalent safeguards through the vendor arrangement."
      }
    ]
  },
  {
    number: 43,
    slug: "karuna-child-photo-boundaries",
    shortTitle: "Karuna Child Photo Boundaries",
    pageTitle: "DPDP Quiz 43 - Karuna Child Photo Boundaries",
    eyebrow: "DPDP Quiz 43 | Karuna Child Photo Boundaries",
    heroTitle: "Karuna Child Photo Boundaries: Care Exemptions Versus Storytelling Uses",
    heroIntro: "This set returns to field health work, but with a sharper children’s-data lens. It tests whether teams can separate direct care from photos, donor storytelling, and program databases that go beyond the healthcare exemption.",
    cardDescription: "Five Karuna-focused questions on care exemptions, parental consent for media, MIS entry boundaries, safety tracking, and child well-being protections.",
    audience: "Karuna Fellows, camp coordinators, child-health teams, and supervisors",
    focus: "Children's data, care-purpose limits, parental consent, and prohibited harmful processing",
    resultSummary: "This set reinforces that direct care has a narrow exemption, while photos, reporting, and non-care reuse need separate parental consent and caution.",
    topics: [
      { label: "People Role", text: "Karuna Fellows and camp staff working closest to mothers and children" },
      { label: "Obligation Area", text: "Section 9 children's data protections and 4th Schedule exemptions" },
      { label: "Focus", text: "Care-versus-media boundaries, MIS entry, and child-well-being safeguards" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Direct care boundary",
        text: "At a nutrition camp, a Karuna Fellow records a child's weight and MUAC to guide immediate counselling. Why can this happen without separate parental consent under the source pack?",
        options: [
          "Because all child data is automatically exempt under DPDP",
          "Because direct health-service processing for the child's care falls within the healthcare exemption",
          "Because measurement data is not treated as personal data",
          "Because any camp run by an NGO is outside the law"
        ],
        correct: 1,
        explanation: "The 4th Schedule summary says healthcare professionals and similar health-service settings can process children's health data for care without separate parental consent."
      },
      {
        module: "Consent templates",
        topic: "Child photo for donor deck",
        text: "The team wants to photograph the same child later for a donor presentation. What does the approved source pack require?",
        options: [
          "No extra step, because the child already attended the camp",
          "Only the child's oral agreement is enough",
          "Parental or guardian consent for the media use",
          "A promise not to publish the child's village name"
        ],
        correct: 2,
        explanation: "The media consent template says identifiable photos are personal data, and for children the parent or guardian must consent."
      },
      {
        module: "Role guidance",
        topic: "MIS entry outside direct care",
        text: "A fellow says, \"If care is exempt, I can enter every child detail into any program database without checking the enrolment basis.\" Which response best fits the source guidance?",
        options: [
          "That is correct because once care begins, all later processing is covered",
          "Only donor reporting is limited; program databases never need review",
          "The exemption is for care-related processing, so wider MIS or reporting use should still be covered appropriately",
          "The exemption applies only if the child is above 14 years old"
        ],
        correct: 2,
        explanation: "The role guidance draws a bright line: direct care is different from later database, reporting, or media uses, which need their own lawful basis and documentation."
      },
      {
        module: "Act and rules summary",
        topic: "School safety comparison",
        text: "Which example from the approved summary is presented as an exemption context for children's processing without fresh parental consent?",
        options: [
          "Behavioural advertising in an education app",
          "Educational activities or safety tracking by an educational institution",
          "Open-ended analytics on children's preferences for future campaigns",
          "Selling child case stories to a partner network"
        ],
        correct: 1,
        explanation: "The summary lists educational institutions and safety tracking in that context as an exemption example, while profiling and promotional reuse are not."
      },
      {
        module: "Act and rules summary",
        topic: "Detrimental-effect line",
        text: "Which practice is explicitly inconsistent with the child-protection section of the source pack?",
        options: [
          "Collecting care data during a health camp for treatment",
          "Tracking a child's behaviour or profiling them in a way likely to harm their well-being",
          "Recording a child's weight for referral support",
          "Explaining a notice to a parent in plain language"
        ],
        correct: 1,
        explanation: "The children's-data section prohibits behavioural tracking, profiling, and processing likely to cause a detrimental effect on a child's well-being."
      }
    ]
  },
  {
    number: 44,
    slug: "rights-request-ledger",
    shortTitle: "Rights Request Ledger",
    pageTitle: "DPDP Quiz 44 - Rights Request Ledger",
    eyebrow: "DPDP Quiz 44 | Rights Request Ledger",
    heroTitle: "Rights Request Ledger: Logging, Escalation, and the 90-Day Clock",
    heroIntro: "This queued quiz focuses on the mechanics of handling Data Principal rights. It checks whether staff record requests cleanly, avoid improvised answers, and keep the 90-day response window in view.",
    cardDescription: "Five rights-handling questions on access, correction, erasure, nomination, and why logging requests matters from day one.",
    audience: "Program Officers, implementors, grievance handlers, and privacy contacts",
    focus: "Rights intake, escalation, documentation, lawful retention limits, and response timing",
    resultSummary: "This set reinforces disciplined intake: receive calmly, log the request, escalate appropriately, and respond within the allowed window without guessing.",
    topics: [
      { label: "Obligation Area", text: "Sections 11 to 14 rights handling and Rule 14 response operations" },
      { label: "Project Stage", text: "Frontline request intake before detailed resolution starts" },
      { label: "Focus", text: "Access, correction, erasure, nomination, and grievance timing" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Minimum rights log detail",
        text: "Which entry best matches the approved rights-request tracking template when a beneficiary asks to see their record?",
        options: [
          "Only the beneficiary's first name, because more detail creates risk",
          "Request date, beneficiary name or ID, type of request, who received it, escalation, and response due date",
          "A short memory note with no date, because staff can fill in the rest later",
          "Nothing written down unless the person comes back twice"
        ],
        correct: 1,
        explanation: "The rights-request template includes the request date, beneficiary details, request type, recipient, escalation path, and response due date."
      },
      {
        module: "Learning modules",
        topic: "Access request response",
        text: "A Gandhi Fellow is asked, \"What data do you have about me?\" but cannot see the full system record. What should happen next?",
        options: [
          "Provide an estimated answer from memory so the beneficiary does not wait",
          "Say rights apply only after May 2027",
          "Log the request and escalate instead of guessing",
          "Tell the beneficiary to ask the DPBI directly first"
        ],
        correct: 2,
        explanation: "The learning modules say frontline staff should not invent an answer. They should record the request and escalate it through the proper workflow."
      },
      {
        module: "Act and rules summary",
        topic: "Erasure limit",
        text: "A beneficiary asks for deletion, but the programme is legally required to retain a related government record. Which answer is closest to the source pack?",
        options: [
          "Erasure is absolute, so legal retention never matters",
          "The request should be logged and assessed, but records required by law may need to be retained",
          "The request can be ignored if the data is old",
          "Only paper files are affected by the erasure right"
        ],
        correct: 1,
        explanation: "The act summary says erasure applies unless retention is required by law, so the request must be considered rather than dismissed or automatically granted."
      },
      {
        module: "Act and rules summary",
        topic: "Response clock",
        text: "What is the maximum response period stated for grievances and rights-related handling in the approved source pack?",
        options: [
          "30 days",
          "60 days",
          "90 days",
          "180 days"
        ],
        correct: 2,
        explanation: "The summary states that grievance responses must be provided within 90 days maximum, and the training material uses that same window operationally."
      },
      {
        module: "Act and rules summary",
        topic: "Nomination right",
        text: "Which right allows a beneficiary to designate another person to act on their behalf in case of death or incapacity?",
        options: [
          "Right to correction",
          "Right to nomination",
          "Right to data portability",
          "Right to silence"
        ],
        correct: 1,
        explanation: "Section 14 in the summary describes the right to nominate another person to exercise rights after death or incapacity."
      }
    ]
  },
  {
    number: 45,
    slug: "donor-evaluation-anonymisation",
    shortTitle: "Donor Evaluation Anonymisation",
    pageTitle: "DPDP Quiz 45 - Donor Evaluation Anonymisation",
    eyebrow: "DPDP Quiz 45 | Donor Evaluation Anonymisation",
    heroTitle: "Donor Evaluation Anonymisation: Sharing Insight Without Re-Identifying People",
    heroIntro: "This set is for BI and partnership teams who prepare reports, evaluations, and research outputs. It tests whether they can distinguish anonymisation from pseudonymisation and prefer safer sharing patterns when reporting externally.",
    cardDescription: "Five BI-focused questions on aggregate reporting, pseudonymisation limits, partner agreements, small-cell risk, and research-use boundaries.",
    audience: "BI analysts, donor-reporting teams, evaluation leads, and partnership reviewers",
    focus: "Anonymisation, purpose limitation, external sharing discipline, and research exemption boundaries",
    resultSummary: "This set reinforces that aggregated reporting is usually safer, pseudonymised data may still be personal data, and external sharing needs purpose coverage plus agreement controls.",
    topics: [
      { label: "People Role", text: "BI and evaluation teams shaping reports for donors and external partners" },
      { label: "Obligation Area", text: "Research exemption, cross-border sharing, and sharing agreements" },
      { label: "Focus", text: "Aggregation, small-cell suppression, agreements, and re-identification risk" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Pseudonymisation test",
        text: "An analyst replaces beneficiary names with IDs but keeps a separate table that can reconnect every ID to a person. Under the source guidance, how should that dataset be treated?",
        options: [
          "As fully anonymised and outside DPDP",
          "As personal data because re-identification remains possible",
          "As public data once shared with a donor",
          "As exempt automatically because the analyst is not a field worker"
        ],
        correct: 1,
        explanation: "The BI guidance says pseudonymisation is not anonymisation. If the data can still be linked back to individuals, it remains personal data."
      },
      {
        module: "Role guidance",
        topic: "Safer donor reporting default",
        text: "What is the default low-risk sharing pattern recommended for donor reports in the BI guidance?",
        options: [
          "Individual-level case rows with names removed but detailed geography retained",
          "Aggregate district-level reporting without individual identifiers",
          "Full beneficiary exports so donors can run their own analyses",
          "Audio recordings instead of tabular files"
        ],
        correct: 1,
        explanation: "The BI quick card says aggregate data at district or programme level is the safer default for donor reporting."
      },
      {
        module: "Act and rules summary",
        topic: "Cross-border condition",
        text: "As of mid-2026 in the approved summary, what is the practical position on cross-border transfers?",
        options: [
          "All international transfers are currently banned",
          "Transfers are allowed unless the government restricts a specific country or entity",
          "Transfers are allowed only for Significant Data Fiduciaries",
          "Transfers are allowed only after May 2027"
        ],
        correct: 1,
        explanation: "The act summary describes a negative-list approach: transfers are currently permissible unless a specific country or entity is restricted."
      },
      {
        module: "Role guidance",
        topic: "Small-cell protection",
        text: "A district dashboard shows a village count of 1 for a highly sensitive condition. Which privacy-preserving technique in the BI guidance is designed for this kind of risk?",
        options: [
          "Increasing font size so fewer people overlook the record",
          "Cell suppression for very small counts",
          "Adding more staff accounts to review the dashboard",
          "Converting the table to PDF"
        ],
        correct: 1,
        explanation: "The BI guidance recommends masking very small counts through cell suppression to reduce re-identification risk."
      },
      {
        module: "Role guidance",
        topic: "External partner pre-check",
        text: "Before sharing individual-level data with an external evaluation partner, which combination is closest to the approved pre-check?",
        options: [
          "Only whether the file is easy to email",
          "Purpose coverage in the original consent or legal basis, plus an appropriate agreement with the partner",
          "Only whether the partner is based in India",
          "Only whether the partner promises not to complain later"
        ],
        correct: 1,
        explanation: "The BI guidance says external individual-level sharing should be checked against the original purpose or lawful basis and supported by a data sharing or processing agreement."
      }
    ]
  },
  {
    number: 46,
    slug: "jharkhand-device-offline-limits",
    shortTitle: "Jharkhand Device Offline Limits",
    pageTitle: "DPDP Quiz 46 - Jharkhand Device Offline Limits",
    eyebrow: "DPDP Quiz 46 | Jharkhand Device Offline Limits",
    heroTitle: "Jharkhand Device Offline Limits: ODK Storage, Sync, and Loss Preparedness",
    heroIntro: "This set returns to a field-device theme, but with a lifecycle angle rather than incident reporting alone. It checks whether teams manage how long data stays offline, what happens after sync, and what controls exist before a phone goes missing.",
    cardDescription: "Five Jharkhand field questions on device encryption, offline-duration policy, post-sync deletion, remote wipe, and lost-device escalation.",
    audience: "Implementors, ODK administrators, programme tech leads, and field supervisors",
    focus: "Device safeguards, local-storage minimisation, sync cleanup, and lost-device readiness",
    resultSummary: "This set reinforces that offline storage should be controlled, synced data should not linger unnecessarily, devices should be wipe-capable where possible, and losses must be escalated quickly.",
    topics: [
      { label: "Location", text: "Jharkhand field deployments where connectivity gaps create offline-device risk" },
      { label: "Project Stage", text: "Collection, sync, and post-sync cleanup on field devices" },
      { label: "Focus", text: "Encryption, maximum offline duration, cleanup, and remote-wipe readiness" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "Encryption baseline",
        text: "What does the ODK checklist ask first about phones or tablets collecting beneficiary data offline?",
        options: [
          "Whether the wallpaper reminds staff to be careful",
          "Whether full device encryption is enabled",
          "Whether the devices are used only during the daytime",
          "Whether the devices are purchased from one vendor"
        ],
        correct: 1,
        explanation: "The ODK-specific checklist explicitly asks whether field devices running ODK have full device encryption enabled."
      },
      {
        module: "Data audit checklist",
        topic: "Maximum offline period",
        text: "Why does the checklist ask how long personal data stays on the device before sync and whether there is a maximum offline-period policy?",
        options: [
          "Because longer local retention increases unnecessary exposure on the device",
          "Because DPDP sets a fixed national limit of 24 hours for all apps",
          "Because synced data can never be deleted afterwards",
          "Because offline collection is illegal in government programmes"
        ],
        correct: 0,
        explanation: "The checklist treats local-storage duration as a risk-management issue: personal data should not remain on devices longer than needed."
      },
      {
        module: "Data audit checklist",
        topic: "After successful sync",
        text: "Which control is specifically listed for devices once personal data has been successfully synced?",
        options: [
          "Duplicate the same forms in a personal notes app",
          "Delete synced forms containing personal data from the device",
          "Forward a sample of records to a WhatsApp group for backup",
          "Keep all records forever to help with future analytics"
        ],
        correct: 1,
        explanation: "The ODK checklist asks whether synced data is deleted from devices after successful sync, reducing unnecessary local exposure."
      },
      {
        module: "Data audit checklist",
        topic: "Remote wipe capability",
        text: "Which preparedness question in the ODK checklist speaks directly to what happens if a phone is lost or stolen?",
        options: [
          "Whether devices can be remotely wiped through an enrolled management setup",
          "Whether staff prefer Android over iOS",
          "Whether forms include a district code",
          "Whether the program uses printed registers alongside ODK"
        ],
        correct: 0,
        explanation: "The ODK checklist specifically asks whether remote wipe capability exists for lost or stolen devices."
      },
      {
        module: "Breach response SOP",
        topic: "Immediate escalation",
        text: "A field worker in Jharkhand notices a device is missing after a day of unsynced collection. What should happen first according to the source pack?",
        options: [
          "Wait until morning in case the device reappears",
          "Report it to the supervisor and IT immediately so response steps can start",
          "Delete the beneficiary from the central system and end the matter",
          "Announce the names of affected people in the village meeting"
        ],
        correct: 1,
        explanation: "The breach SOP says lost devices with personal data should be reported immediately to the supervisor and IT; staff should not wait for certainty first."
      }
    ]
  },
  {
    number: 47,
    slug: "phase-three-readiness-sprint",
    shortTitle: "Phase Three Readiness Sprint",
    pageTitle: "DPDP Quiz 47 - Phase Three Readiness Sprint",
    eyebrow: "DPDP Quiz 47 | Phase Three Readiness Sprint",
    heroTitle: "Phase Three Readiness Sprint: What Cannot Be Left Until the Deadline",
    heroIntro: "This quiz uses the compliance calendar as its theme. It checks whether teams understand what is already live, what should be ready by November 2026, and what becomes fully enforceable on May 13, 2027.",
    cardDescription: "Five timeline questions on Phase I realities, November 2026 preparation, May 2027 enforcement, grievance readiness, and staff-training priorities.",
    audience: "Programme managers, governance leads, implementation planners, and new team leads",
    focus: "Timeline sequencing, preparation targets, current obligations, and readiness ownership",
    resultSummary: "This set reinforces that DPDP is already operational, readiness work should not be delayed, and May 13, 2027 remains the hard full-compliance date in the approved pack.",
    topics: [
      { label: "Difficulty", text: "Beginner-to-intermediate timeline and readiness judgment" },
      { label: "Project Stage", text: "Planning and sequencing before the final compliance deadline" },
      { label: "Focus", text: "Phase I, Phase II readiness, Phase III enforcement, and ownership" }
    ],
    questions: [
      {
        module: "Compliance timeline",
        topic: "What is live now",
        text: "Which statement best reflects the Phase I position in the approved timeline?",
        options: [
          "Nothing is operational until May 2027",
          "The DPBI is already constituted and grievance complaints are already possible",
          "Consent Manager rules and all core compliance duties already started together in 2025",
          "Only Significant Data Fiduciaries need to care before 2027"
        ],
        correct: 1,
        explanation: "The timeline says Phase I began on November 13, 2025, with the DPBI operational and grievances already possible."
      },
      {
        module: "Compliance timeline",
        topic: "Preparation target",
        text: "Even though full enforcement is later, what readiness target does the source pack repeatedly recommend treating seriously?",
        options: [
          "November 13, 2026",
          "January 1, 2028",
          "The date of the next donor review meeting only",
          "No intermediate target is mentioned"
        ],
        correct: 0,
        explanation: "The approved timeline says teams should treat November 13, 2026 as the preparation target even while planning for May 13, 2027 as the hard deadline."
      },
      {
        module: "Compliance timeline",
        topic: "Full-enforcement date",
        text: "According to the source pack, what is the hard date for Phase III full compliance unless a new gazette notification changes it?",
        options: [
          "November 13, 2025",
          "November 13, 2026",
          "May 13, 2027",
          "May 13, 2028"
        ],
        correct: 2,
        explanation: "The timeline explicitly says to plan for May 13, 2027 as the hard deadline for full compliance."
      },
      {
        module: "Compliance timeline",
        topic: "Q3 2026 action example",
        text: "Which of these is listed as a Q3 2026-style readiness action rather than something to postpone to the last minute?",
        options: [
          "Publishing the privacy point of contact and documenting the grievance mechanism",
          "Waiting for every complaint before designing a response path",
          "Skipping staff training until the law has been enforced for a year",
          "Treating consent templates as optional until 2027"
        ],
        correct: 0,
        explanation: "The timeline lists grievance documentation and privacy-contact publication as 2026 readiness tasks, not last-minute actions."
      },
      {
        module: "Compliance timeline",
        topic: "Training ownership",
        text: "Who does the timeline identify as owning broad staff training on DPDP basics and role-specific obligations?",
        options: [
          "Only the Board of India",
          "HR together with programme teams",
          "Only external vendors",
          "No one, because training is voluntary"
        ],
        correct: 1,
        explanation: "The timeline table assigns staff training to HR plus program teams."
      }
    ]
  },
  {
    number: 48,
    slug: "processor-contract-handoffs",
    shortTitle: "Processor Contract Handoffs",
    pageTitle: "DPDP Quiz 48 - Processor Contract Handoffs",
    eyebrow: "DPDP Quiz 48 | Processor Contract Handoffs",
    heroTitle: "Processor Contract Handoffs: Role Clarity Before Data Moves",
    heroIntro: "This queued set focuses on vendor and partner interfaces. It checks whether teams can tell when a partner is acting on Piramal Foundation’s behalf, when role clarity is missing, and why written agreements matter before any individual-level data is shared.",
    cardDescription: "Five partner-management questions on Data Processor contracts, Nikshay role clarity, JEEViKA alignment, purpose limits, and equivalent safeguards.",
    audience: "Programme managers, legal reviewers, IT governance leads, and partnership teams",
    focus: "Role clarity, written contracts, scope control, and secure partner processing",
    resultSummary: "This set reinforces that data cannot move on assumption alone. Teams need role clarity, written safeguards, and purpose-limited sharing before handing data to partners.",
    topics: [
      { label: "Obligation Area", text: "Data Processor relationships and partner governance" },
      { label: "People Role", text: "Managers and reviewers approving data flows beyond Piramal Foundation" },
      { label: "Focus", text: "Contracts, purpose limits, role clarity, and equivalent security" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Processor definition",
        text: "Which statement best matches the source pack's definition of a Data Processor?",
        options: [
          "A person who decides the purpose and means of processing for themselves",
          "An organisation that processes data on behalf of a Data Fiduciary",
          "Any beneficiary who corrects their own record",
          "Only a cloud provider outside India"
        ],
        correct: 1,
        explanation: "The act summary defines a Data Processor as an entity processing data on behalf of the Data Fiduciary."
      },
      {
        module: "Data audit checklist",
        topic: "Nikshay formalisation",
        text: "What does the Nikshay integration checklist ask Piramal Foundation to formalise about its role?",
        options: [
          "Whether Piramal Foundation's role as Data Processor is formally documented",
          "Whether Nikshay can be converted into a donor platform",
          "Whether all field staff may keep local copies of Nikshay data",
          "Whether the programme should stop using written agreements"
        ],
        correct: 0,
        explanation: "The Nikshay checklist asks whether Piramal Foundation's Data Processor role is formally documented and supported by an agreement."
      },
      {
        module: "Compliance timeline",
        topic: "JEEViKA ambiguity",
        text: "The compliance timeline flags one specific partnership question for AI Didi and JEEViKA-NRLM. What is it?",
        options: [
          "Whether JEEViKA is acting as a joint Data Fiduciary or a Data Processor",
          "Whether JEEViKA can exempt all audio retention rules",
          "Whether only Delhi-based partners need a contract",
          "Whether voice data stops being personal data in a livelihood programme"
        ],
        correct: 0,
        explanation: "The timeline explicitly says JEEViKA's role should be clarified as joint Data Fiduciary or Data Processor."
      },
      {
        module: "Role guidance",
        topic: "Scope before sharing",
        text: "A partner asks for identifiable records for a new analysis that was never mentioned in the enrolment notice. What does the guidance point toward first?",
        options: [
          "Share immediately if the partner promises confidentiality",
          "Check whether the purpose is covered and escalate instead of assuming the share is allowed",
          "Remove the logo from the file and send it",
          "Share only with personal email addresses"
        ],
        correct: 1,
        explanation: "The role guidance says identifiable sharing should be checked against the original purpose or legal basis, and unclear cases should be escalated."
      },
      {
        module: "Act and rules summary",
        topic: "Equivalent safeguards",
        text: "Why does the source pack keep returning to vendor and processor agreements in security discussions?",
        options: [
          "Because DPDP applies only to written contracts",
          "Because contracts are where equivalent security safeguards must be imposed on processors",
          "Because contracts replace breach notification duties",
          "Because contracts make consent optional"
        ],
        correct: 1,
        explanation: "Rule 6 expects processor arrangements to require equivalent safeguards, so the contract is a key control point."
      }
    ]
  },
  {
    number: 49,
    slug: "beginner-consent-language",
    shortTitle: "Beginner Consent Language",
    pageTitle: "DPDP Quiz 49 - Beginner Consent Language",
    eyebrow: "DPDP Quiz 49 | Beginner Consent Language",
    heroTitle: "Beginner Consent Language: Plain Words, Clear Purpose, Easy Withdrawal",
    heroIntro: "This set is designed as a simpler refresher for frontline staff. It checks whether a notice is understandable on its own, itemises fields clearly, and gives the beneficiary a realistic withdrawal route.",
    cardDescription: "Five beginner questions on standalone notices, plain language, itemised fields, verbal consent records, and easy withdrawal paths.",
    audience: "New staff, fellows, implementors, and anyone learning DPDP consent basics",
    focus: "Notice design, understandable language, itemised data, and verifiable consent records",
    resultSummary: "This set reinforces the core habit: explain clearly, stay specific, document consent properly, and make withdrawal practical.",
    topics: [
      { label: "Difficulty", text: "Beginner refresher for frontline consent collection" },
      { label: "Obligation Area", text: "Rule 3 notice design and Section 6 consent practice" },
      { label: "Focus", text: "Standalone notices, itemisation, verbal documentation, and withdrawal" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Standalone notice rule",
        text: "Why does the source pack warn against hiding the consent notice inside a long MOU or multi-page agreement?",
        options: [
          "Because the notice must be understandable independently of other information",
          "Because MOUs are banned for every programme",
          "Because signatures on longer forms are always invalid",
          "Because only audio notices are recognised under DPDP"
        ],
        correct: 0,
        explanation: "Rule 3 guidance in the source pack says the notice must stand on its own and not be buried inside other terms."
      },
      {
        module: "Consent templates",
        topic: "Specific fields",
        text: "Which wording is closer to the itemised style expected in the approved templates?",
        options: [
          "\"We may collect whatever details are useful later\"",
          "\"We collect your name, mobile number, village, and household size for programme follow-up\"",
          "\"Data details can be finalised after enrolment\"",
          "\"The form fields do not matter if the staff member knows the family\""
        ],
        correct: 1,
        explanation: "The templates require itemised data fields and a specific purpose, not broad statements about collecting whatever might be useful."
      },
      {
        module: "Consent templates",
        topic: "Verbal consent record",
        text: "When a beneficiary cannot read or sign, what extra support does the approved verbal-consent template require?",
        options: [
          "No documentation at all, because the conversation itself is enough",
          "A witness and a record of the language used, date, location, and the person's response",
          "A promise that the staff member will remember it later",
          "A separate donor approval note"
        ],
        correct: 1,
        explanation: "The verbal-consent template asks for a witness plus key details such as date, location, language used, and the recorded verbal response."
      },
      {
        module: "Act and rules summary",
        topic: "Withdrawal ease",
        text: "A consent notice says withdrawal is possible only through a state-level office visit after six months. What is the central problem?",
        options: [
          "There is no problem because withdrawal can always be delayed",
          "Withdrawal should be as easy as giving consent, so the route should not be made harder",
          "Withdrawal is relevant only for photographs",
          "The only issue is that the office is state-level"
        ],
        correct: 1,
        explanation: "The act summary says the notice must explain withdrawal, and withdrawing should be as easy as giving consent."
      },
      {
        module: "Act and rules summary",
        topic: "Burden of proof",
        text: "Who carries the burden of proving that notice was given and consent was obtained?",
        options: [
          "The beneficiary alone",
          "The Data Fiduciary, which here is Piramal Foundation for its own programmes",
          "Only the technology vendor",
          "No one, because consent is assumed once data is collected"
        ],
        correct: 1,
        explanation: "The act summary explicitly says the Data Fiduciary bears the burden of proof for notice and consent."
      }
    ]
  },
  {
    number: 50,
    slug: "advanced-nikshay-role-clarity",
    shortTitle: "Advanced Nikshay Role Clarity",
    pageTitle: "DPDP Quiz 50 - Advanced Nikshay Role Clarity",
    eyebrow: "DPDP Quiz 50 | Advanced Nikshay Role Clarity",
    heroTitle: "Advanced Nikshay Role Clarity: Government Flows, Scope Limits, and Local Copies",
    heroIntro: "This queued set raises the difficulty again. It focuses on government-linked TB workflows where Piramal Foundation may be processing on behalf of the State and must avoid casual copying, unclear authority, and out-of-scope analytics.",
    cardDescription: "Five advanced questions on Nikshay role clarity, local copies, authorised access, legal-basis boundaries, and escalation when deletion authority is unclear.",
    audience: "TB programme leads, advanced implementors, governance reviewers, and integration teams",
    focus: "Government data flows, processor-vs-fiduciary clarity, scope control, and secure access handling",
    resultSummary: "This set reinforces that Nikshay-related access is purpose-bound, role clarity matters, local copies should be avoided, and deletion authority must be assessed rather than assumed.",
    topics: [
      { label: "Difficulty", text: "Advanced judgement for government-linked TB programme data" },
      { label: "Location", text: "Nikshay and NTEP-aligned workflows across programme operations" },
      { label: "Focus", text: "Role clarity, authorised use, local-copy avoidance, and escalation discipline" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "Avoiding local copies",
        text: "Which control appears in the Nikshay-specific checklist to reduce unnecessary exposure on personal devices or laptops?",
        options: [
          "Avoiding local copies of Nikshay data wherever possible",
          "Printing the entire patient list for backup",
          "Letting every district worker keep their own archive",
          "Sending daily exports to private email accounts"
        ],
        correct: 0,
        explanation: "The Nikshay checklist asks whether Nikshay data is avoided from local storage rather than downloaded to personal devices."
      },
      {
        module: "Learning modules",
        topic: "Likely PF role",
        text: "When Piramal Foundation accesses Nikshay data on behalf of the TB programme, how does the source pack generally frame PF's role?",
        options: [
          "As the automatic owner of all Nikshay data",
          "As likely acting as a Data Processor for government programme data",
          "As outside DPDP entirely",
          "As a Consent Manager by default"
        ],
        correct: 1,
        explanation: "The learning modules and checklist both say PF is likely acting as a Data Processor in Nikshay-related government flows."
      },
      {
        module: "Data audit checklist",
        topic: "Access restriction",
        text: "What does the Nikshay checklist ask about login credentials?",
        options: [
          "Whether credentials are restricted to authorised staff",
          "Whether passwords are easy for district teams to remember",
          "Whether one shared state login is available to everyone",
          "Whether logins can be stored in a common spreadsheet"
        ],
        correct: 0,
        explanation: "The checklist asks whether Nikshay login credentials are restricted to authorised staff."
      },
      {
        module: "Role guidance",
        topic: "Out-of-scope analytics",
        text: "A team wants to reuse identifiable Nikshay records for a separate analytics exercise unrelated to NTEP delivery. What is the safest reading from the approved guidance?",
        options: [
          "Reuse is always allowed if the dataset is useful",
          "Use should remain within the programme scope unless separate authority or lawful basis is established",
          "Any internal analytics automatically count as anonymised",
          "Role clarity matters only for vendor contracts, not data use"
        ],
        correct: 1,
        explanation: "The Nikshay checklist and role guidance both emphasise purpose limitation: the data should be used only for the authorised programme purpose unless another lawful basis exists."
      },
      {
        module: "Learning modules",
        topic: "Deletion request ambiguity",
        text: "A beneficiary asks for deletion of data that may sit in Nikshay records. Why does the source pack tell staff to escalate rather than promise immediate deletion?",
        options: [
          "Because rights requests are optional in government-linked work",
          "Because authority to delete may rest with the government Data Fiduciary and needs assessment",
          "Because TB data is never personal data",
          "Because deletion is banned for all programme records"
        ],
        correct: 1,
        explanation: "The learning modules say that when Nikshay is involved, staff should escalate to understand whether PF actually has authority to delete the government-held record."
      }
    ]
  },
  {
    number: 51,
    slug: "retention-pre-erasure-notice",
    shortTitle: "Retention Pre-Erasure Notice",
    pageTitle: "DPDP Quiz 51 - Retention Pre-Erasure Notice",
    eyebrow: "DPDP Quiz 51 | Retention Pre-Erasure Notice",
    heroTitle: "Retention Pre-Erasure Notice: Keeping Data No Longer Than Needed",
    heroIntro: "This set closes the next queue block with a lifecycle theme. It checks whether teams understand purpose-complete deletion, legal-retention exceptions, the 48-hour pre-erasure notice, and the one-year minimum for logs.",
    cardDescription: "Five lifecycle questions on purpose-complete deletion, legal retention limits, 48-hour pre-erasure notice, platform policies, and one-year log retention.",
    audience: "System owners, programme managers, privacy reviewers, and operations teams",
    focus: "Retention schedules, erasure triggers, pre-erasure communication, and log-minimum rules",
    resultSummary: "This set reinforces that data should not be kept indefinitely. Once purpose ends or consent is withdrawn, erasure should follow unless law requires retention, while logs still have a one-year minimum.",
    topics: [
      { label: "Project Stage", text: "Retention review, deletion design, and end-of-purpose cleanup" },
      { label: "Obligation Area", text: "Rule 8 erasure duties and Rule 6 log-retention safeguards" },
      { label: "Focus", text: "Purpose completion, withdrawal, legal retention, user notice, and logs" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Main erasure trigger",
        text: "Under the approved summary, when should personal data generally be erased if no law requires it to be kept?",
        options: [
          "Only after five fixed years in every case",
          "When consent is withdrawn or the specified purpose is no longer being served, whichever is earlier",
          "Only when the database reaches storage capacity",
          "Only after the next annual audit"
        ],
        correct: 1,
        explanation: "The act summary says erasure follows when consent is withdrawn or the purpose is no longer being served, unless retention is required by law."
      },
      {
        module: "Act and rules summary",
        topic: "Pre-erasure communication",
        text: "What notice timing does the source pack specify before erasure?",
        options: [
          "At least 48 hours before erasure",
          "At least 30 days before erasure in every case",
          "No advance notice is ever required",
          "Notice only after data has already been deleted"
        ],
        correct: 0,
        explanation: "The Rule 8 summary says the Data Principal should be notified at least 48 hours before erasure."
      },
      {
        module: "Data audit checklist",
        topic: "Platform retention policy",
        text: "Which question appears in the erasure section of the platform audit checklist?",
        options: [
          "Is there a documented retention policy for this platform?",
          "Does every user have personal export rights?",
          "Is the platform logo updated each quarter?",
          "Can the platform operate without any backups?"
        ],
        correct: 0,
        explanation: "The platform checklist asks whether there is a documented retention policy and whether technical controls can enforce erasure."
      },
      {
        module: "Act and rules summary",
        topic: "Log minimum",
        text: "Even when teams want broad deletion discipline, what minimum retention rule still applies to logs under the approved summary?",
        options: [
          "Logs may be deleted immediately after each session",
          "Logs must be retained for a minimum of one year from the date of processing",
          "Logs must be kept for ten years in every system",
          "Logs matter only for Significant Data Fiduciaries"
        ],
        correct: 1,
        explanation: "Rule 6 in the source pack requires logs and related personal data needed for that safeguard context to be retained for a minimum of one year."
      },
      {
        module: "Role guidance",
        topic: "No indefinite keeping",
        text: "A staff member argues that old recordings and spreadsheets should be kept forever because they might help some future programme. What is the strongest source-based response?",
        options: [
          "That is acceptable if the files are interesting",
          "The source pack points toward purpose limitation and deletion once the stated purpose has ended",
          "DPDP encourages indefinite retention for training value",
          "Only audio files need deletion; spreadsheets do not"
        ],
        correct: 1,
        explanation: "Across the role guidance and Rule 8 summary, the approved pack rejects indefinite retention just because a future use might appear later."
      }
    ]
  },
  {
    number: 53,
    slug: "intermediate-grievance-intake",
    shortTitle: "Intermediate Grievance Intake",
    pageTitle: "DPDP Quiz 53 - Intermediate Grievance Intake",
    eyebrow: "DPDP Quiz 53 | Intermediate Grievance Intake",
    heroTitle: "Intermediate Grievance Intake: Routing Requests Before They Escalate",
    heroIntro: "This next queued set shifts from developer hardening to operational rights handling. It tests whether field and programme teams can log requests properly, avoid unsafe disclosures, and keep the published grievance route usable before matters reach the DPBI.",
    cardDescription: "Five intermediate questions on published privacy contacts, rights-request logging, 90-day responses, sensitive phone handling, and standalone grievance channels.",
    audience: "Program Officers, field supervisors, privacy contacts, and grievance handlers",
    focus: "Rule 9 contact publishing, Rule 14 rights handling, and disciplined intake of sensitive complaints",
    resultSummary: "This set reinforces that grievance handling starts with a visible contact route, clean request records, careful identity-aware communication, and responses within the 90-day limit.",
    topics: [
      { label: "Difficulty", text: "Intermediate judgement for everyday rights and grievance intake" },
      { label: "Obligation Area", text: "Rule 9 contact publication and Rule 14 grievance-response workflow" },
      { label: "Focus", text: "Logging, escalation, response timing, and safe handling of sensitive calls" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "What must be published",
        text: "A programme website currently shows only a generic no-reply mailbox. According to the approved source pack, what should be available instead for DPDP compliance?",
        options: [
          "Only a donor-facing communications alias because rights queries can wait",
          "Business contact information for the designated privacy point of contact",
          "No published contact until Piramal Foundation becomes a Significant Data Fiduciary",
          "A rotating volunteer phone number with no named ownership"
        ],
        correct: 1,
        explanation: "Rule 9 in the source summary says the website or app should publish the business contact information of the designated privacy contact who can answer processing questions."
      },
      {
        module: "Consent templates",
        topic: "Minimum request record",
        text: "A beneficiary asks for correction of her phone number during a field visit. Which record format is closest to the approved rights-request template?",
        options: [
          "A note that says \"fixed later\" with no request date or owner",
          "A rights-request record showing request date, beneficiary identity, request type, who received it, escalation path, and response due date",
          "A fresh consent form replacing the original enrolment sheet",
          "A WhatsApp forward to the district group with the beneficiary's full details"
        ],
        correct: 1,
        explanation: "The consent-template pack includes a Data Principal rights request record with the request date, type, receiver, escalation path, and response timeline."
      },
      {
        module: "Act and rules summary",
        topic: "Response deadline",
        text: "Once a grievance or rights request is formally received, what maximum response window does the approved pack expect Piramal Foundation to meet?",
        options: [
          "30 days in every case",
          "72 hours because every complaint is treated like a breach",
          "90 days maximum",
          "Only by the next annual compliance review"
        ],
        correct: 2,
        explanation: "The act-and-rules summary and role guidance both state that grievances should be resolved within 90 days."
      },
      {
        module: "Learning modules",
        topic: "Sensitive helpline request",
        text: "A caller says her husband must not learn whether she appears in a TB-related record and asks the helpline to confirm it immediately. What handling pattern best matches the approved training module?",
        options: [
          "Confirm the record status on the call so she feels reassured",
          "Deny the record exists and close the matter without logging it",
          "Record the request, avoid confirming or denying specific record status on the phone, and escalate for formal handling",
          "Tell her to call back only after filing a DPBI complaint"
        ],
        correct: 2,
        explanation: "The learning module's helpline scenario says staff should not confirm or deny specific record status in a sensitive case. They should log the request and escalate it carefully."
      },
      {
        module: "Role guidance",
        topic: "Usable grievance route",
        text: "Why does the source pack treat a clear public grievance route as more than a website formality?",
        options: [
          "Because it helps people exercise rights before escalating to the DPBI",
          "Because publishing a contact removes the need to answer deletion requests",
          "Because only significant data fiduciaries need internal ownership",
          "Because grievances are handled only by external vendors"
        ],
        correct: 0,
        explanation: "Across the role guidance and summary, the published grievance path matters because Data Principals must be able to raise issues and exhaust that route before going to the DPBI."
      }
    ]
  },
  {
    number: 54,
    slug: "collection-minimum-fields",
    shortTitle: "Collection Minimum Fields",
    pageTitle: "DPDP Quiz 54 - Collection Minimum Fields",
    eyebrow: "DPDP Quiz 54 | Collection Minimum Fields",
    heroTitle: "Collection Minimum Fields: Ask Only What the Program Needs",
    heroIntro: "This queued set returns to the earliest stage of the data lifecycle. It checks whether field and programme teams can keep enrolment narrow, explain each field clearly, and document consent properly before anything reaches the MIS.",
    cardDescription: "Five collection-stage questions on data minimisation, itemised notices, Aadhaar limits, low-literacy verbal consent records, and handling optional fields respectfully.",
    audience: "Implementors, Program Officers, Fellows, and field supervisors",
    focus: "Rule 3 notice design, minimum-field collection, and documented consent at intake",
    resultSummary: "This set reinforces that strong DPDP practice begins before data entry: collect only what is needed, explain each field and purpose clearly, and record consent in a way that can later be proved.",
    topics: [
      { label: "Project Stage", text: "Initial enrolment and first-contact data collection" },
      { label: "Obligation Area", text: "Rule 3 notice design and frontline data minimisation" },
      { label: "Focus", text: "Itemised fields, optional-data restraint, Aadhaar limits, and verbal consent records" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Optional income field",
        text: "During a maternal-health enrolment visit, a form includes household income as an optional field, but the current service does not need it. What is the best source-based choice?",
        options: [
          "Collect it anyway because optional fields are harmless once a form exists",
          "Skip it unless the programme actually needs it for the stated purpose",
          "Collect it first and decide later whether to use it",
          "Replace it with a free-text note about the family's finances"
        ],
        correct: 1,
        explanation: "The role guidance says frontline teams should collect only the data a programme needs. If a field is optional and not needed for the stated purpose, it should be skipped."
      },
      {
        module: "Consent templates",
        topic: "Itemised notice wording",
        text: "Which notice style is closest to the approved enrolment template?",
        options: [
          "We may collect some basic details for programme support as needed",
          "We collect whatever information our staff think will be useful later",
          "We collect your name, mobile number, village, and pregnancy status to provide antenatal support and track programme outcomes",
          "By joining the programme, you accept all present and future data uses"
        ],
        correct: 2,
        explanation: "The approved template requires an itemised list of the specific data fields being collected and the specific purpose for collecting them."
      },
      {
        module: "Consent templates",
        topic: "Aadhaar restraint",
        text: "A field worker wants to make Aadhaar mandatory in every enrolment form \"just in case it helps later.\" What does the source pack support?",
        options: [
          "Collect Aadhaar only if it is actually required for government benefit linkage or the programme's defined purpose",
          "Make Aadhaar mandatory in all forms because it reduces duplicate records",
          "Collect Aadhaar but leave the purpose blank until the district team decides",
          "Ask for Aadhaar only after the beneficiary has signed a blanket future-use clause"
        ],
        correct: 0,
        explanation: "The enrolment template lists Aadhaar only where required for government benefit linkage. The broader guidance rejects collecting extra fields without a clear programme need."
      },
      {
        module: "Consent templates",
        topic: "Low-literacy verbal record",
        text: "When a beneficiary cannot read or sign, which record is most consistent with the verbal-consent template?",
        options: [
          "A staff memory that the person seemed comfortable sharing information",
          "A witness-backed record noting date, location, data collected, purpose explained, language used, and the beneficiary's verbal agreement",
          "Only the beneficiary's thumb impression with no explanation details",
          "A supervisor message saying the team usually reads notices aloud"
        ],
        correct: 1,
        explanation: "The verbal-consent template requires a documented record with the date, location, data fields, purpose explained, language used, verbal response, field staff details, and witness information."
      },
      {
        module: "Gandhi Fellow guidance",
        topic: "Refusal of one field",
        text: "A beneficiary agrees to answer a survey but refuses to share one household-detail field. What handling pattern best matches the guidance?",
        options: [
          "Stop the entire interaction and mark the person permanently ineligible",
          "Fill the missing answer from a neighbour's estimate so the record stays complete",
          "Respect the refusal, avoid collecting that field, and continue only if the rest of the collection still fits the programme purpose",
          "Insist on the field because partial consent is not recognised in the source pack"
        ],
        correct: 2,
        explanation: "The Gandhi Fellow guidance says people must be allowed to say no. If they decline a field, staff should not force collection or invent the answer."
      }
    ]
  },
  {
    number: 55,
    slug: "gandhi-fellow-voice-note-boundaries",
    shortTitle: "Gandhi Fellow Voice Note Boundaries",
    pageTitle: "DPDP Quiz 55 - Gandhi Fellow Voice Note Boundaries",
    eyebrow: "DPDP Quiz 55 | Gandhi Fellow Voice Note Boundaries",
    heroTitle: "Gandhi Fellow Voice Note Boundaries: Consent, Sharing, and Respectful Follow-Up",
    heroIntro: "This next queued set moves back to a field-role theme. It checks whether Gandhi Fellows can explain collection clearly, respect partial refusal, avoid unsafe sharing, and treat audio or media capture as a separate consent decision.",
    cardDescription: "Five Gandhi Fellow questions on plain-language notices, partial refusal, WhatsApp sharing risk, audio-consent boundaries, and escalation of rights requests.",
    audience: "Gandhi Fellows, field coordinators, Program Officers, and community-facing teams",
    focus: "Field explanation, minimum necessary collection, media consent, safe sharing, and rights escalation",
    resultSummary: "This set reinforces that Gandhi Fellows should explain purpose in simple language, respect refusal of individual fields, avoid casual sharing channels, and escalate rights requests instead of improvising.",
    topics: [
      { label: "People Role", text: "Gandhi Fellows and field teams collecting data directly from households" },
      { label: "Field Setting", text: "Village enrolment, follow-up, and low-literacy community interactions" },
      { label: "Focus", text: "Plain-language notices, audio consent, refusal handling, and safe data sharing" }
    ],
    questions: [
      {
        module: "Learning modules",
        topic: "Explain before asking",
        text: "Before starting a household survey in a village, what should a Gandhi Fellow do first according to the approved learning pack?",
        options: [
          "Begin with the most sensitive questions so the visit finishes faster",
          "Explain what data will be collected, why it is being collected, and ask for agreement before proceeding",
          "Collect the details first and explain the purpose only if the person objects later",
          "Skip the notice if the beneficiary already knows the programme name"
        ],
        correct: 1,
        explanation: "The learning modules say field staff should show or explain the notice, explain the purpose and any sharing, and ask for agreement before starting collection."
      },
      {
        module: "Learning modules",
        topic: "One-field refusal",
        text: "A woman agrees to a household survey but says she does not want to disclose one income-related field. What is the better handling pattern from the source pack?",
        options: [
          "Respect the refusal, mark that field as declined or leave it uncollected, and continue only with the rest of the permitted survey",
          "Tell her the whole survey becomes invalid unless every field is completed",
          "Guess the income range from local context so the record stays usable",
          "Collect the field anyway because the programme may need it later"
        ],
        correct: 0,
        explanation: "The learning modules and role guidance say people can refuse specific data points. Staff should respect that choice rather than forcing or inventing the answer."
      },
      {
        module: "Learning modules",
        topic: "WhatsApp follow-up list",
        text: "A Gandhi Fellow is asked to post a list of beneficiary names and phone numbers in a WhatsApp group for easier follow-up. Which answer best fits the approved guidance?",
        options: [
          "It is acceptable because internal programme groups are always secure",
          "It is acceptable if the list is deleted after a week",
          "It is risky and should be avoided because personal data can be forwarded or exposed outside controlled channels",
          "It becomes compliant automatically if the names are sorted by village"
        ],
        correct: 2,
        explanation: "The learning modules use WhatsApp-style forwarding as a warning example. Casual sharing of personal data through insecure channels creates avoidable exposure and should not be the default."
      },
      {
        module: "Learning modules",
        topic: "Voice recording purpose",
        text: "A Fellow wants to record a beneficiary's voice note to use later in programme storytelling. What is the safest source-based view?",
        options: [
          "A voice note is personal data, so a separate clear agreement is needed for that recording use",
          "Voice notes are outside DPDP if no written transcript is made",
          "Audio can always be recorded once a survey has started",
          "Storytelling use is automatically covered by consent for service delivery"
        ],
        correct: 0,
        explanation: "The learning modules say identifiable audio is personal data. Recording for storytelling is a separate use and needs clear consent rather than being assumed from routine programme collection."
      },
      {
        module: "Role guidance",
        topic: "Rights request escalation",
        text: "During a visit, a beneficiary says, \"Show me what your records say about me.\" What should the Gandhi Fellow do?",
        options: [
          "Read out whatever they remember from prior visits and close the matter informally",
          "Promise that the data will be deleted immediately without checking the system",
          "Note the request and escalate it through the Programme Officer route so the formal response can be handled properly",
          "Ignore the request unless it is submitted through a lawyer"
        ],
        correct: 2,
        explanation: "The role guidance and learning modules say field staff should log the request and escalate it rather than guessing or improvising a response."
      }
    ]
  },
  {
    number: 56,
    slug: "platform-contact-point-publish",
    shortTitle: "Platform Contact Point Publish",
    pageTitle: "DPDP Quiz 56 - Platform Contact Point Publish",
    eyebrow: "DPDP Quiz 56 | Platform Contact Point Publish",
    heroTitle: "Platform Contact Point Publish: Grievance Routes, DPBI Escalation, and Enforcement Basics",
    heroIntro: "This queued advanced set shifts from field consent to governance readiness. It checks whether teams understand what must already be published, when the DPBI path becomes relevant, and how enforcement duties differ from general programme operations.",
    cardDescription: "Five advanced questions on published privacy contacts, complaint sequencing, penalty exposure, SDF monitoring, and why DPDP is already operational.",
    audience: "Digital property owners, programme leads, privacy contacts, and governance reviewers",
    focus: "Rule 9 publication, grievance sequencing, enforcement exposure, and readiness ownership",
    resultSummary: "This set reinforces that DPDP readiness is not just about field collection. Teams also need a published contact route, a working grievance path before DPBI escalation, and a clear view of where enforcement risk is highest.",
    topics: [
      { label: "Obligation Area", text: "Rule 9 contact publication, grievance redressal, and Board-facing escalation basics" },
      { label: "Difficulty", text: "Advanced governance refresher for digital property owners and programme leads" },
      { label: "Focus", text: "Published contact routes, complaint sequencing, penalty exposure, and SDF monitoring" }
    ],
    questions: [
      {
        module: "Act and Rules summary",
        topic: "Published contact point",
        text: "A programme microsite says, \"For all privacy matters, ask your local staff member.\" What is the clearer Rule 9-aligned correction from the approved source pack?",
        options: [
          "Publish the business contact details of a designated privacy point of contact on the website or app",
          "Remove all contact details so complaints only go through district administrators",
          "Add a sentence saying questions may be answered informally whenever convenient",
          "Wait until Piramal Foundation becomes a Significant Data Fiduciary before naming any contact route"
        ],
        correct: 0,
        explanation: "The summary says website or app properties should publish the business contact information of the privacy point of contact, not leave people to chase informal channels."
      },
      {
        module: "Act and Rules summary",
        topic: "Before DPBI complaint",
        text: "A beneficiary wants to go straight to the Data Protection Board because she thinks no one will answer her. What sequencing does the approved guidance describe?",
        options: [
          "She must first exhaust Piramal Foundation's grievance mechanism before escalating to DPBI",
          "She can approach DPBI only after a court order is issued",
          "She cannot raise a DPBI complaint until the May 13, 2027 full-compliance date arrives",
          "She may complain only if more than 100 people were affected by the same issue"
        ],
        correct: 0,
        explanation: "The source pack says Data Principals should use the organisation's grievance process first, and then escalate to DPBI if unsatisfied."
      },
      {
        module: "Act and Rules summary",
        topic: "Penalty comparison",
        text: "Which lapse carries the highest maximum penalty in the approved summary's enforcement table?",
        options: [
          "Failure to implement reasonable security safeguards",
          "Failure to notify a breach",
          "Children's-data violations",
          "Other provisions of the Act or Rules"
        ],
        correct: 0,
        explanation: "The penalty table places inadequate security safeguards at the highest ceiling, up to Rs 250 crore, above breach-notification or children's-data violations."
      },
      {
        module: "Act and Rules summary",
        topic: "SDF watchlist",
        text: "If Piramal Foundation were later notified as a Significant Data Fiduciary, which extra obligation is specifically listed in the source pack?",
        options: [
          "Abolish all data-processor contracts and use only internal systems",
          "Stop all cross-border transfers automatically",
          "Appoint a Data Protection Officer and undergo added oversight duties such as independent audit or DPIA requirements",
          "Replace every consent notice with one national standard form"
        ],
        correct: 2,
        explanation: "The SDF note lists added duties such as a DPO, independent data auditor, and annual DPIA-style oversight if the government designates the organisation as an SDF."
      },
      {
        module: "Compliance timeline",
        topic: "Phase I reality",
        text: "Why does the timeline tell teams not to treat DPDP as a distant 2027-only issue?",
        options: [
          "Because the Board was already constituted on November 13, 2025 and grievance complaints are already possible",
          "Because every rule, including full notice and erasure duties, took effect on the same day in 2025",
          "Because all organisations became Significant Data Fiduciaries automatically in 2025",
          "Because the restricted-country list for transfers was published immediately with no further action needed"
        ],
        correct: 0,
        explanation: "The timeline says Phase I is already in force: the DPBI exists, complaints are live, and teams should not wait until the later full-compliance deadline to prepare."
      }
    ]
  },
  {
    number: 57,
    slug: "bihar-photo-consent-boundaries",
    shortTitle: "Bihar Photo Consent Boundaries",
    pageTitle: "DPDP Quiz 57 - Bihar Photo Consent Boundaries",
    eyebrow: "DPDP Quiz 57 | Bihar Photo Consent Boundaries",
    heroTitle: "Bihar Photo Consent Boundaries: Care Context, Storytelling Use, and Parent Approval",
    heroIntro: "This next queued set moves into a Bihar field setting. It tests whether teams separate direct service activity from photography, donor storytelling, and child-media use that require their own consent decision.",
    cardDescription: "Five Bihar-focused questions on child photos, care-versus-reporting boundaries, donor-use consent, refusal handling, and safe field media practice.",
    audience: "Karuna Fellows, Gandhi Fellows, Program Officers, and communications-aware field teams",
    focus: "Photography consent, children's data boundaries, refusal handling, and purpose-specific media use",
    resultSummary: "This set reinforces that direct care activity does not automatically authorise photography, donor storytelling, or child-media reuse. Those uses need their own clear consent path.",
    topics: [
      { label: "Location", text: "Bihar health and community field settings where photos and stories are often requested" },
      { label: "People Role", text: "Fellows and Programme Officers balancing service delivery with documentation requests" },
      { label: "Focus", text: "Child-photo consent, separate media purposes, and respectful refusal handling" }
    ],
    questions: [
      {
        module: "Consent templates",
        topic: "Donor-report photo",
        text: "At a maternal-health visit in Bihar, a field team wants to photograph a beneficiary for a donor report after finishing the service interaction. Which approach best fits the approved source pack?",
        options: [
          "Use a separate photography consent explanation because donor-report use is a distinct purpose",
          "Rely on the service interaction alone because the beneficiary already spoke with the team",
          "Take the photo first and explain later if the donor asks questions",
          "Avoid naming the beneficiary and treat the image as outside DPDP automatically"
        ],
        correct: 0,
        explanation: "The media-consent template treats report or publicity use as a separate purpose. Service delivery alone does not cover donor-facing photography."
      },
      {
        module: "Children's data",
        topic: "Child in nutrition camp photo",
        text: "A child at a nutrition camp is receiving care. The team also wants a close-up photograph for future awareness materials. What is the safest interpretation from the listed sources?",
        options: [
          "The healthcare context covers both treatment and future awareness photography",
          "Parental or guardian consent is still needed for the photograph because it goes beyond direct care",
          "The child may give valid consent alone if they agree verbally",
          "Photography is allowed automatically if the child's name is omitted from the caption"
        ],
        correct: 1,
        explanation: "The 4th Schedule care exemption is limited to health-service delivery. Photography for later materials is a separate use and still needs parent or guardian consent."
      },
      {
        module: "Consent templates",
        topic: "Right to say no",
        text: "A beneficiary agrees to enrolment but says she does not want any photograph taken. How should the team handle that response?",
        options: [
          "Record that refusal and continue with the enrolment if the service can proceed without the photo",
          "Tell her photography is mandatory for proof of participation",
          "Take one photo only for internal records without mentioning it",
          "Postpone all service delivery until she changes her mind"
        ],
        correct: 0,
        explanation: "The source pack says people can refuse media use without losing services. Consent must be free and not bundled as a condition for unrelated benefits."
      },
      {
        module: "Learning modules",
        topic: "Voice and image distinction",
        text: "Why does the source pack ask teams to treat audio, video, and photographs carefully even when programme work is legitimate?",
        options: [
          "Because media is personal data when people are identifiable and often serves a different purpose from service delivery",
          "Because media is outside DPDP unless paired with Aadhaar",
          "Because only printed photographs create privacy obligations",
          "Because field teams may always record for later training use without a separate check"
        ],
        correct: 0,
        explanation: "The learning modules say identifiable photographs, videos, and voice recordings are personal data and often require purpose-specific consent."
      },
      {
        module: "Gandhi Fellow guidance",
        topic: "Casual field sharing",
        text: "After taking consented event photos, a fellow wants to post them in a broad WhatsApp group for quick selection. Which answer best matches the approved guidance?",
        options: [
          "That is fine because the photos were already consented for any team use",
          "It remains risky because broad messaging groups are not the default controlled channel for personal data sharing",
          "It becomes safe if the message is deleted within 24 hours",
          "It is required so every district can see the documentation immediately"
        ],
        correct: 1,
        explanation: "The learning pack repeatedly treats casual WhatsApp-style sharing as an exposure risk. Consent to capture does not mean any later distribution channel is appropriate."
      }
    ]
  },
  {
    number: 58,
    slug: "retention-cleanup-checkpoint",
    shortTitle: "Retention Cleanup Checkpoint",
    pageTitle: "DPDP Quiz 58 - Retention Cleanup Checkpoint",
    eyebrow: "DPDP Quiz 58 | Retention Cleanup Checkpoint",
    heroTitle: "Retention Cleanup Checkpoint: When Purpose Ends and Copies Must Go",
    heroIntro: "This queued set returns to the data lifecycle. It focuses on retention policy discipline, pre-erasure notice, and cleaning up local or duplicate copies once programme purpose has been served.",
    cardDescription: "Five lifecycle questions on purpose completion, 48-hour pre-erasure notice, local-copy cleanup, legal-retention exceptions, and documenting deletion triggers.",
    audience: "MIS owners, Program Officers, operations leads, and governance reviewers",
    focus: "Rule 8 retention discipline, erasure triggers, and reducing unnecessary duplicate copies",
    resultSummary: "This set reinforces that retention is not indefinite. Teams need a documented policy, a trigger for erasure, and discipline around removing extra copies once they are no longer needed.",
    topics: [
      { label: "Project Stage", text: "End-of-use retention review, erasure planning, and duplicate-copy cleanup" },
      { label: "Obligation Area", text: "Rule 8 retention, pre-erasure notice, and lawful-retention exceptions" },
      { label: "Focus", text: "Purpose completion, local deletions, user notice, and policy-backed timing" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "When erasure starts",
        text: "According to the approved summary, which event can trigger erasure of personal data first?",
        options: [
          "Only the end of a five-year internal archive period",
          "Either withdrawal of consent or the point when the specified purpose is no longer being served, whichever comes earlier",
          "Only a written order from the DPBI",
          "Only after a separate donor approval cycle"
        ],
        correct: 1,
        explanation: "Section 8(7) and Rule 8 in the approved summary say data should be erased when consent is withdrawn or the specified purpose is no longer being served, unless law requires retention."
      },
      {
        module: "Act and rules summary",
        topic: "Pre-erasure message",
        text: "Before automated erasure, what notice period does the source pack say should be given to the Data Principal?",
        options: [
          "No notice period is needed",
          "Seven business days",
          "48 hours",
          "Only one month before year-end"
        ],
        correct: 2,
        explanation: "The approved summary states that Data Principals should be notified at least 48 hours before erasure."
      },
      {
        module: "Data audit checklist",
        topic: "Technical enforcement",
        text: "Which checklist question best shows whether a platform can actually honour a deletion obligation instead of only promising one?",
        options: [
          "Whether individual records can be deleted on request",
          "Whether the dashboard uses the orange brand colour",
          "Whether the programme has more than one district lead",
          "Whether the server room is in the same building as finance"
        ],
        correct: 0,
        explanation: "The audit checklist explicitly asks whether individual records can be deleted on request, which is the technical backbone of a real rights and retention process."
      },
      {
        module: "Data audit checklist",
        topic: "Duplicate local copies",
        text: "A programme has completed analysis and still keeps beneficiary exports on multiple laptops \"for convenience.\" What is the safer source-based view?",
        options: [
          "Extra copies are acceptable if staff promise not to open them often",
          "Those duplicate copies should be reviewed and removed once they are no longer needed for the stated purpose",
          "Local copies must always be kept longer than the main system record",
          "Retention rules apply only to the central server, not to staff devices"
        ],
        correct: 1,
        explanation: "The source pack links retention to purpose and minimisation. Unnecessary duplicate local copies increase exposure and should not linger after the work is complete."
      },
      {
        module: "Act and rules summary",
        topic: "Legal-retention limit",
        text: "When can Piramal Foundation keep data even after a person asks for deletion or the main purpose appears finished?",
        options: [
          "Whenever a team leader feels it may be useful later",
          "Only when retention is required by law",
          "Whenever the data was first collected through a government-linked programme",
          "Only if the same record has already been backed up three times"
        ],
        correct: 1,
        explanation: "The approved summary allows continued retention only where law requires it. Internal convenience is not a lawful retention basis."
      }
    ]
  },
  {
    number: 59,
    slug: "developer-abdm-consent-gap",
    shortTitle: "Developer ABDM Consent Gap",
    pageTitle: "DPDP Quiz 59 - Developer ABDM Consent Gap",
    eyebrow: "DPDP Quiz 59 | Developer ABDM Consent Gap",
    heroTitle: "Developer ABDM Consent Gap: DPDP Layering, Logs, and Role Controls",
    heroIntro: "This queued set returns to a developer lens. It tests whether platform teams can spot where ABDM-era flows may still need DPDP-specific work around notice, withdrawal, logging, and role-based access.",
    cardDescription: "Five developer questions on ABDM notice gaps, easy withdrawal, one-year logs, RBAC, and when to escalate new child-data or Aadhaar features.",
    audience: "Developers, platform owners, IT governance leads, and digital-health reviewers",
    focus: "Privacy-by-design, ABDM overlap, access controls, and escalation of high-risk features",
    resultSummary: "This set reinforces that developers cannot assume a pre-existing health-data flow is fully DPDP-complete. Notice wording, withdrawal ease, logging, and role controls still need explicit review.",
    topics: [
      { label: "People Role", text: "Developers and platform owners responsible for privacy-by-design decisions" },
      { label: "Platform Context", text: "ABDM, AMRIT, and health-data systems with layered consent and access logic" },
      { label: "Focus", text: "Rule 3 notice fit, one-year logs, RBAC, and escalation of high-risk features" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "ABDM review question",
        text: "The approved developer guidance says ABDM consent should be treated as complementary to DPDP until what kind of check is completed?",
        options: [
          "A review of whether the notice satisfies Rule 3 and whether withdrawal remains as easy as giving consent",
          "A review of whether the platform has a dark-mode setting",
          "A review of donor branding on every patient screen",
          "A review confirming that every record is stored only on paper"
        ],
        correct: 0,
        explanation: "The developer guidance calls out ABDM-specific gap checks around Rule 3 notice requirements and the Section 6(4) withdrawal standard."
      },
      {
        module: "Role guidance",
        topic: "High-risk feature escalation",
        text: "Which new feature should a developer escalate immediately under the role guidance rather than treat as ordinary scope?",
        options: [
          "A minor spacing change on a dashboard",
          "A feature that would process children's data or Aadhaar-linked information in a new way",
          "A report export that contains no personal data at all",
          "A logo update for the public homepage"
        ],
        correct: 1,
        explanation: "The developer quick card specifically says to escalate new features involving Aadhaar, biometrics, children's data, or potential breaches."
      },
      {
        module: "Data audit checklist",
        topic: "Log retention baseline",
        text: "A platform currently overwrites access logs after 90 days. What does the approved source pack indicate?",
        options: [
          "That is enough because only breaches need longer records",
          "Logs should be retained for at least one year",
          "Logs can be removed immediately if backups exist",
          "No retention rule applies until Significant Data Fiduciary status is notified"
        ],
        correct: 1,
        explanation: "Rule 6 in the approved materials sets a one-year minimum for logs and personal data from the date of processing."
      },
      {
        module: "Data audit checklist",
        topic: "Access restriction",
        text: "Which audit question best captures the DPDP reason for implementing strong RBAC on a health platform?",
        options: [
          "Whether access is limited to those who actually need the data for their role",
          "Whether every staff member can browse all records for convenience",
          "Whether each login page uses a different accent colour",
          "Whether reports are printed before they are viewed"
        ],
        correct: 0,
        explanation: "The checklist and role guidance both treat least-privilege access as a central Rule 6 safeguard."
      },
      {
        module: "Role guidance",
        topic: "Withdrawal friction",
        text: "If a product flow makes it much harder to withdraw consent than to give it, what is the strongest source-based concern?",
        options: [
          "That is acceptable because health systems always prioritise collection",
          "It conflicts with the requirement that withdrawal be as easy as giving consent",
          "It matters only for employees, not beneficiaries",
          "It matters only after a DPBI complaint is already filed"
        ],
        correct: 1,
        explanation: "The approved pack restates Section 6(4): withdrawal should be as easy as giving consent, so friction-heavy designs need correction."
      }
    ]
  },
  {
    number: 60,
    slug: "child-health-care-boundary",
    shortTitle: "Child Health Care Boundary",
    pageTitle: "DPDP Quiz 60 - Child Health Care Boundary",
    eyebrow: "DPDP Quiz 60 | Child Health Care Boundary",
    heroTitle: "Child Health Care Boundary: What the Care Exemption Covers and What It Does Not",
    heroIntro: "This queued set narrows in on children's data. It checks whether teams can distinguish direct care from MIS, photography, and broader programme uses that still need parent-facing consent or documentation.",
    cardDescription: "Five child-data questions on direct care exemptions, MIS entry scope, parent approval, prohibited profiling, and education or care-context limits.",
    audience: "Karuna Fellows, child-health teams, education-linked staff, and programme supervisors",
    focus: "Children's data exemptions, parent consent boundaries, and prohibited harmful processing",
    resultSummary: "This set reinforces the bright line in the approved pack: direct care or permitted institutional contexts may be exempt, but broader programme, media, and profiling uses are not automatically covered.",
    topics: [
      { label: "Obligation Area", text: "Section 9 children's-data duties and 4th Schedule care or education exemptions" },
      { label: "Field Setting", text: "Child-health camps, school-linked activity, and programme monitoring workflows" },
      { label: "Focus", text: "Care-only processing, parent consent, and banned profiling or tracking" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Default child rule",
        text: "Before processing a child's personal data, what is the general rule stated in the approved summary?",
        options: [
          "The child may always consent alone if they are over 12",
          "Verifiable parental or guardian consent is required unless a listed exemption applies",
          "No consent is required for any non-profit programme",
          "Only schools need to care about children's data"
        ],
        correct: 1,
        explanation: "The approved summary states the general rule clearly: verifiable parental or guardian consent is required before processing a child's personal data, subject to listed exemptions."
      },
      {
        module: "Learning modules",
        topic: "Care versus programme database",
        text: "A Karuna Fellow records a child's nutrition indicators during direct care and later wants to enter those details into a programme MIS for monitoring. How does the source pack frame that shift?",
        options: [
          "The care exemption automatically covers any later database use",
          "Direct care may fall within the health-service exemption, but broader programme recording should be covered by the enrolment or parent-consent path",
          "MIS entry is banned for child data under all circumstances",
          "Once data is typed into ODK it stops being children's data"
        ],
        correct: 1,
        explanation: "The training notes distinguish direct health-service processing from broader monitoring or MIS use, which should be supported by the appropriate consent or programme basis."
      },
      {
        module: "Act and rules summary",
        topic: "Prohibited practice",
        text: "Which use is explicitly prohibited for children's personal data in the approved summary?",
        options: [
          "Behavioural tracking or targeted advertising",
          "Recording a child's weight during direct care",
          "Safety monitoring in a permitted care setting",
          "Education activity tracking in an institution's normal context"
        ],
        correct: 0,
        explanation: "The children's-data section expressly prohibits behavioural tracking, targeted advertising, and profiling likely to harm a child's well-being."
      },
      {
        module: "Learning modules",
        topic: "School activity context",
        text: "What is the careful source-based view of school or child-care activity tracking?",
        options: [
          "It can fall within the listed institutional exemption, but teams should stay within that education or care purpose",
          "It automatically authorises donor-storytelling use of the same data",
          "It eliminates the need for any later rights handling",
          "It allows child data to be shared with any outside partner"
        ],
        correct: 0,
        explanation: "The approved sources note that educational institutions and care settings have specific exemptions, but the processing should stay within that permitted purpose."
      },
      {
        module: "Consent templates",
        topic: "Child photograph",
        text: "If a programme wants to use a child's identifiable photograph in training or reporting materials, what does the template pack expect?",
        options: [
          "Parent or guardian sign-off through the media consent route",
          "Only the child's oral agreement",
          "No separate step if the image is helpful to the programme",
          "A decision made only by the photographer"
        ],
        correct: 0,
        explanation: "The photography template explicitly routes child media use through parent or guardian consent."
      }
    ]
  },
  {
    number: 61,
    slug: "beginner-rights-routing",
    shortTitle: "Beginner Rights Routing",
    pageTitle: "DPDP Quiz 61 - Beginner Rights Routing",
    eyebrow: "DPDP Quiz 61 | Beginner Rights Routing",
    heroTitle: "Beginner Rights Routing: What to Log, Who to Escalate, and What Not to Promise",
    heroIntro: "This queued set lowers the difficulty level and returns to everyday rights handling. It checks whether frontline teams can recognise access, correction, erasure, and grievance requests without improvising unsafe answers.",
    cardDescription: "Five beginner questions on rights recognition, logging basics, escalation routes, lawful-retention limits, and the 90-day response window.",
    audience: "New learners, frontline implementors, Fellows, and supervisors",
    focus: "Access, correction, erasure, grievance intake, and disciplined request escalation",
    resultSummary: "This set reinforces that staff do not need to solve every rights request on the spot. They need to recognise it, log it properly, and route it through the formal response path.",
    topics: [
      { label: "Difficulty", text: "Beginner-level recognition of rights requests and safe frontline responses" },
      { label: "People Role", text: "Fellows, helpline staff, and implementors receiving requests first" },
      { label: "Focus", text: "Logging, escalation, 90-day response timing, and no off-the-cuff promises" }
    ],
    questions: [
      {
        module: "Act and rules summary",
        topic: "Right to access",
        text: "A beneficiary asks, \"What data do you have about me and who have you shared it with?\" Which DPDP right is that closest to?",
        options: [
          "Right to Access",
          "Only a media-consent request",
          "A cross-border transfer objection",
          "A request that cannot be recognised until a lawyer writes in"
        ],
        correct: 0,
        explanation: "The approved summary describes the right to know what data is held, how it is used, and who it has been shared with as the Right to Access."
      },
      {
        module: "Learning modules",
        topic: "Frontline behaviour",
        text: "When a frontline worker does not know the system answer to a beneficiary's rights request, what is the safest approved response?",
        options: [
          "Guess based on memory so the person gets a quick answer",
          "Record the request and escalate it through the supervisor or privacy route",
          "Ignore the request unless it is repeated three times",
          "Promise immediate deletion without checking whether retention is required by law"
        ],
        correct: 1,
        explanation: "The learning modules repeatedly instruct frontline staff to log the request and escalate it instead of guessing or making unsupported commitments."
      },
      {
        module: "Consent templates",
        topic: "Minimum request record",
        text: "Which detail belongs in the approved rights-request record template?",
        options: [
          "The response due date",
          "Only the district's weather conditions",
          "Only the beneficiary's nickname",
          "A list of unrelated programme milestones"
        ],
        correct: 0,
        explanation: "The rights-request template includes the request date, request type, escalation details, and the response due date."
      },
      {
        module: "Act and rules summary",
        topic: "When deletion may be refused",
        text: "If a beneficiary asks for deletion, when does the source pack clearly allow continued retention?",
        options: [
          "When a team hopes the data may be useful in a future project",
          "When retention is required by law",
          "Whenever the data relates to health",
          "Whenever the request arrives by phone instead of email"
        ],
        correct: 1,
        explanation: "The approved summary says data may be retained despite a deletion request only where law requires it."
      },
      {
        module: "Act and rules summary",
        topic: "Response window",
        text: "What is the maximum response period the approved pack gives for grievance handling?",
        options: [
          "24 hours",
          "30 days",
          "90 days",
          "One full financial year"
        ],
        correct: 2,
        explanation: "The rights and grievance sections state that grievances should be resolved within 90 days."
      }
    ]
  },
  {
    number: 62,
    slug: "sitamarhi-ai-didi-audio",
    shortTitle: "Sitamarhi AI Didi Audio",
    pageTitle: "DPDP Quiz 62 - Sitamarhi AI Didi Audio",
    eyebrow: "DPDP Quiz 62 | Sitamarhi AI Didi Audio",
    heroTitle: "Sitamarhi AI Didi Audio: Voice Consent, Retention, and Partnership Clarity",
    heroIntro: "This queued set uses the AI Didi and JEEViKA setting from the approved pack. It checks whether teams treat identifiable voice data carefully, define retention, and clarify partner roles before wider reuse.",
    cardDescription: "Five Sitamarhi-style questions on voice recordings, identifiable audio, retention policies, partner role clarity, and separate consent for AI or storytelling use.",
    audience: "AI Didi teams, Program Officers, JEEViKA-facing staff, and audio-data reviewers",
    focus: "Audio consent, purpose limitation, retention discipline, and partnership-role clarity",
    resultSummary: "This set reinforces that voice recordings are personal data when people are identifiable, and that audio use, retention, and partner access all need explicit discipline.",
    topics: [
      { label: "Location", text: "Sitamarhi or similar AI Didi field settings involving Bank Sakhi voice interactions" },
      { label: "Obligation Area", text: "Audio consent, retention policy, and partner role clarification before reuse" },
      { label: "Focus", text: "Identifiable voice data, sharing limits, and documented purpose" }
    ],
    questions: [
      {
        module: "Learning modules",
        topic: "Is voice personal data",
        text: "In the approved learning pack, how should an identifiable Bank Sakhi voice recording be treated?",
        options: [
          "As personal data that needs a clear purpose and consent where required",
          "As non-personal data because it is only sound",
          "As automatically anonymised once stored digitally",
          "As outside DPDP unless linked to a written transcript"
        ],
        correct: 0,
        explanation: "The learning modules explicitly say identifiable voice recordings are personal data."
      },
      {
        module: "Learning modules",
        topic: "Storytelling versus programme use",
        text: "A team already records voice samples for one programme task and now wants to reuse them in a public success-story clip. What is the safer source-based view?",
        options: [
          "The new storytelling use should be treated as a separate purpose and not assumed from the original recording context",
          "Any earlier recording consent covers unlimited future media use",
          "Public storytelling is allowed automatically if the speaker is praised positively",
          "Audio clips are exempt from purpose limits if the programme is government-linked"
        ],
        correct: 0,
        explanation: "The source pack rejects blanket future-use logic. Reuse for storytelling is a separate purpose that should not be assumed from the original programme recording."
      },
      {
        module: "Compliance timeline",
        topic: "Retention policy readiness",
        text: "Which AI Didi readiness task is specifically listed in the timeline table?",
        options: [
          "Audio or video data retention policy",
          "Mandatory publication of all raw training audio online",
          "Automatic deletion of every recording the same day",
          "A ban on any field audio collection"
        ],
        correct: 0,
        explanation: "The timeline's AI Didi section explicitly calls for an audio or video data retention policy."
      },
      {
        module: "Compliance timeline",
        topic: "JEEViKA role question",
        text: "What partnership question does the approved timeline say should be clarified for JEEViKA-linked work?",
        options: [
          "Whether JEEViKA is acting as joint Data Fiduciary or Data Processor",
          "Whether JEEViKA should replace all field devices with paper only",
          "Whether JEEViKA must become a Consent Manager immediately",
          "Whether JEEViKA can bypass grievance handling because it is state-linked"
        ],
        correct: 0,
        explanation: "The compliance timeline specifically flags the need to clarify whether JEEViKA is a joint Data Fiduciary or a Data Processor in the arrangement."
      },
      {
        module: "Consent templates",
        topic: "Refusal of recording",
        text: "If a participant agrees to the programme interaction but refuses audio recording, what does the source pack support?",
        options: [
          "Respect the refusal and avoid recording if the interaction can proceed without it",
          "Record anyway because voice improves training quality",
          "End all programme support immediately",
          "Treat silence as consent because the person stayed in the room"
        ],
        correct: 0,
        explanation: "The consent and learning guidance says consent must be affirmative and free. If someone refuses the recording, staff should not force it."
      }
    ]
  },
  {
    number: 63,
    slug: "bi-analyst-small-cell-guardrails",
    shortTitle: "BI Analyst Small Cell Guardrails",
    pageTitle: "DPDP Quiz 63 - BI Analyst Small Cell Guardrails",
    eyebrow: "DPDP Quiz 63 | BI Analyst Small Cell Guardrails",
    heroTitle: "BI Analyst Small Cell Guardrails: Aggregation, Re-identification, and External Sharing Discipline",
    heroIntro: "This queued set returns to the analyst perspective. It checks whether data teams can choose aggregation over row-level sharing, understand why small cells matter, and recognise where purpose or agreement gaps remain.",
    cardDescription: "Five BI questions on small-cell risk, pseudonymisation limits, partner agreements, research exemptions, and safer aggregate reporting defaults.",
    audience: "BI analysts, donor-reporting teams, evaluation leads, and governance reviewers",
    focus: "Aggregation, re-identification risk, purpose limitation, and external sharing controls",
    resultSummary: "This set reinforces the analyst default from the approved pack: analyse the minimum, share aggregated outputs where possible, and never confuse pseudonymisation with true anonymisation.",
    topics: [
      { label: "People Role", text: "BI and evaluation teams working with programme datasets and donor reporting" },
      { label: "Obligation Area", text: "External sharing discipline, anonymisation, and research or statistical boundaries" },
      { label: "Focus", text: "Small cells, row-level risk, partner agreements, and aggregate-first reporting" }
    ],
    questions: [
      {
        module: "Role guidance",
        topic: "Pseudonymisation limit",
        text: "If analysts replace names with internal IDs but can still reconnect those IDs to people, how does the approved source pack classify the data?",
        options: [
          "Still personal data because the people remain re-identifiable",
          "Fully anonymous once names are removed",
          "Outside DPDP if shared only inside one email thread",
          "Legally identical to district-level aggregation"
        ],
        correct: 0,
        explanation: "The BI guidance says pseudonymisation is not anonymisation. If records can be linked back, the data remains personal data."
      },
      {
        module: "Role guidance",
        topic: "Default donor output",
        text: "What default does the BI quick card recommend for donor reports whenever possible?",
        options: [
          "Aggregated, district-level reporting without individual identifiers",
          "Sharing every row so the donor can run its own checks",
          "Replacing names with initials and treating the file as public-safe",
          "Publishing full extracts once every quarter"
        ],
        correct: 0,
        explanation: "The BI guidance explicitly prefers aggregate donor reporting and avoiding individual identifiers."
      },
      {
        module: "Role guidance",
        topic: "Small-cell protection",
        text: "Why does the approved source pack recommend suppressing very small cells in external reports?",
        options: [
          "Because small groups can make people identifiable even without direct names",
          "Because DPDP bans all statistics below district level",
          "Because donors are not allowed to read percentages",
          "Because cell suppression replaces the need for any security safeguards"
        ],
        correct: 0,
        explanation: "The BI guidance flags small-cell risk because individuals can sometimes be inferred from tiny groups even when direct identifiers are removed."
      },
      {
        module: "Act and rules summary",
        topic: "Research exemption limit",
        text: "Which condition from the approved summary must hold for the research or statistical exemption to fit most cleanly?",
        options: [
          "The processing should not be used to make a decision specific to an individual Data Principal",
          "The data must always be published internationally",
          "The project must collect as many identifiers as possible",
          "The analysis must be completed by a government ministry only"
        ],
        correct: 0,
        explanation: "Section 17(2)(b) in the approved summary is tied to research or statistical use that is not used to make decisions about specific individuals."
      },
      {
        module: "Role guidance",
        topic: "Before partner sharing",
        text: "Before sending individual-level data to an external evaluation partner, which pair of checks does the approved BI guidance treat as essential?",
        options: [
          "Whether the original purpose or consent covers the sharing and whether a data-sharing or processing agreement is in place",
          "Whether the partner promises to respond quickly on email and whether the file is under 5 MB",
          "Whether the partner is outside India and whether the data contains at least one chart",
          "Whether the analyst personally trusts the receiving team"
        ],
        correct: 0,
        explanation: "The BI quick card says external individual-level sharing should be checked for purpose or consent coverage and backed by a formal agreement."
      }
    ]
  },
  {
    number: 64,
    slug: "nikshay-processor-scope",
    shortTitle: "Nikshay Processor Scope",
    pageTitle: "DPDP Quiz 64 - Nikshay Processor Scope",
    eyebrow: "DPDP Quiz 64 | Nikshay Processor Scope",
    heroTitle: "Nikshay Processor Scope: Role Clarity, No Local Copies, and Program-Only Use",
    heroIntro: "This queued set turns to government-linked TB workflows. It checks whether teams can distinguish Piramal Foundation's likely processor role, avoid unnecessary downloads, and stay within authorised programme purpose when using Nikshay-linked data.",
    cardDescription: "Five Nikshay-focused questions on processor-role clarity, written agreements, local-copy limits, authorised access, and programme-only use of TB data.",
    audience: "TB programme teams, Program Officers, Nikshay users, and governance reviewers",
    focus: "Processor-role clarity, authorised access, local-copy restraint, and purpose-bound government-linked data use",
    resultSummary: "This set reinforces that Nikshay-linked access does not create a free-use data pool. Role clarity, written agreements, limited access, and avoiding local downloads remain central.",
    topics: [
      { label: "Obligation Area", text: "Government-linked role clarity, processor agreements, and authorised-use boundaries" },
      { label: "Field Setting", text: "Nikshay, NTEP, and related TB programme data flows" },
      { label: "Focus", text: "No local copies, access restraint, and program-only use of TB records" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "Likely PF role",
        text: "How does the approved Nikshay checklist describe Piramal Foundation's likely position for Nikshay data?",
        options: [
          "Likely a Data Processor for Nikshay data rather than the Data Fiduciary",
          "Always the Significant Data Fiduciary by default",
          "Outside DPDP entirely because the platform is government-run",
          "Automatically a Consent Manager"
        ],
        correct: 0,
        explanation: "The Nikshay checklist notes that Piramal Foundation is likely acting as a Data Processor for Nikshay data rather than the Data Fiduciary."
      },
      {
        module: "Data audit checklist",
        topic: "Formal agreement",
        text: "Which document does the source pack say should exist for Nikshay-linked processing?",
        options: [
          "A written agreement covering Piramal Foundation's processing obligations with the relevant government authority",
          "Only an oral district understanding",
          "A donor newsletter acknowledging the platform",
          "A media consent form for every staff member"
        ],
        correct: 0,
        explanation: "The checklist specifically asks whether a written agreement with NTEP or the relevant authority documents the processing obligations."
      },
      {
        module: "Data audit checklist",
        topic: "Local storage discipline",
        text: "Which checklist item most clearly reflects the safest default for Nikshay data on staff devices?",
        options: [
          "Avoid keeping Nikshay data as local copies on personal devices",
          "Download everything weekly so field teams can browse faster",
          "Move patient lists into personal spreadsheets for convenience",
          "Share screenshots of records in group chats for backup"
        ],
        correct: 0,
        explanation: "The Nikshay checklist asks whether local storage is avoided. Government-linked beneficiary records should not be copied casually onto personal devices."
      },
      {
        module: "Act and rules summary",
        topic: "Use within purpose",
        text: "A team wants to repurpose Nikshay-linked data for an unrelated analytics idea. What is the strongest source-based concern?",
        options: [
          "The data should stay within the authorised NTEP or programme purpose unless a separate lawful basis supports something broader",
          "Government-linked data may always be reused internally for any experiment",
          "Repurposing becomes fine if names are sorted alphabetically",
          "DPDP purpose limits never matter once data comes from a State programme"
        ],
        correct: 0,
        explanation: "The approved materials tie government-linked processing to the original programme or legal purpose. Unrelated reuse should not be assumed."
      },
      {
        module: "Data audit checklist",
        topic: "Authorised users only",
        text: "What access pattern does the Nikshay checklist expect?",
        options: [
          "Nikshay login credentials restricted to authorised staff",
          "Shared district credentials for faster teamwork",
          "One public dashboard with every patient record visible",
          "Open logins for any volunteer during outreach season"
        ],
        correct: 0,
        explanation: "The checklist specifically asks whether Nikshay login access is restricted to authorised staff."
      }
    ]
  },
  {
    number: 65,
    slug: "breach-notification-drill",
    shortTitle: "Breach Notification Drill",
    pageTitle: "DPDP Quiz 65 - Breach Notification Drill",
    eyebrow: "DPDP Quiz 65 | Breach Notification Drill",
    heroTitle: "Breach Notification Drill: Contain Fast, Notify Without Delay, and Preserve Evidence",
    heroIntro: "This queued set returns to incident response with a timing angle. It checks whether teams understand the order of containment, Data Principal notice, initial Board reporting, and evidence preservation when an incident breaks late in the day.",
    cardDescription: "Five breach-response questions on the first hour, wrong-recipient deletion requests, Data Principal notice content, initial Board reporting, and preserving logs before fixes.",
    audience: "Programme leads, IT teams, supervisors, and anyone likely to spot an incident first",
    focus: "Containment order, notification content, evidence preservation, and strict timing discipline",
    resultSummary: "This set reinforces that a clean breach response starts with early containment and evidence preservation, then notification without waiting for the full investigation to finish.",
    topics: [
      { label: "Project Stage", text: "Hour-zero containment, early notification, and the 72-hour reporting window" },
      { label: "Obligation Area", text: "Rule 7 breach notification duties and first-response sequencing" },
      { label: "Focus", text: "Wrong-recipient handling, Data Principal notice, DPBI reporting, and logs" }
    ],
    questions: [
      {
        module: "Breach response SOP",
        topic: "Wrong recipient first step",
        text: "A spreadsheet with beneficiary details goes to the wrong external email address. Which immediate action is specifically listed in the SOP for that kind of breach?",
        options: [
          "Contact the recipient, ask for deletion, and document the response",
          "Wait to see whether the recipient replies after a week",
          "Delete your own sent-mail record so the mistake is less visible",
          "Treat it as harmless unless the recipient confirms opening the file"
        ],
        correct: 0,
        explanation: "For wrong-recipient sharing, the SOP explicitly says to contact the recipient, request deletion, and document the response."
      },
      {
        module: "Breach response SOP",
        topic: "Notice to affected people",
        text: "Which item belongs in the notification to affected Data Principals according to Rule 7 in the approved pack?",
        options: [
          "A description of what happened, likely consequences, mitigation steps, and a contact point",
          "Only a promise that the issue will never happen again",
          "The names of every staff member involved internally",
          "A request that they not discuss the breach with anyone else"
        ],
        correct: 0,
        explanation: "The source pack lists the breach description, likely consequences, mitigation, self-protection guidance, and contact details as required notice elements."
      },
      {
        module: "Breach response SOP",
        topic: "Logs before fixes",
        text: "Why does the technical-response checklist insist on preserving logs before attempting remediation?",
        options: [
          "Because evidence can change or disappear once the system is altered",
          "Because logs are needed only for design aesthetics",
          "Because the DPBI forbids password resets during an incident",
          "Because preserving logs removes the need to notify anyone"
        ],
        correct: 0,
        explanation: "The SOP says to preserve logs before taking action because the evidence may change and is needed to understand scope, timing, and cause."
      },
      {
        module: "Breach response SOP",
        topic: "Initial Board report timing",
        text: "How does the approved SOP frame the timing for the initial notification to the Data Protection Board of India?",
        options: [
          "Without delay, with a practical target within the first six hours",
          "Only after the full 72-hour report is complete",
          "Exactly 30 days after containment",
          "Only if more than one district is involved"
        ],
        correct: 0,
        explanation: "The SOP says the initial notification should go without delay and uses the first six hours as the practical working target."
      },
      {
        module: "Breach response SOP",
        topic: "Awareness trigger",
        text: "What event starts the 72-hour reporting clock in the approved SOP?",
        options: [
          "When any person in Piramal Foundation becomes aware of the breach",
          "When the legal team signs off on the final narrative",
          "When a district office schedules a meeting",
          "When the media asks a question about the incident"
        ],
        correct: 0,
        explanation: "The SOP states that the 72-hour clock starts when any person in Piramal Foundation becomes aware of the breach."
      }
    ]
  },
  {
    number: 66,
    slug: "advanced-audit-evidence-sequencing",
    shortTitle: "Advanced Audit Evidence Sequencing",
    pageTitle: "DPDP Quiz 66 - Advanced Audit Evidence Sequencing",
    eyebrow: "DPDP Quiz 66 | Advanced Audit Evidence Sequencing",
    heroTitle: "Advanced Audit Evidence Sequencing: What to Prove First and What to Remediate Next",
    heroIntro: "This queued advanced set closes the next block with an audit-readiness theme. It checks whether governance teams can prioritise data mapping, access evidence, contract gaps, backup proof, and rights ownership in the order the approved pack expects.",
    cardDescription: "Five advanced audit questions on data inventory, export restrictions, vendor-contract checks, backup restorability, and named rights-handling ownership.",
    audience: "BIDA reviewers, IT governance leads, platform owners, and advanced DPDP learners",
    focus: "Audit evidence, platform inventory, export controls, vendor safeguards, and ownership of rights handling",
    resultSummary: "This set reinforces that audit readiness is evidence-driven: know the data, prove access limits and recoverability, close vendor-security gaps, and assign someone to handle rights requests properly.",
    topics: [
      { label: "Difficulty", text: "Advanced audit-readiness judgement across platform, contract, and rights evidence" },
      { label: "Project Stage", text: "Mid-readiness review before final remediation and full-compliance sign-off" },
      { label: "Focus", text: "Inventory, export controls, backups, vendor safeguards, and named ownership" }
    ],
    questions: [
      {
        module: "Data audit checklist",
        topic: "First inventory proof",
        text: "Which question from the general audit checklist best captures the foundation of all later DPDP controls?",
        options: [
          "Do we know exactly what personal data the platform stores and where it is stored",
          "Do we know the colour theme of each dashboard",
          "Do we know which staff member designed the first form version",
          "Do we know how many unrelated slide decks mention the platform"
        ],
        correct: 0,
        explanation: "The audit checklist begins with data inventory because later notice, sharing, security, and rights controls depend on knowing what data exists and where."
      },
      {
        module: "Data audit checklist",
        topic: "Export restriction evidence",
        text: "For a dashboard or platform, which control best demonstrates that bulk personal-data exports are not open to everyone?",
        options: [
          "Restricted export access for authorised roles, with logging of who downloaded what",
          "A shared team password used for all exports",
          "A verbal request process with no audit trail",
          "An expectation that users remember not to export too much"
        ],
        correct: 0,
        explanation: "The checklist asks whether export access is restricted and whether bulk exports are logged, which is concrete evidence of control."
      },
      {
        module: "Data audit checklist",
        topic: "Backup proof",
        text: "Why does the approved audit checklist ask not only whether backups exist, but whether they are tested for restorability?",
        options: [
          "Because an untested backup may fail when continued processing depends on recovery",
          "Because restorability tests replace the need for encryption",
          "Because only paper systems need recovery planning",
          "Because the law requires weekly restoration screenshots only"
        ],
        correct: 0,
        explanation: "The checklist treats tested backups as part of real operational resilience. A backup that cannot be restored does not provide the safeguard it appears to promise."
      },
      {
        module: "Data audit checklist",
        topic: "Vendor safeguard gap",
        text: "Which contract question appears repeatedly across the approved materials when data is handled by an outside vendor or processor?",
        options: [
          "Whether the contract requires equivalent security safeguards",
          "Whether the vendor uses the same document template as Piramal Foundation",
          "Whether the vendor is willing to present in a workshop",
          "Whether the vendor stores only non-digital information"
        ],
        correct: 0,
        explanation: "The act summary and audit checklist both ask whether data-processor or vendor contracts require equivalent security safeguards."
      },
      {
        module: "Data audit checklist",
        topic: "Rights ownership",
        text: "Which evidence shows that a platform is more ready to handle Data Principal rights requests?",
        options: [
          "A designated person or route for handling access, correction, and deletion requests",
          "A promise that any available staff member can answer from memory",
          "A rule that complaints should always be redirected outside the organisation first",
          "A system where only leadership can see whether requests exist"
        ],
        correct: 0,
        explanation: "The checklist asks whether there is a designated person to handle rights requests, which is core evidence that the process is operational."
      }
    ]
  }
];

// Source: approved data-audit-checklist.md, ODK Collect / ODK Central checklist.
quizCatalog.push({
  number: 67,
  slug: "odk-form-retirement",
  shortTitle: "ODK Form Retirement",
  pageTitle: "DPDP Quiz 67 - ODK Form Retirement",
  eyebrow: "DPDP Quiz 67 | ODK Form Retirement",
  heroTitle: "ODK Form Retirement: Closing the Old Collection Route",
  heroIntro: "Five practical scenarios on retiring outdated ODK forms and controlling the personal data left on field devices.",
  cardDescription: "Five questions on retiring old ODK forms, limiting fields, controlling form management, offline storage, and deleting successfully synced copies.",
  audience: "Field implementors, ODK administrators, and programme teams",
  focus: "Form retirement and local data cleanup",
  resultSummary: "Retirement includes old form versions, unnecessary fields, management permissions, offline periods, and synced device copies.",
  topics: [
    { label: "Project Stage", text: "Retiring and replacing field collection forms" },
    { label: "Platform", text: "ODK Collect and ODK Central" },
    { label: "Focus", text: "Version control, minimal collection, and local copies" }
  ],
  questions: [
    {
      module: "Data audit checklist", topic: "Old version retirement",
      text: "A district replaces an ODK survey with a version that removes unnecessary sensitive fields, but staff can still select the old version. What remains to be done?",
      options: ["Retire the old form version so it no longer provides the outdated collection route", "Keep both versions available indefinitely for convenience", "Rename the old form without changing availability", "Ask staff to erase only the title of the old form"],
      correct: 0,
      explanation: "The ODK checklist explicitly asks whether old form versions with sensitive fields are retired. Issuing a replacement alone leaves that check unresolved."
    },
    {
      module: "Data audit checklist", topic: "Replacement field review",
      text: "While retiring a household form, the team copies every old field into its replacement, including details no longer needed by the programme. Which review should change this design?",
      options: ["Check only whether the new form opens faster", "Keep fields because they were collected previously", "Review each field and retain only the minimum required information", "Make unused fields mandatory to reduce missing values"],
      correct: 2,
      explanation: "The ODK form-minimisation check asks whether forms collect only the minimum required fields. Prior inclusion is not a reason to retain an unnecessary field."
    },
    {
      module: "Data audit checklist", topic: "Form management permission",
      text: "After an ODK form replacement, an account used only for viewing submissions can also change the form configuration. Which checklist item should the administrator investigate?",
      options: ["Whether the account prefers the new question order", "Whether submission access and form management are restricted to authorised staff", "Whether the form has a longer introduction", "Whether every viewer can be given the same editing access"],
      correct: 1,
      explanation: "The ODK Central access-control check covers both submission access and form management. Permissions should match authorised responsibilities."
    },
    {
      module: "Data audit checklist", topic: "Offline period policy",
      text: "A retired survey still has unsynced personal-data forms on several phones. The team has no rule for how long forms may remain offline. Which operational gap does this reveal?",
      options: ["Every unsynced form must be made public", "Offline forms are outside the platform review", "The checklist sets the same fixed offline duration for every programme", "The team needs to define and review its maximum offline period policy"],
      correct: 3,
      explanation: "The ODK checklist asks how long data stays on devices before sync and whether a maximum offline period policy exists. It does not prescribe one universal duration."
    },
    {
      module: "Data audit checklist", topic: "Successful sync cleanup",
      text: "An administrator confirms that the last submissions from an old ODK form have successfully synced. Personal-data copies remain on the field tablets. Which remaining retirement action matches the checklist?",
      options: ["Delete the successfully synced personal-data forms from the devices under the established process", "Keep all copies indefinitely because the form is retired", "Email the local copies to every field worker", "Treat successful sync as proof that the device copies no longer exist"],
      correct: 0,
      explanation: "The ODK checklist specifically checks deletion of forms containing personal data from devices after successful sync. Syncing does not itself demonstrate local deletion."
    }
  ]
});

// Source: approved role-guidance.md, Karuna Fellow Quick Card.
quizCatalog.push({
  "number": 68,
  "slug": "karuna-fellow-escalation-judgment",
  "shortTitle": "Karuna Fellow Escalation Judgment",
  "pageTitle": "DPDP Quiz 68 - Karuna Fellow Escalation Judgment",
  "eyebrow": "DPDP Quiz 68 | Karuna Fellow Escalation Judgment",
  "heroTitle": "Karuna Fellow Escalation Judgment",
  "heroIntro": "Five field scenarios on responding to privacy concerns during health outreach.",
  "cardDescription": "Five questions on distress during collection, removal requests, suspected access, third-party demands, and witnessed verbal consent.",
  "audience": "Karuna Fellows and health outreach teams",
  "focus": "Respectful responses and privacy escalation",
  "resultSummary": "Recognise when to pause, document a request, and involve the appropriate programme or breach-response contact.",
  "topics": [
    {
      "label": "Role",
      "text": "Karuna Fellow"
    },
    {
      "label": "Setting",
      "text": "Health outreach visits"
    },
    {
      "label": "Focus",
      "text": "Privacy concerns and escalation"
    }
  ],
  "questions": [
    {
      "module": "Role guidance",
      "topic": "Distress during collection",
      "text": "During an outreach visit, a family becomes distressed when a Karuna Fellow starts asking for health details. Which response follows the role card?",
      "options": [
        "Finish the questionnaire before addressing the concern",
        "Stop collection, reassure the family, and escalate",
        "Ask a neighbour to supply the missing answers",
        "Record the family as having consented because they attended"
      ],
      "correct": 1,
      "explanation": "The Karuna Fellow escalation guidance says to stop, reassure, and escalate when a beneficiary or family member is distressed about data collection."
    },
    {
      "module": "Role guidance",
      "topic": "Removal request",
      "text": "At the next home visit, a participant asks a Karuna Fellow to remove her from the programme records. What should the Fellow do with this request?",
      "options": [
        "Log the request and escalate to the Program Officer",
        "Promise that every copy has already been deleted",
        "Wait until several participants make the same request",
        "Explain that only technical staff may raise a request"
      ],
      "correct": 0,
      "explanation": "The role card instructs Karuna Fellows to log removal requests and escalate them to the Program Officer, rather than dismissing them or promising unverified deletion."
    },
    {
      "module": "Role guidance",
      "topic": "Suspected unauthorised access",
      "text": "A Karuna Fellow suspects someone without permission has viewed camp health records. Which escalation route does the role guidance specify?",
      "options": [
        "Mention it only at the next routine team meeting",
        "Ask the suspected viewer to decide whether escalation is needed",
        "Escalate to the Program Officer and trigger the breach SOP",
        "Wait for proof that the records were copied"
      ],
      "correct": 2,
      "explanation": "The role card directs suspected unauthorised access to the Program Officer and the breach SOP. Suspicion should be escalated rather than held until copying is proven."
    },
    {
      "module": "Role guidance",
      "topic": "Third-party demand",
      "text": "An employer calls a Karuna Fellow asking for a worker's health information, without the worker's knowledge. What is the appropriate immediate response?",
      "options": [
        "Share the record because the caller employs the worker",
        "Share a photograph of the record instead of the file",
        "Let the caller choose which fields are needed",
        "Do not share the information; escalate the request"
      ],
      "correct": 3,
      "explanation": "The Karuna Fellow guidance says not to share health information with a third party without the beneficiary's knowledge and to escalate such requests."
    },
    {
      "module": "Role guidance",
      "topic": "Witnessed verbal consent",
      "text": "A participant who cannot read or sign agrees after the Karuna Fellow reads and explains the notice in her language. Which record best matches the role card?",
      "options": [
        "Only a tick beside the participant's name",
        "The date, location, witness name, and what the participant consented to",
        "A general statement that everyone at the visit agreed",
        "A note of the Fellow's travel time only"
      ],
      "correct": 1,
      "explanation": "For verbal consent, the role card specifies a witness and documentation of the date, location, witness name, and what was consented to, using the verbal-consent template."
    }
  ]
});

// Source: approved data-audit-checklist.md, Custom MIS / Program Dashboards Checklist.
quizCatalog.push({
  "number": 69,
  "slug": "dashboard-audit-readiness",
  "shortTitle": "Dashboard Audit Readiness",
  "pageTitle": "DPDP Quiz 69 - Dashboard Audit Readiness",
  "eyebrow": "DPDP Quiz 69 | Dashboard Audit Readiness",
  "heroTitle": "Dashboard Audit Readiness",
  "heroIntro": "Five scenarios on reviewing a programme dashboard before an audit.",
  "cardDescription": "Five questions on dashboard data sources, aggregated reports, export controls, hosting records, and vendor safeguards.",
  "audience": "Programme dashboard owners and audit teams",
  "focus": "Custom MIS and dashboard audit evidence",
  "resultSummary": "Check the data feeding a dashboard, the reports leaving it, export permissions, hosting details, and vendor security terms.",
  "topics": [
    {
      "label": "Obligation Area",
      "text": "Audit readiness"
    },
    {
      "label": "Platform",
      "text": "Custom MIS and programme dashboards"
    },
    {
      "label": "Focus",
      "text": "Data flows and safeguards"
    }
  ],
  "questions": [
    {
      "module": "Data audit checklist",
      "topic": "Source documentation",
      "text": "An audit pack lists dashboard chart titles but does not identify the personal data feeding the MIS. What should the owner add?",
      "options": [
        "A list of chart colours",
        "Documentation of the personal data sources feeding the dashboard",
        "Only the dashboard launch date",
        "A screenshot of the login page"
      ],
      "correct": 1,
      "explanation": "The custom MIS checklist asks whether the personal data feeding the dashboard or MIS is documented. Chart titles alone do not answer that question."
    },
    {
      "module": "Data audit checklist",
      "topic": "Standard report aggregation",
      "text": "A routine dashboard report sends named beneficiary rows to analysts who need programme totals. Which checklist-aligned change should be reviewed?",
      "options": [
        "Add a confidentiality footer and leave the report unchanged",
        "Ask each analyst to hide names after receipt",
        "Aggregate the standard report without individual identifiers before it reaches analysts",
        "Replace the report title with a generic name"
      ],
      "correct": 2,
      "explanation": "The custom MIS checklist asks whether standard reports are already aggregated, with no individual identifiers, before reaching analysts."
    },
    {
      "module": "Data audit checklist",
      "topic": "Bulk export evidence",
      "text": "A dashboard restricts bulk downloads to authorised roles, but nobody can establish which exports occurred. Which additional check remains open?",
      "options": [
        "Whether bulk exports are logged",
        "Whether downloads use shorter filenames",
        "Whether all staff can export instead",
        "Whether charts are sorted alphabetically"
      ],
      "correct": 0,
      "explanation": "The dashboard checklist checks both restrictions on bulk exports and logging. Restricting permissions does not demonstrate that exports are logged."
    },
    {
      "module": "Data audit checklist",
      "topic": "Hosting documentation",
      "text": "An MIS owner records only the hosting product name and says the cloud region is irrelevant to the audit. Which documentation would satisfy the hosting check more fully?",
      "options": [
        "The vendor logo alone",
        "The colour of the hosting console",
        "The number of dashboard tabs",
        "The hosting location, cloud region, and vendor"
      ],
      "correct": 3,
      "explanation": "The custom MIS checklist asks where the MIS is hosted, including cloud region and vendor, and whether this is documented. It does not say that every foreign hosting arrangement is prohibited."
    },
    {
      "module": "Data audit checklist",
      "topic": "Vendor terms",
      "text": "A dashboard vendor contract covers uptime and invoices but contains no DPDP security terms. Which audit action addresses the identified gap?",
      "options": [
        "Treat uptime commitments as complete privacy safeguards",
        "Review and include DPDP security requirements in the vendor contract",
        "Remove the vendor name from the audit pack",
        "Close the item because invoices are paid"
      ],
      "correct": 1,
      "explanation": "The custom MIS checklist explicitly asks whether the vendor contract includes DPDP security requirements. Commercial and availability terms alone do not establish this."
    }
  ]
});

// Source: approved consent-templates.md, Templates 1, 3, and 4.
quizCatalog.push({
  "number": 70,
  "slug": "rajasthan-consent-record-handoff",
  "shortTitle": "Rajasthan Consent Record Handoff",
  "pageTitle": "DPDP Quiz 70 - Rajasthan Consent Record Handoff",
  "eyebrow": "DPDP Quiz 70 | Rajasthan Consent Record Handoff",
  "heroTitle": "Rajasthan Consent Record Handoff",
  "heroIntro": "Five scenarios on handing over clear, complete consent records between field teams in Rajasthan.",
  "cardDescription": "Five questions on regional-language notices, verbal response records, partial refusals, sharing disclosures, and withdrawal during field-team handover.",
  "audience": "Field teams and programme supervisors",
  "focus": "Consent documentation at field-team handover",
  "resultSummary": "Keep the explanation, response, scope, recipients, and withdrawal route clear when consent records change hands.",
  "topics": [
    {
      "label": "Field Setting",
      "text": "Rajasthan programme team handover"
    },
    {
      "label": "Project Stage",
      "text": "Consent record handoff"
    },
    {
      "label": "Focus",
      "text": "Consent templates and documentation"
    }
  ],
  "questions": [
    {
      "module": "Consent templates",
      "topic": "Language preparation",
      "text": "A new Rajasthan outreach team receives the Hindi placeholder consent structure and plans to print it with English field labels still present. What preparation follows the template guidance?",
      "options": [
        "Use it unchanged because the heading is Hindi",
        "Arrange a full translation by a qualified translator and adapt the notice to the programme",
        "Remove the data-field list to shorten it",
        "Ask beneficiaries to sign before translating"
      ],
      "correct": 1,
      "explanation": "Template 3 is a placeholder structure, and the guidance calls for a full Hindi translation by a qualified translator. Templates must also be adapted to the programme and data collected."
    },
    {
      "module": "Consent templates",
      "topic": "Exact verbal response",
      "text": "At handover, a verbal-consent record says only \"participant cooperative\" instead of recording what the person said. Which entry should the team seek to document?",
      "options": [
        "The beneficiary's actual verbal response to the explained notice",
        "The collector's opinion of the beneficiary",
        "Only the duration of the visit",
        "A supervisor's assumed agreement"
      ],
      "correct": 0,
      "explanation": "The verbal-consent template includes the beneficiary's verbal response and asks staff to record the exact words, rather than substituting an impression of cooperation."
    },
    {
      "module": "Consent templates",
      "topic": "Partial refusal record",
      "text": "During a Rajasthan enrolment visit, a beneficiary agrees to the listed programme collection but declines one part. What should the outgoing team preserve in the verbal-consent handover record?",
      "options": [
        "A single statement that all parts were accepted",
        "Only the programme name",
        "A note of the part the beneficiary declined",
        "No record until the next visit"
      ],
      "correct": 2,
      "explanation": "The verbal-consent record explicitly includes a note if the beneficiary declined any part. Preserving that detail keeps the consent record faithful to the response."
    },
    {
      "module": "Consent templates",
      "topic": "Sharing explanation",
      "text": "An incoming field team finds an enrolment notice that explains the purpose but leaves \"Who will see this information\" blank. Which correction follows the beneficiary template?",
      "options": [
        "Replace the blank with \"anyone interested\"",
        "Leave recipients unspecified if a signature exists",
        "Record only the fieldworker's travel route",
        "Identify the programme staff and applicable government or other partners who may receive it"
      ],
      "correct": 3,
      "explanation": "Template 1 identifies programme staff, government partners for programme reporting, and other applicable partners in its sharing section. The notice should be adapted to the actual programme."
    },
    {
      "module": "Consent templates",
      "topic": "Withdrawal assurance",
      "text": "After a Rajasthan team handover, a participant asks whether withdrawing consent changes services she already received. What assurance appears in the enrolment template?",
      "options": [
        "Withdrawal is unavailable after handover",
        "Withdrawal will not affect services already provided",
        "All earlier services must be repaid",
        "Only the previous fieldworker can accept withdrawal"
      ],
      "correct": 1,
      "explanation": "The enrolment template says consent can be withdrawn at any time through the stated route, and withdrawing consent will not affect services already provided."
    }
  ]
});

// Source: approved data-audit-checklist.md, General A/C, DHIS2, Audit Summary.
quizCatalog.push({
  "number": 71,
  "slug": "backup-recovery-readiness",
  "shortTitle": "Backup Recovery Readiness",
  "pageTitle": "DPDP Quiz 71 - Backup Recovery Readiness",
  "eyebrow": "DPDP Quiz 71 | Backup Recovery Readiness",
  "heroTitle": "Backup Recovery Readiness: Prove Recovery and Protect Stored Copies",
  "heroIntro": "Five practical scenarios on backup readiness using the approved platform audit checklist. Check recovery evidence, DHIS2 backup controls, and complete storage inventories.",
  "cardDescription": "Five practical questions on restore testing, encrypted backups, off-site storage, data inventories, and accountable remediation.",
  "audience": "Platform owners, IT teams, developers, and audit coordinators",
  "focus": "Backup testing, DHIS2 backup controls, storage inventories, and remediation ownership",
  "resultSummary": "A successful backup job is one part of readiness: teams also need tested recovery, protected copies, documented storage, and owned remediation.",
  "topics": [
    {
      "label": "Project Stage",
      "text": "Backup and recovery readiness before an incident"
    },
    {
      "label": "Platform",
      "text": "General platform audit and DHIS2 backup checks"
    },
    {
      "label": "Focus",
      "text": "Restorability, encryption, off-site copies, inventory, and gap ownership"
    }
  ],
  "questions": [
    {
      "module": "Data audit checklist",
      "topic": "Recovery evidence",
      "text": "An MIS backup job reports success every night, but nobody has restored a copy in a test environment. Which checklist item remains unproven?",
      "options": [
        "Whether the backups are tested for restorability",
        "Whether the dashboard has a new colour scheme",
        "Whether every beneficiary has received an export",
        "Whether the programme has stopped collecting data"
      ],
      "correct": 0,
      "explanation": "The general security checklist asks separately about a regular backup process and whether backups are tested for restorability. Successful job logs alone do not demonstrate restoration."
    },
    {
      "module": "Data audit checklist",
      "topic": "Backup encryption",
      "text": "A DHIS2 owner shows daily off-site backup files that are stored without encryption. Which part of the DHIS2 backup check needs attention?",
      "options": [
        "Publishing the backup filenames",
        "Adding more analytics dimensions",
        "Encrypting the backup copies",
        "Giving all staff backup access"
      ],
      "correct": 2,
      "explanation": "The DHIS2-specific checklist asks about daily backups, encryption, and off-site storage. Frequency and location do not satisfy its encryption check."
    },
    {
      "module": "Data audit checklist",
      "topic": "Storage location",
      "text": "A DHIS2 team keeps its only backup copy alongside the running database at the same site. Which additional backup arrangement does the approved checklist explicitly ask reviewers to examine?",
      "options": [
        "Keeping the backup in a public folder",
        "Off-site storage",
        "Replacing backups with screenshots",
        "Sending raw copies to every analyst"
      ],
      "correct": 1,
      "explanation": "The DHIS2 backup frequency and encryption row includes off-site storage as an explicit audit question."
    },
    {
      "module": "Data audit checklist",
      "topic": "Backup inventory",
      "text": "While preparing a recovery drill, an auditor finds beneficiary backup files in a cloud bucket missing from the platform inventory. What is the appropriate checklist response?",
      "options": [
        "Exclude all backups because they are not live tables",
        "Document the bucket only after a breach",
        "Assume the vendor has already listed it",
        "Include that storage location in the personal-data inventory"
      ],
      "correct": 3,
      "explanation": "The general data-inventory checklist asks whether all personal-data locations are known, including tables, files, and cloud buckets. A backup containing personal data belongs in that inventory."
    },
    {
      "module": "Data audit checklist",
      "topic": "Remediation ownership",
      "text": "A recovery audit records an untested backup and missing encryption, then closes with no assigned follow-up. Which fields from the audit summary would make the next steps accountable?",
      "options": [
        "Remediation owner and target date",
        "Only a new platform nickname",
        "Only the count of meeting attendees",
        "A statement that backups never fail"
      ],
      "correct": 0,
      "explanation": "The audit summary template includes key gaps, a remediation owner, and a target date. These fields connect identified gaps to accountable follow-up."
    }
  ]
});

// Source: approved role-guidance.md, Implementor and Gandhi Fellow quick cards.
quizCatalog.push({
  "number": 72,
  "slug": "implementor-correction-follow-through",
  "shortTitle": "Implementor Correction Follow-Through",
  "pageTitle": "DPDP Quiz 72 - Implementor Correction Follow-Through",
  "eyebrow": "DPDP Quiz 72 | Implementor Correction Follow-Through",
  "heroTitle": "Implementor Correction Follow-Through: From Request to Confirmation",
  "heroIntro": "Five scenarios on responding to beneficiary concerns and completing the correction workflow described in the approved role guidance.",
  "cardDescription": "Five practical questions on logging requests, checking actual records, correcting MIS entries, documenting changes, and confirming completion.",
  "audience": "Implementors, Program Officers, and field supervisors",
  "focus": "Beneficiary correction requests and accountable follow-through",
  "resultSummary": "Handle requests calmly, use actual records, correct the MIS, document changes, and tell the beneficiary when the correction is complete.",
  "topics": [
    {
      "label": "People Role",
      "text": "Implementors and Program Officers handling beneficiary records"
    },
    {
      "label": "Project Stage",
      "text": "Record maintenance during programme delivery"
    },
    {
      "label": "Focus",
      "text": "Request routing, corrections, and confirmation"
    }
  ],
  "questions": [
    {
      "module": "Role guidance",
      "topic": "Documenting a correction",
      "text": "An Implementor fixes a beneficiary phone number in the MIS during a review call. The beneficiary has been informed, but no correction record was kept. Which step is still missing from the role guidance?",
      "options": [
        "Re-enrol every household in the village",
        "Document the correction that was made",
        "Share the corrected number with all partner organisations",
        "Wait for another error before recording the change"
      ],
      "correct": 1,
      "explanation": "The Implementor quick card says to correct the MIS, document the correction, and inform the beneficiary. Updating the field alone does not complete all three steps."
    },
    {
      "module": "Role guidance",
      "topic": "Closing the loop",
      "text": "A Program Officer corrects a beneficiary record and documents the change. The team closes the task without contacting the person who requested it. What should happen next?",
      "options": [
        "Ask the beneficiary to discover the change at their next visit",
        "Send the full database as proof",
        "Inform the beneficiary that the correction has been completed",
        "Undo the correction until a new enrolment form arrives"
      ],
      "correct": 2,
      "explanation": "The approved Implementor guidance explicitly includes informing the beneficiary that the correction has been done."
    },
    {
      "module": "Role guidance",
      "topic": "Actual record check",
      "text": "Before asking for a correction, a beneficiary wants to know what information the programme holds. A new Implementor knows the usual form fields but has not checked this record. What is the appropriate response?",
      "options": [
        "Log and refer the request through the supervisor or privacy contact, using the actual record rather than guessing",
        "List the usual form fields as if they are the verified personal record",
        "Decline because the beneficiary has not yet identified an error",
        "Ask another beneficiary to describe the likely record"
      ],
      "correct": 0,
      "explanation": "For an access request, the Implementor quick card says to log the request, refer it to the supervisor or privacy contact, and obtain the actual record instead of guessing."
    },
    {
      "module": "Role guidance",
      "topic": "Calm acknowledgement",
      "text": "While checking an incorrect MIS entry, a beneficiary says they do not remember agreeing to the collection. Which response matches the Implementor quick card?",
      "options": [
        "Insist that being in the MIS proves that every use was agreed",
        "Dismiss the concern because the correction is minor",
        "Tell the person that consent questions prevent any correction",
        "Acknowledge calmly, offer information about rights, and refer to the privacy contact"
      ],
      "correct": 3,
      "explanation": "The role guidance says to acknowledge this concern calmly, ask whether the person wants to know more about their rights, and refer them to the privacy contact without dismissing or arguing."
    },
    {
      "module": "Role guidance",
      "topic": "Field-to-supervisor handoff",
      "text": "A Gandhi Fellow hears that a household detail is wrong and tells the Implementor that the concern was noted but never passed to a supervisor. Which missing handoff does the Fellow guidance identify?",
      "options": [
        "Post the household record in a Fellows group",
        "Inform the supervisor about the noted correction",
        "Wait for the household to repeat the concern three times",
        "Treat the conversation as permission for unrelated data collection"
      ],
      "correct": 1,
      "explanation": "The Gandhi Fellow quick card says to note the correction and inform the supervisor when a community member reports that information is wrong."
    }
  ]
});

function folderNameFor(quiz) {
  return `quiz-${String(quiz.number).padStart(2, "0")}-${quiz.slug}`;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const optionOrderPatterns = [
  [0, 1, 2, 3],
  [1, 3, 0, 2],
  [2, 0, 3, 1],
  [3, 1, 2, 0],
  [1, 0, 2, 3],
  [2, 3, 1, 0]
];

const distractorSuffixes = [
  ", with nothing else checked",
  ", and treat that as enough",
  ", without any further review",
  ", even if the programme is urgent",
  ", with no escalation at all",
  ", as the final step"
];

const correctOptionCompactors = [
  [/explicitly authorised for individual-level access/g, "authorised for row-level access"],
  [/capable of resolving grievances within 90 days/g, "to resolve grievances within 90 days"],
  [/the specified purpose is no longer being served/g, "the purpose has ended"],
  [/individuals cannot be identified/g, "people cannot be identified"],
  [/equivalent security safeguards from the Data Processor/g, "equivalent Data Processor safeguards"],
  [/should be known, documented, and monitored against future restrictions/g, "should be documented and monitored for future restrictions"],
  [/the Data Principal/g, "the person"],
  [/individual-level/g, "row-level"],
  [/ at least /g, " at least "],
  [/ +/g, " "]
];

function cloneQuestion(question) {
  return {
    ...question,
    options: [...question.options]
  };
}

function uniqueLongestCorrect(question) {
  const lengths = question.options.map((option) => option.length);
  const maxLength = Math.max(...lengths);
  return lengths[question.correct] === maxLength && lengths.filter((value) => value === maxLength).length === 1;
}

function chooseVariantIndex(...numbers) {
  return numbers.reduce((acc, value) => (acc * 31 + value) % 10007, 17);
}

function compactCorrectOption(text) {
  let compacted = text;
  for (const [pattern, replacement] of correctOptionCompactors) {
    compacted = compacted.replace(pattern, replacement);
  }
  return compacted.trim();
}

function balanceQuestionOptions(question, quizNumber, questionNumber) {
  const balanced = cloneQuestion(question);
  balanced.options[balanced.correct] = compactCorrectOption(balanced.options[balanced.correct]);
  if (!uniqueLongestCorrect(balanced)) {
    return balanced;
  }

  const wrongIndices = balanced.options
    .map((_, index) => index)
    .filter((index) => index !== balanced.correct)
    .sort((a, b) => balanced.options[b].length - balanced.options[a].length);

  for (let suffixRound = 0; suffixRound < distractorSuffixes.length && uniqueLongestCorrect(balanced); suffixRound += 1) {
    const wrongIndex = wrongIndices[suffixRound % wrongIndices.length];
    const suffix = distractorSuffixes[chooseVariantIndex(quizNumber, questionNumber, wrongIndex, suffixRound) % distractorSuffixes.length];
    if (!balanced.options[wrongIndex].endsWith(suffix)) {
      balanced.options[wrongIndex] += suffix;
    }
  }

  return balanced;
}

function reorderQuestionOptions(question, quizNumber, questionNumber) {
  const pattern = optionOrderPatterns[chooseVariantIndex(quizNumber, questionNumber) % optionOrderPatterns.length];
  const reordered = cloneQuestion(question);
  reordered.options = pattern.map((index) => question.options[index]);
  reordered.correct = pattern.indexOf(question.correct);
  return reordered;
}

function prepareQuizForRendering(quiz) {
  if (quiz.number < 7) {
    return quiz;
  }

  return {
    ...quiz,
    questions: quiz.questions.map((question, index) => {
      const balanced = balanceQuestionOptions(question, quiz.number, index + 1);
      return reorderQuestionOptions(balanced, quiz.number, index + 1);
    })
  };
}

// Source: approved breach-response-sop.md, Post-Breach: Within 30 Days.
quizCatalog.push({
  "number": 73,
  "slug": "post-breach-review",
  "shortTitle": "Post-Breach Review",
  "pageTitle": "DPDP Quiz 73 - Post-Breach Review",
  "eyebrow": "DPDP Quiz 73 | Post-Breach Review",
  "heroTitle": "Post-Breach Review: Learning After Containment",
  "heroIntro": "Practice the approved SOP’s post-breach review steps through five scenarios. The SOP is for Phase III from 13 May 2027, with practice runs recommended in advance.",
  "cardDescription": "Five scenarios on root causes, lasting fixes, beneficiary follow-up, staff support, and updating the breach-response SOP.",
  "audience": "Programme leads, IT teams, and privacy reviewers",
  "focus": "Post-breach remediation and review within the SOP’s 30-day window",
  "resultSummary": "Containment is followed by root-cause analysis, gap closure, beneficiary follow-up, staff support, remediation reporting, and SOP improvements.",
  "topics": [
    {
      "label": "Project Stage",
      "text": "Post-breach remediation and review"
    },
    {
      "label": "Source",
      "text": "Approved breach-response SOP: Post-Breach, Within 30 Days"
    },
    {
      "label": "Focus",
      "text": "Lasting fixes and learning from an incident"
    }
  ],
  "questions": [
    {
      "module": "Breach SOP",
      "topic": "Root-cause analysis",
      "text": "In a practice incident review, access has been restored and notifications recorded. The closure note only says “service working again.” What investigation is still needed under the post-breach checklist?",
      "options": [
        "Investigate the root cause rather than treating restored service as the complete review",
        "Delete the incident record now that service works",
        "Replace the review with a count of unrelated helpdesk tickets",
        "Wait for another incident before asking why this one occurred"
      ],
      "correct": 0,
      "explanation": "The post-breach checklist calls for completed root-cause analysis within 30 days. Restoring service does not establish what caused the incident."
    },
    {
      "module": "Breach SOP",
      "topic": "Addressing the gap",
      "text": "A review finds that staff repeatedly send beneficiary files through an unsafe workflow. The team has recovered the latest file but left that workflow unchanged. Which action addresses the post-breach checklist?",
      "options": [
        "Mark the gap resolved because this file was recovered",
        "Keep the workflow until every staff member has made the same mistake",
        "Address the security gap through an appropriate process change, training, or technical fix",
        "Remove all mention of the workflow from the review"
      ],
      "correct": 2,
      "explanation": "The SOP asks whether the security gap has been addressed through a technical fix, process change, or training. Recovery of a single file does not resolve an unchanged process gap."
    },
    {
      "module": "Breach SOP",
      "topic": "Ongoing harm",
      "text": "A programme has completed its initial breach messages. During the subsequent review, a beneficiary reports continuing suspicious calls linked to the exposed information. Which checklist item should guide the next action?",
      "options": [
        "Assume the first message ended the organisation’s follow-up work",
        "Follow up with affected Data Principals to assess ongoing harm",
        "Ask the beneficiary to wait until the next annual audit",
        "Record only that the original message was delivered"
      ],
      "correct": 1,
      "explanation": "The post-breach checklist explicitly includes following up with affected Data Principals and asking whether there is ongoing harm."
    },
    {
      "module": "Breach SOP",
      "topic": "Staff support",
      "text": "After a simulated file-sharing incident, a review lead proposes publicly blaming the staff member while ignoring the workflow that enabled the error. What approach does the approved SOP recommend?",
      "options": [
        "Treat public blame as the main preventive control",
        "Cancel the review because a staff member was involved",
        "Avoid discussing any system weaknesses",
        "Support involved staff and focus on systems through a no-blame culture"
      ],
      "correct": 3,
      "explanation": "The SOP’s post-breach checklist calls for supporting staff involved in the breach, with a no-blame culture focused on systems."
    },
    {
      "module": "Breach SOP",
      "topic": "Closing the learning loop",
      "text": "A completed breach review has produced new remediation steps and a better response procedure, but both remain in a private meeting note. Which pair of actions completes the relevant post-breach checklist items?",
      "options": [
        "Notify DPBI of remediation steps and update the SOP with lessons learned",
        "Publish beneficiary-level incident data and discard the SOP",
        "Keep both improvements private until another breach occurs",
        "Replace remediation reporting with an informal staff poll"
      ],
      "correct": 0,
      "explanation": "The post-breach checklist includes notifying DPBI of remediation steps and updating the SOP based on lessons learned. These are part of the approved SOP’s Phase III readiness practice."
    }
  ]
});

// Source: approved data-audit-checklist.md, AMRIT-Specific Checklist.
quizCatalog.push({
  "number": 74,
  "slug": "beginner-amrit-access-checks",
  "shortTitle": "Beginner AMRIT Access Checks",
  "pageTitle": "DPDP Quiz 74 - Beginner AMRIT Access Checks",
  "eyebrow": "DPDP Quiz 74 | Beginner AMRIT Access Checks",
  "heroTitle": "Beginner AMRIT Access Checks",
  "heroIntro": "Five introductory scenarios on checking patient-record access and safeguards in AMRIT using the approved platform audit checklist.",
  "cardDescription": "Five beginner questions on authorised patient access, ABHA-linked records, inactive sessions, access logs, and database encryption.",
  "audience": "New platform reviewers and programme teams",
  "focus": "AMRIT patient access and basic security checks",
  "resultSummary": "Check authorised roles, separate controls for ABHA-linked records, inactivity timeouts, retained access logs, and encryption at rest.",
  "topics": [
    {
      "label": "Difficulty",
      "text": "Beginner"
    },
    {
      "label": "Platform",
      "text": "AMRIT patient records"
    },
    {
      "label": "Focus",
      "text": "Access controls and security evidence"
    }
  ],
  "questions": [
    {
      "module": "Data audit checklist",
      "topic": "Patient visibility",
      "text": "At an AMRIT orientation, a new reviewer sees that every programme login can open patient records. What should the reviewer check first?",
      "options": [
        "Whether patient records are limited to treating clinicians and authorised roles",
        "Whether everyone uses the same screen colour",
        "Whether staff have bookmarked the patient list",
        "Whether the page loads on a larger monitor"
      ],
      "correct": 0,
      "explanation": "The AMRIT checklist asks whether patient data is visible only to treating clinicians and authorised roles."
    },
    {
      "module": "Data audit checklist",
      "topic": "ABHA linkage",
      "text": "An AMRIT team has reviewed general patient permissions but has not checked ABHA-linked records separately. Which audit item remains open?",
      "options": [
        "Whether ABHA numbers appear first in the table",
        "Whether ABHA-linked records are access-controlled separately",
        "Whether all staff can export ABHA-linked records",
        "Whether the dashboard has a new title"
      ],
      "correct": 1,
      "explanation": "The AMRIT checklist explicitly asks whether ABHA-linked records are access-controlled separately."
    },
    {
      "module": "Data audit checklist",
      "topic": "Inactive sessions",
      "text": "A clinician leaves an AMRIT workstation idle, and the signed-in session remains open indefinitely. Which checklist feature should be reviewed?",
      "options": [
        "A daily change of desktop wallpaper",
        "An automatic export of every patient record",
        "A session timeout after inactivity",
        "A larger font for patient names"
      ],
      "correct": 2,
      "explanation": "The AMRIT session-management check asks whether sessions time out after inactivity."
    },
    {
      "module": "Data audit checklist",
      "topic": "Access trail",
      "text": "An AMRIT review can show who has permission, but has no retained record of patient-record access. What additional evidence does the checklist ask for?",
      "options": [
        "The number of staff orientation slides",
        "The colour of the sign-in button",
        "A list of favourite reports",
        "Enabled and retained access logs for patient records"
      ],
      "correct": 3,
      "explanation": "The AMRIT audit-trail item asks whether access logs for patient records are enabled and retained."
    },
    {
      "module": "Data audit checklist",
      "topic": "Stored data",
      "text": "A beginner reviewer confirms AMRIT permissions and session timeouts. Which separate database safeguard should still be checked?",
      "options": [
        "Patient data encryption at rest in the AMRIT database",
        "Alphabetical ordering of every patient row",
        "A shorter name for each database table",
        "Identical passwords for all authorised staff"
      ],
      "correct": 0,
      "explanation": "The AMRIT encryption item asks whether patient data is encrypted at rest in the database; access permissions do not answer that separate check."
    }
  ]
});

// Source: approved consent-templates.md, Template 5 — Data Subject Rights Request Response.
quizCatalog.push({
  number: 75,
  slug: "program-officer-request-records",
  shortTitle: "Program Officer Request Records",
  pageTitle: "DPDP Quiz 75 - Program Officer Request Records",
  eyebrow: "DPDP Quiz 75 | Program Officer Request Records",
  heroTitle: "Program Officer Request Records: From Intake to Response",
  heroIntro: "Five practical scenarios using the approved rights-request tracking template. Help a Program Officer maintain a clear record of what was requested, who received it, and how the response progressed.",
  cardDescription: "Five scenarios on recording rights requests, staff handoffs, pending responses, response details, and beneficiary satisfaction.",
  audience: "Program Officers and teams handling beneficiary requests",
  focus: "Complete and traceable rights-request records",
  resultSummary: "A useful request record captures the request, receiving staff, escalation, response status and details, and the Data Principal's satisfaction.",
  topics: [
    { label: "People Role", text: "Program Officer handling beneficiary requests" },
    { label: "Source", text: "Approved consent templates: Template 5" },
    { label: "Focus", text: "Intake, handoff, response, and satisfaction records" }
  ],
  questions: [
    {
      module: "Consent templates",
      topic: "Request classification",
      text: "A beneficiary asks a Program Officer to replace an incorrect date of birth in her record. How should the officer classify and describe this in Template 5?",
      options: ["Record a correction request and describe the date-of-birth issue", "Record an erasure request because one value will change", "Record an access request without describing the requested change", "Leave the request type blank until the next reporting cycle"],
      correct: 0,
      explanation: "Template 5 includes both the type of request (Access, Correction, Erasure, or Grievance) and a description. A request to fix an incorrect date of birth belongs under Correction."
    },
    {
      module: "Consent templates",
      topic: "Staff handoff",
      text: "Meera receives a rights request and forwards it to a supervisor before taking leave. Which pair of Template 5 fields makes that handoff visible to the next Program Officer?",
      options: ["Beneficiary ID and request date only", "Received by and Escalated to", "Response date and beneficiary name only", "Type of request and programme attendance"],
      correct: 1,
      explanation: "The tracking template separately records the receiving staff member and whom the request was escalated to, allowing the handoff to be traced."
    },
    {
      module: "Consent templates",
      topic: "Pending response",
      text: "An officer has acknowledged a request, but the requested information is still being prepared. Which entry avoids implying that the substantive response has already been provided?",
      options: ["Mark Response provided as Yes because a file was opened", "Enter a future date as the completed response date", "Mark Response provided as Pending while the response is being prepared", "Remove the record until the information is ready"],
      correct: 2,
      explanation: "Template 5 offers Yes, No, or Pending for Response provided. Pending accurately records an outstanding response; opening a file or acknowledging intake does not describe the substantive response as completed."
    },
    {
      module: "Consent templates",
      topic: "Response evidence",
      text: "A completed request row says only 'Yes' under Response provided. Which additional Template 5 entries capture when the officer replied and what the reply contained?",
      options: ["A staff attendance total and travel claim", "The next programme event and its location", "Only the beneficiary's village name", "Response date and Response description"],
      correct: 3,
      explanation: "The approved template includes Response date and Response description alongside the response status, so a completed record can show both timing and substance."
    },
    {
      module: "Consent templates",
      topic: "Beneficiary satisfaction",
      text: "After receiving a reply, a beneficiary says the issue remains unresolved but has not reported escalating it to the Board. How should the officer record the satisfaction field in Template 5?",
      options: ["Record No under Data Principal satisfied?", "Record Yes whenever any reply has been sent", "Record Escalated to DPBI even though no escalation is reported", "Replace the beneficiary's response with the officer's opinion"],
      correct: 0,
      explanation: "Template 5 distinguishes Yes, No, and Escalated to DPBI in its satisfaction field. A sent response is not proof of satisfaction or of escalation to the Board."
    }
  ]
});

quizCatalog.push({
  number: 76,
  slug: "maharashtra-dhis2-review",
  shortTitle: "Maharashtra DHIS2 Review",
  pageTitle: "DPDP Quiz 76 - Maharashtra DHIS2 Review",
  eyebrow: "DPDP Quiz 76 | Maharashtra DHIS2 Review",
  heroTitle: "Maharashtra DHIS2 Review: Check the Configuration",
  heroIntro: "Five scenarios for a Maharashtra programme team reviewing DHIS2. Apply the approved platform checklist to permissions, metadata, API access, patches, and inactive accounts.",
  cardDescription: "Five Maharashtra field-team scenarios on DHIS2 permissions, metadata privacy, API controls, security patches, and inactive accounts.",
  audience: "Maharashtra programme teams and DHIS2 administrators",
  focus: "DHIS2 configuration and access hygiene",
  resultSummary: "Check role-specific organisation units and data sets, keep personal information out of metadata, review API controls, maintain security patches, and review inactive accounts.",
  topics: [
    { label: "Field Setting", text: "Maharashtra programme DHIS2 review" },
    { label: "Source", text: "Approved data-audit-checklist.md: DHIS2-Specific Checklist" },
    { label: "Focus", text: "Permissions, metadata, API access, patches, and accounts" }
  ],
  questions: [
    {
      module: "Data audit checklist", topic: "Organisation unit permissions",
      text: "During a Maharashtra DHIS2 review, a district coordinator can open another district's data sets despite having no assigned role there. Which checklist review directly addresses this finding?",
      options: ["Review organisation unit and data set restrictions for the user's role", "Change the dashboard colour scheme for each district", "Give every coordinator the same statewide access", "Disable the coordinator's browser bookmarks only"],
      correct: 0,
      explanation: "The DHIS2 checklist asks whether organisation unit and data set access restrictions are correct for each user role. Review those permissions against the coordinator's authorised scope."
    },
    {
      module: "Data audit checklist", topic: "Personal information in metadata",
      text: "A Maharashtra analyst finds beneficiary names embedded in DHIS2 analytics category labels even though the report values are totals. What should the team flag?",
      options: ["No concern because the report values are totals", "Personal information in metadata that should not be there", "A requirement to add phone numbers to the same labels", "A reason to publish the category list for verification"],
      correct: 1,
      explanation: "The DHIS2-specific checklist explicitly says names and personal information should not be stored in analytics dimension names or categories. Aggregate values do not resolve identifying labels."
    },
    {
      module: "Data audit checklist", topic: "API review",
      text: "A Maharashtra integration team confirms that its DHIS2 connector works, but has no evidence of token rotation or recorded API calls. Which evidence should the reviewer request?",
      options: ["Only a screenshot of the connector's success message", "A list of public dashboard colours", "Records of regular key or token rotation and API call logging", "A shared permanent token distributed to all field staff"],
      correct: 2,
      explanation: "The DHIS2 API access check asks whether keys or tokens are rotated regularly and whether API calls are logged. Successful connectivity alone does not answer those checks."
    },
    {
      module: "Data audit checklist", topic: "Security patch status",
      text: "A Maharashtra DHIS2 administrator says an old deployment needs no security update because its reports still load correctly. What does the approved checklist ask the team to verify?",
      options: ["Whether the report title includes the current month", "Whether users prefer the old interface", "Whether a working report can replace the audit", "Whether the DHIS2 version is up to date with security patches"],
      correct: 3,
      explanation: "Under its cross-site scripting check, the DHIS2 checklist asks whether the version is up to date with security patches. Working reports are not evidence of current patch status."
    },
    {
      module: "Data audit checklist", topic: "Quarterly account review",
      text: "After a Maharashtra programme changes its field team, administrators propose leaving old DHIS2 accounts untouched until someone complains. Which routine matches the platform checklist?",
      options: ["Review and deactivate inactive accounts through a quarterly process", "Keep all former staff accounts active indefinitely", "Rename the accounts without reviewing access", "Give former staff a common login to simplify tracking"],
      correct: 0,
      explanation: "The DHIS2-specific inactive account policy check calls for a process to review and deactivate accounts quarterly. This is a checklist practice, not a newly asserted statutory deadline."
    }
  ]
});

quizCatalog.push({
  number: 77,
  slug: "advanced-purpose-change-review",
  shortTitle: "Advanced Purpose Change Review",
  pageTitle: "DPDP Quiz 77 - Advanced Purpose Change Review",
  eyebrow: "DPDP Quiz 77 | Advanced Purpose Change Review",
  heroTitle: "Advanced Purpose Change Review: Test a New Use Before It Starts",
  heroIntro: "Five advanced scenarios for reviewing proposed new uses of programme data before implementation. Apply purpose, consent, sharing, minimisation, and accountability guidance from the approved learning modules.",
  cardDescription: "Five advanced review scenarios on changed purposes, partial consent, vendor accountability, re-identification risk, and rights-safe programme decisions.",
  audience: "Programme leads, data teams, and reviewers assessing changes to existing data use",
  focus: "Purpose change, consent scope, minimisation, external processing, and rights protection",
  resultSummary: "Review a new use against the original purpose and consent, minimise fields, check whether people remain identifiable, control processors, and preserve beneficiary rights.",
  topics: [
    { label: "Lifecycle Stage", text: "Change review before an existing dataset is reused" },
    { label: "Difficulty", text: "Advanced judgement across purpose, sharing, and identifiability" },
    { label: "Source", text: "Approved learning-modules.md: consent, roles, rights, and analyst quick cards" }
  ],
  questions: [
    {
      module: "Consent", topic: "New purpose review",
      text: "A programme collected mobile numbers to schedule clinic visits. A new team now wants to use the same numbers for unrelated fundraising messages. What should the change review conclude?",
      options: ["The original collection permits every later organisational use", "The new use needs its own specific basis and should not be assumed from clinic scheduling consent", "Fundraising is allowed if the list stays inside the organisation", "The change is acceptable whenever fewer than 100 people are contacted"],
      correct: 1,
      explanation: "The learning module describes valid consent as specific to a defined purpose, not agreement to all future uses. Consent for clinic scheduling should not be stretched to unrelated fundraising."
    },
    {
      module: "Consent", topic: "Partial participation",
      text: "During a change review, a household survey adds an optional income field. A participant agrees to the survey but declines income. Which design best follows the approved field guidance?",
      options: ["Block the entire survey until income is supplied", "Enter an estimated income without telling the participant", "Record income as declined and continue the agreed parts of the survey", "Ask another household member for the income after the visit"],
      correct: 2,
      explanation: "The approved scenario says a participant may decline a specific data point and the remaining survey can continue with agreement. The refusal should be respected rather than bypassed."
    },
    {
      module: "Data actors", topic: "Vendor accountability",
      text: "A technology vendor will run a new analysis on beneficiary records for the Foundation. The vendor says responsibility transfers to it once the file is uploaded. What is the correct review finding?",
      options: ["The vendor becomes the Data Principal", "The Foundation remains accountable for a processor acting on its behalf", "Responsibility disappears if the vendor hosts the data abroad", "Only the beneficiaries are responsible for vendor compliance"],
      correct: 1,
      explanation: "The learning modules define a processor as an organisation processing data on the Foundation's behalf and state that the Foundation remains responsible for processor compliance."
    },
    {
      module: "BI analyst guidance", topic: "Re-identification test",
      text: "For a proposed donor analysis, names are removed but village, age, rare diagnosis, and visit date remain. The analyst can still identify several people by combining those fields. How should the dataset be treated?",
      options: ["As non-personal data because names were deleted", "As personal data because people remain identifiable in combination", "As public data because a donor requested it", "As anonymous data if the spreadsheet is password protected"],
      correct: 1,
      explanation: "The approved test is whether a person can be identified directly or by combining information. Removing names alone does not make a still-identifiable dataset anonymous."
    },
    {
      module: "Data Principal rights", topic: "No retaliation",
      text: "A beneficiary asks for deletion while a team is considering a new reporting use of her record. A manager proposes excluding her from future services unless she withdraws the request. What must the reviewer flag?",
      options: ["A valid incentive to preserve reporting data", "A harmless operational shortcut", "Improper retaliation: services must not be reduced because a person exercises a DPDP right", "A mandatory condition for every erasure request"],
      correct: 2,
      explanation: "The learning modules state that a beneficiary must not be penalised, refused services, or treated differently for exercising a DPDP right. The request should be logged and escalated instead."
    }
  ]
});

quizCatalog.push({
  number: 78,
  slug: "field-rights-request-handling",
  shortTitle: "Field Rights Request Handling",
  pageTitle: "DPDP Quiz 78 - Field Rights Request Handling",
  eyebrow: "DPDP Quiz 78 | Field Rights Request Handling",
  heroTitle: "Field Rights Request Handling: Receive, Record, and Escalate",
  heroIntro: "Five field-facing scenarios on receiving access, correction, erasure, grievance, and nomination requests without exposing or mishandling beneficiary information.",
  cardDescription: "Five practical field scenarios on recognising rights requests, recording them safely, escalating them, and responding without retaliation.",
  audience: "Fellows, implementors, programme officers, and helpline teams",
  focus: "Access, correction, erasure, grievance handling, nomination, and safe escalation",
  resultSummary: "Recognise a rights request, record only what is needed, escalate through the proper channel, and protect the person from retaliation or further disclosure.",
  topics: [
    { label: "Role", text: "Fellows, implementors, programme officers, and helpline staff" },
    { label: "Obligation Area", text: "Access, correction, erasure, grievance redressal, and nomination rights" },
    { label: "Project Stage", text: "Request intake, verification, escalation, and response" }
  ],
  questions: [
    {
      module: "Data Principal rights", topic: "Access request intake",
      text: "At a field desk, a beneficiary asks, ‘What information do you hold about me, why are you using it, and who has received it?’ How should the team classify this request?",
      options: ["A request only for a printed consent form", "A right-to-access request that should be recorded and escalated", "A request that can be ignored unless a lawyer submits it", "A breach report because the beneficiary mentioned sharing"],
      correct: 1,
      explanation: "The approved Act summary describes the right to access as asking what data is held, what is being done with it, and who it has been shared with. Field staff should record and escalate the request rather than guess at an answer."
    },
    {
      module: "Data quality", topic: "Correction before a decision",
      text: "A beneficiary says her address is wrong in a system and the record will be used to decide eligibility for a service. What is the most appropriate response?",
      options: ["Keep the old address because system entries cannot be corrected", "Record and escalate the correction request so the data can be made accurate and complete", "Ask the beneficiary to submit a new record under a different name", "Wait until the annual audit before noting the error"],
      correct: 1,
      explanation: "The references require completeness, accuracy, and consistency where data informs a decision affecting a person. A correction request should be logged and routed for proper handling."
    },
    {
      module: "Erasure", topic: "Retention exception",
      text: "A participant withdraws consent and asks for erasure, but the programme team identifies a legal requirement to retain one relevant record. Which response best follows the guidance?",
      options: ["Erase every record immediately without checking the requirement", "Refuse to record the request because retention is required", "Log and escalate the request, then erase data unless retention is required by law", "Keep all data forever because one record must be retained"],
      correct: 2,
      explanation: "The summary says personal data is erased on consent withdrawal or when the purpose ends, unless retention is required by law. The request still needs to be recorded and assessed; a narrow retention exception is not a reason to ignore it."
    },
    {
      module: "Grievance redressal", topic: "First route for a complaint",
      text: "A beneficiary says the organisation did not resolve her data complaint and asks where to go next. Which pathway is reflected in the approved guidance?",
      options: ["She must use the organisation’s grievance mechanism before approaching the DPBI", "She must first post the complaint on social media", "Only a Data Processor can accept the complaint", "There is no grievance route for personal-data concerns"],
      correct: 0,
      explanation: "The Act summary states that every Data Fiduciary must publish a grievance mechanism and that a Data Principal must exhaust it before approaching the Data Protection Board of India."
    },
    {
      module: "Data Principal rights", topic: "Nominee request",
      text: "A beneficiary wants to name her adult daughter to exercise DPDP rights if the beneficiary later dies or becomes incapacitated. What should staff recognise?",
      options: ["A prohibited transfer of all beneficiary data", "The right to nominate someone to exercise rights in case of death or incapacity", "A request that only an employer may make", "An automatic instruction to disclose records to any family member now"],
      correct: 1,
      explanation: "The approved learning material includes a right to nominate a person to exercise rights in the event of death or incapacity. It does not authorise immediate disclosure to family members without appropriate handling."
    }
  ]
});

quizCatalog.push({
  number: 79,
  slug: "odk-minimum-collection",
  shortTitle: "ODK Minimum Collection",
  pageTitle: "DPDP Quiz 79 - ODK Minimum Collection",
  eyebrow: "DPDP Quiz 79 | ODK Minimum Collection",
  heroTitle: "ODK Minimum Collection: Design the Field Form Carefully",
  heroIntro: "Five practical ODK form-design scenarios on collecting only what is needed, protecting field-device data, and retiring sensitive forms when their purpose is complete.",
  cardDescription: "Five field-form scenarios on data minimisation, device encryption, controlled ODK access, post-sync cleanup, and retiring old sensitive forms.",
  audience: "Implementors, form designers, field supervisors, and ODK administrators",
  focus: "Minimum fields, device protection, authorised access, synced-data cleanup, and form retirement",
  resultSummary: "Keep field forms limited to their purpose, protect the device and ODK access, remove synced data safely, and retire obsolete sensitive forms.",
  topics: [
    { label: "Project Stage", text: "Field form design, collection, synchronisation, and retirement" },
    { label: "Platform", text: "ODK Collect and ODK Central" },
    { label: "Source", text: "Approved data-audit-checklist.md ODK-specific checks" }
  ],
  questions: [
    {
      module: "Data audit checklist", topic: "Form data minimisation",
      text: "A team designs an ODK enrolment form for referral follow-up. It adds caste, household income, and a family contact ‘in case they help later’, although none is needed for the referral. What should the form reviewer require?",
      options: ["Keep every field because extra data may be useful someday", "Collect only the minimum fields required for the stated referral purpose", "Collect the fields but hide them from field staff", "Ask the beneficiary to decide which unneeded fields the team may retain forever"],
      correct: 1,
      explanation: "The approved ODK checklist asks whether forms collect only the minimum required fields. Potential future usefulness is not the stated collection purpose."
    },
    {
      module: "Data audit checklist", topic: "Field-device protection",
      text: "An implementor uses ODK on a tablet holding beneficiary forms and says a four-digit app PIN is enough even though the tablet itself is unencrypted. Which checklist safeguard is missing?",
      options: ["Full device encryption for field phones or tablets running ODK", "A longer title for the ODK form", "A public list of all device users", "An extra copy of the forms on a personal USB drive"],
      correct: 0,
      explanation: "The ODK-specific checklist asks whether field devices running ODK have full device encryption enabled."
    },
    {
      module: "Data audit checklist", topic: "ODK Central access",
      text: "A programme gives all field staff the same ODK Central administrator login so anyone can change forms or see every submission. What should the access review conclude?",
      options: ["Shared administration is the easiest way to prove accountability", "Submission access and form management should be restricted to authorised staff", "All staff need access to every form for convenience", "The login can remain shared if the password changes yearly"],
      correct: 1,
      explanation: "The approved checklist asks whether ODK Central submission access and form management are restricted to authorised staff."
    },
    {
      module: "Data audit checklist", topic: "Post-sync cleanup",
      text: "A field phone has successfully synced completed ODK forms containing personal data. What control should the team verify next?",
      options: ["That the forms are retained on every device as a permanent backup", "That the phone is lent to the next field worker", "That forms with personal data are deleted from the device after successful sync", "That screenshots of the forms are shared in the team group"],
      correct: 2,
      explanation: "The ODK checklist specifically checks for deletion of forms containing personal data from devices after successful synchronisation."
    },
    {
      module: "Data audit checklist", topic: "Old form retirement",
      text: "A replaced ODK form version still collects an obsolete sensitive field and remains available for selection. Which audit action is appropriate?",
      options: ["Keep it available in case an old field worker prefers it", "Copy it to a personal phone before changing anything", "Add more sensitive fields so it is worth retaining", "Retire old form versions that contain sensitive fields"],
      correct: 3,
      explanation: "The approved checklist asks whether old ODK form versions with sensitive fields are retired. Leaving an obsolete version selectable creates avoidable collection risk."
    }
  ]
});

quizCatalog.push({
  number: 80,
  slug: "gandhi-fellow-consent-check",
  shortTitle: "Gandhi Fellow Consent Check",
  pageTitle: "DPDP Quiz 80 - Gandhi Fellow Consent Check",
  eyebrow: "DPDP Quiz 80 | Gandhi Fellow Consent Check",
  heroTitle: "Gandhi Fellow Consent Check: Explain, Ask, and Record",
  heroIntro: "Five field scenarios on explaining a standalone notice, respecting partial refusal, documenting verbal agreement, and handling consent withdrawal carefully.",
  cardDescription: "Five Gandhi Fellow scenarios on local-language notices, specific agreement, witness-backed verbal consent, partial refusal, and withdrawal.",
  audience: "Gandhi Fellows, field implementors, and programme supervisors",
  focus: "Plain-language notice, specific consent, verbal records, refusal, and withdrawal",
  resultSummary: "Explain the purpose and sharing clearly, document a genuine affirmative response, respect refused fields, and route withdrawals safely.",
  topics: [
    { label: "People Role", text: "Gandhi Fellow conducting field enrolment" },
    { label: "Obligation Area", text: "Consent notice and verifiable field records" },
    { label: "Source", text: "Approved consent-templates.md and learning-modules.md" }
  ],
  questions: [
    {
      module: "Consent templates", topic: "Independent notice",
      text: "Before a household survey, a Gandhi Fellow plans to say, ‘Please sign the programme agreement; the data details are inside it.’ What should happen instead?",
      options: ["Use a notice the beneficiary can understand independently of the wider agreement", "Rely on the signature because it covers every page", "Explain the details only if the beneficiary complains later", "Ask the village volunteer to approve the agreement for everyone"],
      correct: 0,
      explanation: "The approved consent template says the notice must not be embedded in a larger agreement: it needs to be understandable independently."
    },
    {
      module: "Learning module", topic: "Specific purpose",
      text: "A beneficiary asks why her mobile number is needed during a nutrition follow-up. Which response best supports informed consent?",
      options: ["We collect it because every form has a phone field", "It may be useful for any future Foundation activity", "We need it to contact you about this nutrition follow-up, and you can decide whether to agree", "You must provide it before you can hear about the service"],
      correct: 2,
      explanation: "The learning module says staff should explain what is collected and why in plain language; consent is for a defined purpose and should not be coerced."
    },
    {
      module: "Verbal consent record", topic: "Witness-backed documentation",
      text: "A beneficiary cannot read or sign but verbally agrees after the notice is read aloud. What is required for the field record?",
      options: ["Only the Fellow’s memory of the conversation", "The date, location, data fields, purpose, language, exact response, and witness details", "A blank form marked ‘verbal’", "A family member’s signature without recording what was explained"],
      correct: 1,
      explanation: "Template 4 specifies these verbal-consent record fields and requires a witness, along with certification by the field staff member."
    },
    {
      module: "Learning module", topic: "Partial refusal",
      text: "During a survey, a beneficiary agrees to share her name and village but declines household income. What should the Gandhi Fellow do?",
      options: ["End the interaction and deny all services", "Enter an estimated income from neighbours", "Respect the refusal, mark income as declined, and continue only with the agreed fields", "Collect the income later without mentioning it"],
      correct: 2,
      explanation: "The approved learning scenario directs field staff to respect a refusal of a specific data point and continue the remaining survey only with the person’s agreement."
    },
    {
      module: "Consent templates", topic: "Withdrawal route",
      text: "After enrolment, a beneficiary says she wants to withdraw consent. What is the safest immediate field response?",
      options: ["Tell her withdrawal is impossible once services started", "Provide or use the designated contact route and ensure the request is handled without affecting services already provided", "Ask her to post the request in a public group", "Delete every record on the phone immediately without escalation"],
      correct: 1,
      explanation: "The beneficiary enrolment template allows withdrawal at any time through the designated contact and says withdrawal does not affect services already provided."
    }
  ]
});

quizCatalog.push({
  number: 81,
  slug: "intermediate-data-quality-decisions",
  shortTitle: "Intermediate Data Quality Decisions",
  pageTitle: "DPDP Quiz 81 - Intermediate Data Quality Decisions",
  eyebrow: "DPDP Quiz 81 | Intermediate Data Quality Decisions",
  heroTitle: "Data Quality Decisions: Accurate Before Action or Sharing",
  heroIntro: "Five intermediate scenarios on keeping decision-use and shared beneficiary data complete, accurate, and consistent before it is acted on.",
  cardDescription: "Five intermediate scenarios on correcting records, checking completeness, and validating data before a decision or external sharing.",
  audience: "Programme Officers, data teams, and implementation supervisors",
  focus: "Data quality, correction requests, decision-making, and sharing controls",
  resultSummary: "Check the record before it drives a decision or leaves the programme: completeness, accuracy, and consistency protect people as well as operations.",
  topics: [
    { label: "Difficulty", text: "Intermediate operational judgment" },
    { label: "Obligation Area", text: "Data quality before decisions or sharing" },
    { label: "Source", text: "Approved act-and-rules-summary.md" }
  ],
  questions: [
    {
      module: "Data quality", topic: "Eligibility decision",
      text: "A dashboard flags Meera as ineligible for a nutrition follow-up because her age was entered as 51 instead of 15. Before the record is used to decide her eligibility, what is the best action?",
      options: ["Check and correct the record so the decision uses complete, accurate, and consistent data", "Keep the entry because the dashboard generated it automatically", "Delete Meera from the dashboard without checking the source record", "Share the error in a broad staff group so anyone can edit it"],
      correct: 0,
      explanation: "The approved Act summary says data used to make a decision affecting a beneficiary must be complete, accurate, and consistent. The discrepancy should be verified and corrected before relying on it."
    },
    {
      module: "Data quality", topic: "Partner handoff",
      text: "A programme team plans to send a beneficiary follow-up file to an authorised partner, but several mobile numbers are missing and two village codes conflict with the master list. What should the team do first?",
      options: ["Send it promptly and let the partner resolve the gaps", "Validate and reconcile the missing or conflicting fields before sharing", "Replace the missing numbers with generic dummy values", "Remove every field except names, regardless of the purpose"],
      correct: 1,
      explanation: "Where personal data is shared with another Data Fiduciary, the guidance requires completeness, accuracy, and consistency. The source records should be checked before the handoff."
    },
    {
      module: "Right to correction", topic: "Reported error",
      text: "During a helpline call, a beneficiary says her address in the programme record is wrong. Which response best fits the DPDP guidance?",
      options: ["Record and route the correction request for verification and updating", "Tell her only the original field worker can ever change it", "Ask her to publish her full address in a group chat", "Ignore it until the next annual audit"],
      correct: 0,
      explanation: "The right to correction allows a Data Principal to ask for inaccurate data to be corrected or incomplete data to be completed. Staff should record and escalate the request through the proper process."
    },
    {
      module: "Data quality", topic: "Inconsistent health record",
      text: "Two connected systems show different TB treatment dates for the same person, and a case worker must schedule follow-up. What is the safest DPDP-oriented approach?",
      options: ["Use whichever date is more convenient", "Verify the authoritative source and resolve the inconsistency before acting", "Average the two dates and continue", "Send both records to all field volunteers for a vote"],
      correct: 1,
      explanation: "The data-quality obligation covers consistency as well as completeness and accuracy when data affects a person. Resolve the discrepancy through authorised records and workflows before making the follow-up decision."
    },
    {
      module: "Data minimisation", topic: "Quality review scope",
      text: "A data manager is checking why a monthly report has inconsistent referral counts. Which review is most appropriate?",
      options: ["Open every beneficiary profile even when identifiers are not needed", "Review only the fields and authorised records needed to trace and correct the count", "Export all raw data to a personal laptop for convenience", "Skip the review because quality checks are optional"],
      correct: 1,
      explanation: "The approved summary requires data minimisation and security safeguards alongside data quality. A quality review should use only the necessary data and authorised access."
    }
  ]
});

quizCatalog.push({
  number: 82,
  slug: "partner-sharing-gate",
  shortTitle: "Partner Sharing Gate",
  pageTitle: "DPDP Quiz 82 - Partner Sharing Gate",
  eyebrow: "DPDP Quiz 82 | Partner Sharing Gate",
  heroTitle: "Partner Sharing Gate: Check Purpose, Agreement, and Alternatives",
  heroIntro: "Five practical scenarios for deciding whether a proposed partner-data handoff is covered, controlled, and genuinely necessary.",
  cardDescription: "Five practical checks before partner sharing: consent scope, agreements, minimum data, secure transfer, and escalation.",
  audience: "Programme Officers, partnership teams, BI analysts, and data governance reviewers",
  focus: "Purpose limitation, partner agreements, minimisation, and authorised sharing",
  resultSummary: "Before personal data leaves the programme, confirm purpose coverage, an appropriate agreement, the minimum dataset, and a controlled transfer route.",
  topics: [
    { label: "Obligation Area", text: "Purpose-limited sharing and processor controls" },
    { label: "Project Stage", text: "External partner handoff" },
    { label: "Source", text: "Approved role-guidance.md and data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "Partner sharing", topic: "Consent scope",
      text: "A partner asks for individual beneficiary records to plan a new programme activity that was not named in the original enrolment notice. What should the Programme Officer do first?",
      options: ["Send the records because the partner also serves beneficiaries", "Check whether the original notice covers the sharing and escalate if it does not", "Remove only the beneficiary names and send every other field", "Ask the partner to promise not to reuse the data"],
      correct: 1,
      explanation: "The role guidance says individual-level sharing must be within the original consent notice or otherwise be escalated. A partner's useful purpose does not by itself expand the original collection purpose."
    },
    {
      module: "Partner sharing", topic: "Agreement check",
      text: "Before giving an external service provider access to programme data, which control is specifically expected in the approved guidance?",
      options: ["A data sharing or Data Processing Agreement that includes the necessary safeguards", "A verbal assurance from the provider's project lead", "A public announcement that the provider will receive data", "A one-time export with no record of the access"],
      correct: 0,
      explanation: "The role guidance calls for a data sharing agreement with external partners and for processor contracts to specify security requirements."
    },
    {
      module: "Data minimisation", topic: "Evaluation file",
      text: "An evaluator needs district-level outcome trends, but requests a file containing names, phone numbers, and full beneficiary histories. Which response best follows the learning guidance?",
      options: ["Provide the full file because evaluators may find every field useful", "Prefer aggregated or anonymised trends and limit any data shared to what the evaluation needs", "Replace names with serial numbers and treat the file as automatically anonymous", "Upload the full file to a shared group for faster access"],
      correct: 1,
      explanation: "The BI guidance prefers aggregated or genuinely anonymised data for evaluation and requires minimisation. Replacing names with IDs is only pseudonymisation when re-identification remains possible."
    },
    {
      module: "Secure transfer", topic: "Authorised channel",
      text: "A field coordinator proposes sending an approved partner a beneficiary extract through a personal messaging app because the file is small. What is the safest response?",
      options: ["Use the messaging app if the partner is trusted", "Use the approved secure transfer route and limit access to authorised recipients", "Split the file across several group messages", "Send a screenshot instead of the file"],
      correct: 1,
      explanation: "The approved guidance treats casual messaging of beneficiary details as an avoidable exposure risk. Sharing should use authorised, controlled channels with access limited to those who need it."
    },
    {
      module: "Escalation", topic: "Unclear request",
      text: "A government office asks for a detailed beneficiary list outside the normal reporting workflow, but the legal basis and purpose are unclear. What should the receiving team do?",
      options: ["Release the list immediately because the request came from government", "Ignore the request without documenting it", "Check the applicable reporting basis and escalate the out-of-scope request", "Share the list after deleting a few optional columns"],
      correct: 2,
      explanation: "Implementor guidance says to escalate government or partner requests outside normal scope. Sharing may be permitted when required by law, but the basis and scope must be checked rather than assumed."
    }
  ]
});

quizCatalog.push({
  number: 83,
  slug: "jharkhand-rights-desk",
  shortTitle: "Jharkhand Rights Desk",
  pageTitle: "DPDP Quiz 83 - Jharkhand Rights Desk",
  eyebrow: "DPDP Quiz 83 | Jharkhand Rights Desk",
  heroTitle: "Jharkhand Rights Desk: Receive, Verify, and Route Requests",
  heroIntro: "Five field-desk scenarios on recognising a data-rights request, recording it safely, and routing it for an accountable response.",
  cardDescription: "Five practical checks for field teams handling access, correction, erasure, grievance, and identity-verification requests.",
  audience: "Gandhi Fellows, Implementors, Programme Officers, and privacy contact teams",
  focus: "Data Principal rights, request records, identity checks, escalation, and respectful field handling",
  resultSummary: "A rights request is not a disruption to work; it is a request that needs a clear record, careful identity handling, and the right escalation path.",
  topics: [
    { label: "Field Setting", text: "Jharkhand community and programme touchpoints" },
    { label: "Obligation Area", text: "Access, correction, erasure, and grievance handling" },
    { label: "Source", text: "Approved learning-modules.md and consent-templates.md" }
  ],
  questions: [
    {
      module: "Data rights", topic: "Recognising a request",
      text: "At a Jharkhand health outreach, a beneficiary says, \"Please tell me what information you have about me and why you use it.\" How should the field worker treat this?",
      options: ["As a data-access request that should be recorded and routed through the stated contact path", "As a casual question that needs no record", "As consent to collect more information", "As a request that only a government office may make"],
      correct: 0,
      explanation: "The learning material gives people a right to know what data is held and how it is used. The worker should note the request and use the established routing path rather than dismiss it."
    },
    {
      module: "Correction", topic: "Safe record update",
      text: "A beneficiary says her mobile number in a follow-up register is wrong. What is the best immediate field response?",
      options: ["Change it from memory without noting the request", "Record the correction request and pass it to the authorised supervisor or system process", "Share a photograph of the register in a group chat for confirmation", "Tell her corrections are possible only at the end of the programme"],
      correct: 1,
      explanation: "The quick guidance directs field teams to note an incorrect-data concern and inform the supervisor. An authorised workflow preserves accuracy and avoids exposing the register."
    },
    {
      module: "Erasure", topic: "Purpose completed",
      text: "A participant asks for deletion of contact details after the follow-up purpose described in the notice has ended. Which response is most appropriate?",
      options: ["Explain the request will be routed for review under the retention and erasure process", "Promise immediate deletion from every system without checking records", "Keep the details indefinitely because they might be useful later", "Ask the participant to post the request publicly"],
      correct: 0,
      explanation: "The references connect deletion requests with defined purpose and retention controls. The request should be routed for an accountable review, not ignored or handled through an unsafe informal channel."
    },
    {
      module: "Identity handling", topic: "Verification proportionate to risk",
      text: "Someone calls the privacy contact asking for a copy of a beneficiary's records. Before disclosing personal data, what should the team do?",
      options: ["Send the records because the caller knows the beneficiary's village", "Use a proportionate verification step before processing the request", "Ask for unrelated family records to make verification stronger", "Read the records aloud on a shared speakerphone"],
      correct: 1,
      explanation: "Rights handling must protect the person's data while responding. Verification should be sufficient for the request without collecting unnecessary extra information."
    },
    {
      module: "Grievance", topic: "Clear contact route",
      text: "A field notice tells people they can complain about data handling but provides no contact, phone number, or escalation route. What key improvement is needed?",
      options: ["Add a clear privacy contact or grievance mechanism people can actually use", "Remove the grievance statement because it creates work", "Tell people to find a contact online without assistance", "Replace the notice with a general promise of confidentiality"],
      correct: 0,
      explanation: "The consent templates require a practical contact route for questions, rights, and complaints. A vague promise does not give a person a usable way to seek redress."
    }
  ]
});

quizCatalog.push({
  number: 84,
  slug: "phase-two-consent-manager-readiness",
  shortTitle: "Phase II Consent Manager Readiness",
  pageTitle: "DPDP Quiz 84 - Phase II Consent Manager Readiness",
  eyebrow: "DPDP Quiz 84 | Phase II Consent Manager Readiness",
  heroTitle: "Phase II Consent Manager Readiness: Plan the Next Milestone",
  heroIntro: "Five planning questions on the Consent Manager milestone, the November 2026 preparation target, and the work teams should sequence before full compliance.",
  cardDescription: "Five practical questions on Consent Manager readiness, data mapping, ownership, and the path from Phase II preparation to full compliance.",
  audience: "BIDA, IT Governance, platform teams, Legal, and programme leaders",
  focus: "Phase II timing, Consent Manager framework, readiness sequencing, and accountable ownership",
  resultSummary: "Phase II is a preparation milestone, not a reason to defer the wider programme. Clear ownership and early evidence-building make the May 2027 deadline manageable.",
  topics: [
    { label: "Project Stage", text: "Phase II readiness and compliance sequencing" },
    { label: "Obligation Area", text: "Consent Manager framework and privacy programme preparation" },
    { label: "Source", text: "Approved compliance-timeline.md" }
  ],
  questions: [
    {
      module: "Timeline", topic: "Phase II milestone",
      text: "According to the approved timeline, when does the Consent Manager framework become active?",
      options: ["13 November 2025", "13 November 2026", "13 May 2027", "Only after Piramal Foundation appoints a full-time DPO"],
      correct: 1,
      explanation: "The timeline identifies 13 November 2026 as Phase II, when Rule 4 and the Consent Manager framework become active."
    },
    {
      module: "Preparation", topic: "Early action",
      text: "A platform team says it will start data mapping only after the full-compliance date arrives. What does the timeline recommend instead?",
      options: ["Start the privacy programme and data inventory now as preparation work", "Wait until every rule is enforceable", "Map only paper records and ignore platforms", "Ask each vendor to decide what to map"],
      correct: 0,
      explanation: "The Phase II readiness section says the privacy programme and data inventory should start now, rather than waiting for the May 2027 full-compliance deadline."
    },
    {
      module: "Governance", topic: "Consent Manager role",
      text: "What is the timeline's specific Phase II implication for an organisation acting as a Consent Manager?",
      options: ["It must register with the DPBI", "It may stop maintaining consent records", "It becomes exempt from security safeguards", "It can replace all beneficiary notices with a single verbal statement"],
      correct: 0,
      explanation: "The approved timeline says the Consent Manager framework becomes active in Phase II and Consent Managers require registration with the DPBI."
    },
    {
      module: "Platform planning", topic: "ABDM alignment",
      text: "Before the Phase II milestone, what should the ABDM integration team do according to the timeline?",
      options: ["Assess whether the ABDM consent architecture aligns with the relevant requirements", "Assume ABDM consent automatically covers every DPDP requirement", "Remove all consent records to reduce risk", "Delay all platform reviews until May 2027"],
      correct: 0,
      explanation: "The timeline lists an ABDM consent architecture alignment assessment as a Q4 2026 priority for the platform team."
    },
    {
      module: "Ownership", topic: "Privacy programme",
      text: "Which teams are assigned ownership for initiating the privacy programme in the readiness timeline?",
      options: ["IT Governance and BIDA", "Only external auditors", "Only field fellows", "Only the Data Protection Board of India"],
      correct: 0,
      explanation: "The timeline assigns privacy-programme initiation to IT Governance and BIDA, with work beginning before the later full-compliance date."
    }
  ]
});

quizCatalog.push({
  number: 85,
  slug: "data-fiduciary-accountability",
  shortTitle: "Data Fiduciary Accountability",
  pageTitle: "DPDP Quiz 85 - Data Fiduciary Accountability",
  eyebrow: "DPDP Quiz 85 | Data Fiduciary Accountability",
  heroTitle: "Data Fiduciary Accountability: Own the Decision and the Safeguards",
  heroIntro: "Five practical questions on the Data Fiduciary's responsibility for accurate decisions, processor safeguards, notice design, and accountable handling of personal data.",
  cardDescription: "Five practical questions on Data Fiduciary accountability: accurate decisions, processor safeguards, clear notices, and responsible handling of personal data.",
  audience: "Programme leads, platform owners, Legal, IT Governance, and delivery partners",
  focus: "Data quality, processor safeguards, notice duties, breach accountability, and documented ownership",
  resultSummary: "A Data Fiduciary cannot delegate away accountability. Sound governance links clear purposes, reliable records, processor controls, and timely action when something goes wrong.",
  topics: [
    { label: "Obligation Area", text: "Data Fiduciary obligations under Section 8 and Rules 3, 6, and 7" },
    { label: "Difficulty", text: "Intermediate accountability and governance judgment" },
    { label: "Source", text: "Approved act-and-rules-summary.md" }
  ],
  questions: [
    {
      module: "Data quality", topic: "Benefit eligibility decision",
      text: "A programme will use beneficiary records to decide who receives a follow-up service. Before the decision is made, what quality standard must the Data Fiduciary ensure?",
      options: ["The records are complete, accurate, and consistent", "The records are as detailed as possible, even if conflicting", "The decision is made from the first record received", "The records are shared publicly so anyone can edit them"],
      correct: 0,
      explanation: "The approved summary says data used for a decision affecting a beneficiary must be complete, accurate, and consistent. This protects the person as well as the programme's decision-making."
    },
    {
      module: "Processor controls", topic: "Vendor agreement",
      text: "A cloud vendor processes beneficiary data for a programme. Which safeguard should the Data Fiduciary require in the vendor arrangement?",
      options: ["Contractual provisions requiring the Data Processor to maintain equivalent security safeguards", "A promise that the vendor will decide its own retention rules", "Permission for the vendor to use the records for unrelated marketing", "No written obligations if the vendor is technically experienced"],
      correct: 0,
      explanation: "Rule 6 safeguards include contractual provisions requiring Data Processors to maintain equivalent security. Technical capability does not remove the need for accountable contractual controls."
    },
    {
      module: "Notice", topic: "Purpose change request",
      text: "A team plans to collect mobile numbers for appointment reminders and later use them for an unrelated research invitation. What should guide the Data Fiduciary before the new use?",
      options: ["The notice and consent must state a specific purpose; broad future-use language is not enough", "A mobile number can be used for any purpose once collected", "The team may change the purpose if the invitation is short", "The new use is automatically allowed when sent by a programme partner"],
      correct: 0,
      explanation: "The approved notice guidance requires specific data items and a specific purpose. It rejects blanket language that tries to authorise every future use."
    },
    {
      module: "Breach accountability", topic: "Third-party incident",
      text: "A Data Processor reports that personal data was exposed through its system. What is the most appropriate Data Fiduciary response under the approved summary?",
      options: ["Treat it as a personal data breach and begin the required notification and mitigation response", "Leave notification entirely to the processor because the system is theirs", "Wait for a beneficiary to complain before recording the incident", "Delete the affected records immediately without investigating"],
      correct: 0,
      explanation: "The summary requires action on becoming aware of a personal data breach: affected people are notified immediately, DPBI receives an initial notification without delay, and the detailed report follows within 72 hours."
    },
    {
      module: "Governance", topic: "Ownership of data purpose",
      text: "Which organisation role is accountable for deciding why and how personal data is processed in its own programme?",
      options: ["The Data Fiduciary", "Any individual employee who collects a form", "The Data Principal", "The Data Protection Board of India"],
      correct: 0,
      explanation: "The DPDP framework distinguishes the Data Fiduciary, which determines the purpose and means of processing, from people providing data, staff acting for it, and the regulator."
    }
  ]
});

quizCatalog.push({
  number: 86,
  slug: "international-sharing-controls",
  shortTitle: "International Sharing Controls",
  pageTitle: "DPDP Quiz 86 - International Sharing Controls",
  eyebrow: "DPDP Quiz 86 | International Sharing Controls",
  heroTitle: "International Sharing Controls: Purpose, Minimisation, and Review",
  heroIntro: "Five practical questions on assessing an international data-sharing request while preserving purpose limitation, minimisation, and the safeguards that still apply.",
  cardDescription: "Five practical questions on reviewing international data sharing, keeping transfers proportionate, and monitoring the current restriction position.",
  audience: "Programme leads, BI analysts, platform owners, and partner-management teams",
  focus: "Cross-border transfer, minimisation, purpose limitation, research boundaries, and current restrictions",
  resultSummary: "International transfers are not a shortcut around DPDP duties: teams still need a defined purpose, proportionate data, safeguards, and an up-to-date restriction check.",
  topics: [
    { label: "Data Lifecycle", text: "Partner sharing and international transfer review" },
    { label: "Obligation Area", text: "Section 16 transfer controls and continuing data-protection duties" },
    { label: "Source", text: "Approved act-and-rules-summary.md" }
  ],
  questions: [
    {
      module: "Transfer review", topic: "Starting position",
      text: "A BI team plans to send personal-data records to an overseas implementation partner. What is the approved summary's starting position on an international transfer?",
      options: ["It may be transferred unless the Central Government restricts the relevant country or entity", "It is always prohibited once data leaves India", "It is permitted only after every beneficiary gives a notarised letter", "It is allowed only when the recipient is a government department"],
      correct: 0,
      explanation: "The approved summary describes a negative-list approach: international transfers are permitted unless the Central Government restricts a country or entity. Teams must still meet the other applicable DPDP duties."
    },
    {
      module: "Minimisation", topic: "Donor reporting",
      text: "An international donor requests a beneficiary-level file to understand programme performance, but an aggregated dashboard would answer its question. What is the best DPDP-oriented choice?",
      options: ["Use the aggregated dashboard and avoid sharing identifiable records that are unnecessary", "Send the entire raw file because the donor is overseas", "Add more identifiers so the donor can validate each record", "Publish the file first so the transfer is transparent"],
      correct: 0,
      explanation: "The summary keeps international transfers subject to purpose limitation and minimisation. If aggregate reporting meets the need, it is the more proportionate option."
    },
    {
      module: "Purpose", topic: "New recipient use",
      text: "A cloud provider hosts programme data internationally and asks to reuse identifiable records for an unrelated product study. What should the programme team conclude?",
      options: ["The unrelated reuse needs a valid, specific basis; hosting does not authorise a new purpose", "The provider can reuse it because the data is already outside India", "The reuse is fine if names are kept in a separate spreadsheet", "Any vendor can choose new purposes after signing a security clause"],
      correct: 0,
      explanation: "A transfer does not remove purpose limits. The references require processing to remain tied to a defined purpose rather than treating collection or hosting as permission for unrelated use."
    },
    {
      module: "Research", topic: "Evaluation dataset",
      text: "An overseas evaluator proposes research using programme records and says the results will not decide anything about an individual beneficiary. Which additional condition is still required for the research exemption described in the summary?",
      options: ["Follow the specified standards, including lawful processing, data minimisation, and security safeguards", "Delete every security control because research is exempt", "Make individual records public so results can be checked", "Use the data for beneficiary-specific eligibility decisions"],
      correct: 0,
      explanation: "The research and statistical exemption is conditional. The approved summary says the work must not make an individual-specific decision and must follow the Second Schedule standards, including minimisation and safeguards."
    },
    {
      module: "Monitoring", topic: "Restriction check",
      text: "Before approving a new transfer to an international partner, what continuing governance step does the summary recommend?",
      options: ["Monitor MeitY notifications for any restricted-country list", "Assume the rules can never change after the first transfer", "Wait for a complaint before checking eligibility", "Check only whether the partner has a social-media page"],
      correct: 0,
      explanation: "The summary notes that the restricted-country position can change and specifically directs teams to monitor MeitY notifications for a restricted list."
    }
  ]
});

quizCatalog.push({
  number: 87,
  slug: "incident-evidence-preservation",
  shortTitle: "Incident Evidence Preservation",
  pageTitle: "DPDP Quiz 87 - Incident Evidence Preservation",
  eyebrow: "DPDP Quiz 87 | Incident Evidence Preservation",
  heroTitle: "Incident Evidence Preservation: Secure the Facts Before the Fix",
  heroIntro: "Five breach-response scenarios on preserving evidence, containing exposure, and building an accurate incident record before remediation changes the facts.",
  cardDescription: "Five practical questions on evidence preservation, containment, notification facts, and post-breach learning.",
  audience: "Field teams, programme leads, IT staff, and incident-response coordinators",
  focus: "Breach evidence, physical and technical containment, notification records, and root-cause follow-through",
  resultSummary: "A sound breach response contains harm quickly while preserving the facts needed for notification, investigation, and prevention.",
  topics: [
    { label: "Project Stage", text: "Incident response: containment, assessment, notification, and review" },
    { label: "Obligation Area", text: "Section 8(6) and Rule 7 breach-response practice" },
    { label: "Source", text: "Approved breach-response-sop.md" }
  ],
  questions: [
    {
      module: "Technical response", topic: "Cloud-account compromise",
      text: "A cloud-storage account may be compromised and its access logs could change during remediation. What should the IT team do before attempting a fix?",
      options: ["Export or preserve the relevant logs and evidence, then isolate access and remediate", "Delete the logs so the attacker cannot see them", "Wait for the full investigation before containing access", "Reset every system without recording what was affected"],
      correct: 0,
      explanation: "The SOP directs teams to preserve logs before taking action in a technical breach, then isolate the affected system and revoke compromised access. Evidence supports both assessment and the required reporting."
    },
    {
      module: "Physical response", topic: "Wrong-recipient file",
      text: "A field officer sends a beneficiary file to the wrong email recipient. Which immediate action is specifically called for alongside documentation?",
      options: ["Contact the unintended recipient, request deletion, and record the response", "Recall the email silently and close the incident", "Send the file to more recipients so no one is singled out", "Wait until the recipient confirms harm before acting"],
      correct: 0,
      explanation: "For a wrongly shared file, the physical-breach checklist says to contact the recipient, request deletion, and document their response while preserving the incident evidence."
    },
    {
      module: "Assessment", topic: "Incident scope",
      text: "Which fact is most important to establish during the SOP's early assessment of a data breach?",
      options: ["What personal data was affected and approximately how many Data Principals may be involved", "Whether the team can finish the final report before telling anyone", "Which staff member should be blamed first", "Whether the incident is likely to attract press attention"],
      correct: 0,
      explanation: "The assessment checklist requires teams to identify the personal data involved, approximate affected people, likely harm, whether the breach is contained, timing, and likely cause."
    },
    {
      module: "DPBI reporting", topic: "Detailed report",
      text: "Which item belongs in the detailed report to the DPBI within 72 hours, rather than being omitted because containment has finished?",
      options: ["Mitigation measures and remedial steps taken to prevent recurrence", "Only the name of the staff member who discovered the incident", "A promise to never disclose the incident", "A list of unrelated programme achievements"],
      correct: 0,
      explanation: "The SOP lists mitigation, circumstances and reasons, findings about the cause, remedial steps, and the outcome of Data Principal notifications as detailed-report content."
    },
    {
      module: "Post-breach review", topic: "Learning loop",
      text: "After a contained breach, which follow-through best matches the SOP's 30-day review expectations?",
      options: ["Complete root-cause analysis, address the gap, follow up with affected people, and update the SOP if needed", "Erase all incident records to make the event disappear", "Treat the event as closed once the first notification is sent", "Focus only on individual blame and skip process improvements"],
      correct: 0,
      explanation: "The post-breach checklist calls for root-cause analysis, a technical or process fix, follow-up with affected people, notification of remediation steps, and SOP improvement without a blame culture."
    }
  ]
});

quizCatalog.push({
  number: 88,
  slug: "intermediate-breach-notice-practice",
  shortTitle: "Intermediate Breach Notice Practice",
  pageTitle: "DPDP Quiz 88 - Intermediate Breach Notice Practice",
  eyebrow: "DPDP Quiz 88 | Intermediate Breach Notice Practice",
  heroTitle: "Breach Notices: Clear, Timely, and Useful",
  heroIntro: "Five intermediate scenarios on communicating a personal data breach clearly, recording response activity, and keeping Data Principal notifications useful during a fast-moving incident.",
  cardDescription: "Five intermediate scenarios on breach notice content, field communication, response records, and timely escalation.",
  audience: "Programme leads, field supervisors, privacy contacts, and incident-response teams",
  focus: "Data Principal notice content, accessible communication, response evidence, and incident escalation",
  resultSummary: "Effective breach notices explain the event, likely effects, protective steps, and a reliable contact route without delaying the wider response.",
  topics: [
    { label: "Difficulty", text: "Intermediate: applied incident-notification decisions" },
    { label: "Obligation Area", text: "Rule 7 Data Principal notification and incident documentation" },
    { label: "Source", text: "Approved breach-response-sop.md" }
  ],
  questions: [
    {
      module: "Data Principal notice", topic: "Useful notification", 
      text: "A beneficiary asks what a breach message should tell them besides the fact that an incident happened. Which response best follows the SOP?",
      options: ["The likely consequences, the mitigation underway, steps they can take, and a privacy contact", "Only that the organisation is investigating", "The private names of every staff member involved", "Nothing further until the detailed DPBI report is complete"],
      correct: 0,
      explanation: "The SOP requires a description of the breach, likely consequences, steps being taken, practical self-protection steps, and contact details for questions."
    },
    {
      module: "Field notification", topic: "Low connectivity", 
      text: "Some affected beneficiaries have no reliable phone or WhatsApp access after a field data incident. What does the SOP recommend where practical?",
      options: ["Use field teams to notify people in person and document attempts and outcomes", "Skip notification because a digital channel is unavailable", "Wait until every beneficiary changes their phone number", "Publish the full affected list publicly"],
      correct: 0,
      explanation: "For low-connectivity settings, the SOP calls for in-person notification by field teams where practical, with documented attempts and outcomes."
    },
    {
      module: "Initial reporting", topic: "Known facts", 
      text: "An incident team has not yet confirmed the full root cause of a suspected data exposure. What should it do about the initial breach report?",
      options: ["Report the known facts without delay and investigate in parallel", "Wait until the investigation can identify every contributing factor", "Discard uncertain details and avoid recording the discovery time", "Send only a final report after 72 hours"],
      correct: 0,
      explanation: "The SOP says not to wait for investigation completion: report first and investigate in parallel, using the known nature, extent, timing, location, and likely impact."
    },
    {
      module: "Response records", topic: "Notification evidence", 
      text: "Why should the team record how many affected people were notified, by which channel, and with what outcome?",
      options: ["It forms part of the detailed DPBI-report record of Data Principal notifications", "It replaces the need to contain the incident", "It is needed only if a donor requests it", "It lets the team avoid assessing likely harm"],
      correct: 0,
      explanation: "The detailed DPBI report must include a report on notifications given to affected Data Principals, including numbers, methods, and outcomes."
    },
    {
      module: "Escalation", topic: "After-hours discovery", 
      text: "A Gandhi Fellow discovers a possible loss of beneficiary data late at night. What escalation default does the SOP set?",
      options: ["Escalate immediately through the supervisor and IT path; do not wait for normal working hours", "Keep a personal note and report at the next weekly meeting", "Notify only after confirming that actual harm occurred", "Contact affected people first but tell no internal team"],
      correct: 0,
      explanation: "The escalation path requires immediate reporting through the Program Officer and IT Governance or BIDA route, and explicitly says not to wait for normal working hours."
    }
  ]
});

quizCatalog.push({
  number: 89,
  slug: "phase-three-readiness-calendar",
  shortTitle: "Phase III Readiness Calendar",
  pageTitle: "DPDP Quiz 89 - Phase III Readiness Calendar",
  eyebrow: "DPDP Quiz 89 | Phase III Readiness Calendar",
  heroTitle: "Phase III Readiness: Turning Dates into Actions",
  heroIntro: "Five practical planning scenarios for converting the DPDP rollout timeline into accountable programme, platform, and field-team work.",
  cardDescription: "Five readiness-planning scenarios on rollout dates, ownership, platform controls, and preparing for full DPDP compliance.",
  audience: "Programme leaders, IT Governance, BIDA, and implementation teams",
  focus: "Phase I through III timing, accountable preparation, platform review, and full-compliance readiness",
  resultSummary: "This set reinforces the published DPDP rollout dates and the practical work needed to be ready before Phase III.",
  topics: [
    { label: "Project Stage", text: "Readiness planning, gap assessment, remediation, and final compliance preparation" },
    { label: "Obligation Area", text: "DPDP Rules rollout and operational ownership" },
    { label: "Source", text: "Approved compliance-timeline.md" }
  ],
  questions: [
    {
      module: "Compliance timeline", topic: "Hard deadline",
      text: "A team hears that full DPDP compliance may be accelerated to November 2026 and pauses its May 2027 planning. What should its plan use as the hard deadline under the approved timeline?",
      options: ["13 May 2027, unless a new gazette notification changes the position", "13 November 2025, because every Rule took effect immediately", "The next annual audit date chosen internally", "Only the date on which a beneficiary first complains"],
      correct: 0,
      explanation: "The timeline says the proposed acceleration had not been confirmed by gazette notification. Teams should plan for 13 May 2027 as the hard deadline while treating November 2026 as the preparation target."
    },
    {
      module: "Phase I", topic: "Grievance path",
      text: "Which immediate operational check belongs to Phase I of the rollout rather than waiting for the full-compliance phase?",
      options: ["Ensure the grievance escalation path works because DPBI complaints are already possible", "Wait to identify any privacy contact until after May 2027", "Retire all programme platforms immediately without review", "Publish every beneficiary record to demonstrate transparency"],
      correct: 0,
      explanation: "The timeline lists a working grievance escalation path, first-response protocol, leadership awareness, and an internal privacy contact as actions for the immediate Phase I period."
    },
    {
      module: "Readiness target", topic: "Data mapping ownership",
      text: "Who should jointly start the data inventory and mapping work for personal data held across programmes?",
      options: ["BIDA and programme teams", "Only an external donor", "Field volunteers without programme input", "Only the Data Protection Board of India"],
      correct: 0,
      explanation: "The approved readiness table assigns data inventory and mapping—what personal data is held, where, and why—to BIDA and programme teams."
    },
    {
      module: "Platform readiness", topic: "DHIS2 audit trail",
      text: "During a DHIS2 readiness review, what log-retention control should the team confirm before the Phase III deadline?",
      options: ["Audit logs are retained for at least one year", "Logs are deleted every week to save space", "Only successful logins are recorded", "Logs are shared in public groups for peer review"],
      correct: 0,
      explanation: "The timeline identifies confirmation of at least one-year DHIS2 audit-log retention as a Rule 6 readiness action."
    },
    {
      module: "Final preparation", topic: "Children's data",
      text: "For Bihar maternal and child health work, which Q4 2026 preparation step is specified for children's personal data?",
      options: ["Establish parental consent or healthcare-exemption documentation", "Use a blanket donor-release statement for all child data", "Stop recording health data in every care setting", "Treat a photograph as automatically covered by a health-service purpose"],
      correct: 0,
      explanation: "The timeline directs MCH/RMNCH+A programmes to establish parental-consent or healthcare-exemption documentation for children's data by Q4 2026."
    }
  ]
});

quizCatalog.push({
  number: 90,
  slug: "platform-lifecycle-cleanup",
  shortTitle: "Platform Lifecycle Cleanup",
  pageTitle: "DPDP Quiz 90 - Platform Lifecycle Cleanup",
  eyebrow: "DPDP Quiz 90 | Platform Lifecycle Cleanup",
  heroTitle: "Platform Lifecycle Cleanup: Retain, Protect, and Erase",
  heroIntro: "Five operational scenarios for turning retention, erasure, backup, and device-cleanup requirements into routine platform controls.",
  cardDescription: "Five lifecycle-control scenarios on retention rules, pre-erasure notice, field-device cleanup, backups, and rights-based deletion.",
  audience: "Platform owners, IT teams, programme data leads, and field supervisors",
  focus: "Retention policies, automated erasure, backups, device cleanup, and deletion requests",
  resultSummary: "This set reinforces the practical controls that prevent personal data from being retained or copied longer than needed.",
  topics: [
    { label: "Data Lifecycle", text: "Retention, deletion, backup recovery, and device cleanup" },
    { label: "Obligation Area", text: "Rule 8 erasure and Rule 6 security safeguards" },
    { label: "Source", text: "Approved act-and-rules-summary.md and data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "Erasure and retention", topic: "Purpose completion",
      text: "A programme database keeps beneficiary contact records after its follow-up purpose has ended, with no legal retention requirement recorded. What control should the platform owner apply?",
      options: ["Keep every record indefinitely in case a future project wants it", "Erase the data under the documented retention policy once the purpose is served", "Move the records to a staff member's personal drive", "Publish the records so beneficiaries can check them"],
      correct: 1,
      explanation: "The approved summary says personal data must be erased when the purpose is no longer served unless retention is required by law; platforms should have documented retention policies."
    },
    {
      module: "Rule 8 control", topic: "Pre-erasure notice",
      text: "An automated cleanup job is scheduled to remove dormant personal-data records tonight. What user-facing step must be built into the workflow before that erasure?",
      options: ["Send affected Data Principals a notice at least 48 hours before erasure", "Wait to explain only if someone complains after deletion", "Ask a donor to approve each deletion", "Disable the cleanup job permanently"],
      correct: 0,
      explanation: "The source requires notice to the Data Principal at least 48 hours before erasure under the documented erasure workflow."
    },
    {
      module: "ODK audit checklist", topic: "Post-sync cleanup",
      text: "A field tablet has successfully synced forms containing personal data to the approved server. Which checklist control most directly limits unnecessary local retention?",
      options: ["Leave every synced form on the tablet for convenience", "Copy the forms into a personal messaging app", "Delete personal-data forms from the device after successful sync", "Turn off device encryption to make cleanup faster"],
      correct: 2,
      explanation: "The field-device checklist asks whether forms containing personal data are deleted from devices after successful sync."
    },
    {
      module: "Security safeguards", topic: "Recoverable backups",
      text: "A platform lead says backups are complete because files are created nightly, but no restore has ever been attempted. What additional assurance does the audit checklist require?",
      options: ["Backups should be tested for restorability", "Backups should be emailed to all staff", "Backups make access controls unnecessary", "The team should stop recording whether backups exist"],
      correct: 0,
      explanation: "The audit checklist separately asks whether there is a regular backup process and whether backups are tested for restorability."
    },
    {
      module: "Data Principal rights", topic: "Deletion request",
      text: "A beneficiary submits a request to delete her record from a programme platform. Which technical capability should the platform's audit review confirm?",
      options: ["Individual records can be deleted on request, subject to any legal retention requirement", "Only a complete platform shutdown can remove one record", "The request can be ignored because records were collected earlier", "Deletion is allowed only when a donor asks"],
      correct: 0,
      explanation: "The checklist asks whether individual records can be deleted on request, while the summary notes that legally required retention remains an exception."
    }
  ]
});

quizCatalog.push({
  number: 91,
  slug: "child-data-decision-path",
  shortTitle: "Child Data Decision Path",
  pageTitle: "DPDP Quiz 91 - Child Data Decision Path",
  eyebrow: "DPDP Quiz 91 | Child Data Decision Path",
  heroTitle: "Child Data: Care, Consent, and Safeguards",
  heroIntro: "Five practical decisions for distinguishing direct child healthcare from other collection and use of children's personal data.",
  cardDescription: "Five child-data scenarios on direct care, parental consent, photographs, verification, and prohibited uses.",
  audience: "Karuna Fellows, field implementors, programme officers, and child-health teams",
  focus: "Healthcare boundaries, verifiable parental consent, photography, and child-data safeguards",
  resultSummary: "This set reinforces when direct healthcare can proceed and when child-data processing needs documented parental consent and extra safeguards.",
  topics: [
    { label: "Obligation Area", text: "Children's personal data and healthcare-use boundaries" },
    { label: "Project Stage", text: "Child health service delivery, enrolment, documentation, and reporting" },
    { label: "Source", text: "Approved learning-modules.md" }
  ],
  questions: [
    {
      module: "Direct healthcare", topic: "Care boundary",
      text: "At a nutrition camp, a Karuna Fellow records a child's weight so the child can receive care during that visit. Which approach matches the learning module?",
      options: ["Use the healthcare exemption for direct care while protecting the data", "Require the child alone to sign a marketing consent form", "Post the child's measurements in a public group", "Treat the information as non-personal because it came from a camp"],
      correct: 0,
      explanation: "The module says a Karuna Fellow recording data for a child's direct healthcare can use the healthcare exemption, but the information still needs careful protection."
    },
    {
      module: "Programme monitoring", topic: "Beyond care",
      text: "After a child-health visit, an implementor wants to enter the child's details into ODK for programme monitoring rather than direct care. What is the stated default?",
      options: ["Obtain parental consent because this goes beyond direct care", "Rely on the child's verbal approval alone", "Assume every health-related use is exempt", "Share the record with any partner without a purpose check"],
      correct: 0,
      explanation: "The module distinguishes direct healthcare from data collection for programme monitoring; the latter requires enrolment consent."
    },
    {
      module: "Media use", topic: "Donor reporting",
      text: "A team wants a photograph of an identifiable child for a donor report. What should happen before taking or using the photograph?",
      options: ["Obtain photography consent and parental consent", "Use the image because the child attended a public camp", "Blur the report only after it has been sent", "Ask another parent in the village to approve it"],
      correct: 0,
      explanation: "The module identifies photographs of children for donor reporting as requiring both photography consent and parental consent."
    },
    {
      module: "Consent verification", topic: "Parent identity",
      text: "Why does the child-data guidance call parental or guardian consent verifiable rather than simply written down?",
      options: ["The parent or guardian's identity must be confirmed through Aadhaar, DigiLocker, or another government-issued identity system", "Any adult's signature is enough without checking identity", "The child can verify the adult after the data is shared", "Verification is needed only for paper forms"],
      correct: 0,
      explanation: "The learning module explains that verifiable consent requires confirming the parent's identity through Aadhaar, DigiLocker, or another government-issued identity system."
    },
    {
      module: "Prohibited processing", topic: "Child wellbeing",
      text: "Which proposed use of children's personal data is expressly prohibited in the learning module?",
      options: ["Behavioural tracking for targeted advertising", "Recording a weight during direct care", "Escalating a child-data question to the programme team", "Applying strong security safeguards to a care record"],
      correct: 0,
      explanation: "The module lists behavioural tracking for targeted advertising, profiling, and processing likely to harm a child's wellbeing as prohibited uses."
    }
  ]
});

quizCatalog.push({
  number: 92,
  slug: "platform-audit-evidence",
  shortTitle: "Platform Audit Evidence",
  pageTitle: "DPDP Quiz 92 - Platform Audit Evidence",
  eyebrow: "DPDP Quiz 92 | Platform Audit Evidence",
  heroTitle: "Platform Audit Evidence: Prove the Control",
  heroIntro: "Five audit-readiness decisions for turning DPDP platform controls into evidence that a review team can check.",
  cardDescription: "Five platform-audit scenarios on inventory, access logs, backups, erasure, and rights-request ownership.",
  audience: "BIDA, IT teams, platform owners, and programme leads",
  focus: "Data inventory, security evidence, retention, erasure, and Data Principal rights",
  resultSummary: "This set reinforces the evidence a platform audit needs before a team can credibly mark a DPDP control complete.",
  topics: [
    { label: "Project Stage", text: "Platform audit and remediation planning" },
    { label: "Obligation Area", text: "Security safeguards, retention, and rights readiness" },
    { label: "Source", text: "Approved data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "Data inventory", topic: "Known storage locations",
      text: "During an audit of a beneficiary platform, the owner can name its main database but cannot say whether personal data also sits in exported files or cloud buckets. What should the audit record show?",
      options: ["A gap, because all locations where personal data is stored should be known", "Green, because the main database is known", "Not applicable unless a breach has happened", "Complete, if the owner promises to check next year"],
      correct: 0,
      explanation: "The general checklist asks whether the organisation knows exactly what personal data the platform stores and where it is held, including tables, files, and cloud buckets."
    },
    {
      module: "Security safeguards", topic: "Access-log evidence",
      text: "A system has access logging switched on, but the platform team cannot show that logs are reviewed or retained for a year. Which audit conclusion best fits the checklist?",
      options: ["The security control is only partial until review and one-year retention are evidenced", "Logging alone closes every security item", "Logs should be removed quickly to reduce storage use", "Only external vendors need to retain logs"],
      correct: 0,
      explanation: "The checklist separately asks whether access logs are enabled and reviewed, and whether they are retained for a minimum of one year."
    },
    {
      module: "Backup readiness", topic: "Restoration test",
      text: "A platform owner says daily backups run automatically, but there is no record of a restoration test. What is the most accurate audit response?",
      options: ["Mark the backup control partial and plan a restorability test", "Mark it complete because backups exist", "Delete the backups to avoid any retention question", "Treat restoration testing as relevant only after data loss"],
      correct: 0,
      explanation: "The checklist asks both whether there is a regular backup process and whether backups are tested for restorability."
    },
    {
      module: "Erasure and retention", topic: "Automated erasure notice",
      text: "A platform is configured to erase records automatically when its retention period ends. What additional process does the audit checklist specifically ask the team to confirm?",
      options: ["A process to notify users 48 hours before automated erasure", "A rule to keep every record indefinitely", "A public list of records scheduled for deletion", "A requirement that only the vendor can erase records"],
      correct: 0,
      explanation: "Under erasure and retention, the checklist asks whether there is a process to notify users 48 hours before automated erasure."
    },
    {
      module: "Data Principal rights", topic: "Request ownership",
      text: "A programme platform can technically receive correction requests, but no named person is responsible for handling them. Which readiness item remains open?",
      options: ["Designation of a person to handle Data Principal rights requests", "Encryption at rest", "Photography consent", "Remote wiping of field devices"],
      correct: 0,
      explanation: "The rights section of the checklist asks whether there is a designated person to handle rights requests, alongside access, correction, deletion, and grievance readiness."
    }
  ]
});

quizCatalog.push({
  number: 93,
  slug: "odk-field-sync-hygiene",
  shortTitle: "ODK Field Sync Hygiene",
  pageTitle: "DPDP Quiz 93 - ODK Field Sync Hygiene",
  eyebrow: "DPDP Quiz 93 | ODK Field Sync Hygiene",
  heroTitle: "ODK Field Sync Hygiene: Protect Data on the Move",
  heroIntro: "Five field-operational checks for keeping beneficiary data protected from collection through successful ODK sync.",
  cardDescription: "Five ODK field scenarios on encrypted devices, minimum fields, sync delays, access control, and retiring old forms.",
  audience: "Field teams, ODK administrators, implementors, and programme leads",
  focus: "Device protection, data minimisation, offline handling, access control, and form retirement",
  resultSummary: "This set reinforces that ODK safeguards begin on the device and continue until data is securely synced, access is controlled, and old sensitive forms are retired.",
  topics: [
    { label: "Field Setting", text: "ODK Collect and ODK Central operations" },
    { label: "Project Stage", text: "Collection, offline storage, sync, and form lifecycle" },
    { label: "Source", text: "Approved data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "Device protection", topic: "Field-device baseline",
      text: "Before a field tablet is used with ODK Collect for beneficiary enrolment, which device condition should the audit confirm?",
      options: ["Full device encryption is enabled", "The screen wallpaper shows the programme logo", "The tablet can connect to every public Wi-Fi network", "The device has no passcode so handovers are faster"],
      correct: 0,
      explanation: "The ODK-specific checklist asks whether phones and tablets running ODK have full device encryption enabled."
    },
    {
      module: "Data minimisation", topic: "Form design",
      text: "A revised ODK form adds a household landmark field because it might be useful someday, but no programme purpose has been identified. What should the reviewer do?",
      options: ["Remove or justify the field so the form collects only the minimum required data", "Add it because future usefulness is enough", "Collect it only from people who ask no questions", "Put the field in a separate spreadsheet after sync"],
      correct: 0,
      explanation: "The checklist asks whether ODK forms collect only the minimum required fields; an undefined future use does not establish that need."
    },
    {
      module: "Offline handling", topic: "Sync-delay policy",
      text: "A field team leaves completed ODK forms on devices for an open-ended period after network access returns. Which control needs clarification?",
      options: ["The maximum offline-period policy and local-storage duration before sync", "The colour used for the form submit button", "Whether every device uses the same ringtone", "Whether field staff print every completed form"],
      correct: 0,
      explanation: "The ODK checklist asks how long data remains on a device before sync and whether there is a maximum offline-period policy."
    },
    {
      module: "ODK Central", topic: "Authorised access",
      text: "Which ODK Central setup best matches the checklist for protecting submissions and forms?",
      options: ["Restrict submission access and form management to authorised staff", "Give every volunteer administrator access for flexibility", "Allow shared credentials during busy campaigns", "Publish form-management passwords in the field group"],
      correct: 0,
      explanation: "The checklist calls for ODK Central submission access and form management to be restricted to authorised staff."
    },
    {
      module: "Form lifecycle", topic: "Sensitive legacy fields",
      text: "A superseded ODK form still contains sensitive fields that are no longer needed. What should the programme verify?",
      options: ["That the old form version is retired", "That the old form stays available for any future experiment", "That the form is renamed without changing access", "That field staff memorise the sensitive fields"],
      correct: 0,
      explanation: "The ODK checklist specifically asks whether old form versions containing sensitive fields are retired."
    }
  ]
});

quizCatalog.push({
  number: 94,
  slug: "breach-first-hour-actions",
  shortTitle: "Breach First-Hour Actions",
  pageTitle: "DPDP Quiz 94 - Breach First-Hour Actions",
  eyebrow: "DPDP Quiz 94 | Breach First-Hour Actions",
  heroTitle: "Breach First-Hour Actions: Contain, Preserve, Escalate",
  heroIntro: "Five incident-response decisions for taking the right first actions when personal data may have been exposed or lost.",
  cardDescription: "Five breach-response scenarios on lost devices, evidence preservation, escalation, recipient deletion, and the 72-hour reporting clock.",
  audience: "Field teams, programme leads, IT teams, and incident responders",
  focus: "Containment, evidence preservation, escalation, assessment, and timely notification",
  resultSummary: "This set reinforces that teams must report promptly, contain safely, preserve evidence, and investigate alongside—not before—notification work.",
  topics: [
    { label: "Project Stage", text: "Incident discovery and the first response hour" },
    { label: "Obligation Area", text: "Personal data breach containment and notification" },
    { label: "Source", text: "Approved breach-response-sop.md" }
  ],
  questions: [
    {
      module: "Lost device", topic: "Immediate escalation",
      text: "A field implementor discovers that a phone containing unsynced beneficiary ODK forms has been stolen. What should happen in the first hour?",
      options: ["Report it to the supervisor and IT immediately so remote-wipe and documentation steps can begin", "Wait for the phone to be recovered before reporting", "Delete central records so the device data no longer matters", "Notify only the donor because it funded the device"],
      correct: 0,
      explanation: "The SOP directs staff to report a lost or stolen device to the supervisor and IT immediately; IT can attempt a remote wipe and the team should document the device, timing, location, and data involved."
    },
    {
      module: "Technical breach", topic: "Preserve before remediation",
      text: "An administrator sees signs that an unauthorised account accessed a beneficiary database. Before trying to repair the system, what evidence-focused action is required?",
      options: ["Preserve logs and relevant evidence before changes are made", "Clear logs to prevent further access", "Wait until the detailed investigation is complete", "Ask users to change passwords without recording anything"],
      correct: 0,
      explanation: "For a technical breach, the SOP says to preserve logs before taking action and not to attempt a fix before the incident is documented."
    },
    {
      module: "Wrong recipient", topic: "Containment request",
      text: "A spreadsheet with beneficiary details is emailed to the wrong recipient. Which containment step does the SOP specify?",
      options: ["Contact the recipient, request deletion, and document their response", "Recall the message silently and take no further action", "Send the file again with a password but no explanation", "Treat it as harmless if the recipient is known to the team"],
      correct: 0,
      explanation: "The physical-breach containment checklist says to contact the wrong recipient, request deletion, and document the response."
    },
    {
      module: "Reporting clock", topic: "When time starts",
      text: "When does the SOP say the 72-hour breach-reporting clock begin?",
      options: ["When any person in Piramal Foundation becomes aware of the breach", "When Legal finishes its investigation", "When a Data Principal complains", "When the affected system is fully restored"],
      correct: 0,
      explanation: "The SOP states that the 72-hour deadline runs from the time any person in Piramal Foundation becomes aware; reporting and investigation should proceed in parallel."
    },
    {
      module: "Data Principal notice", topic: "Useful protective guidance",
      text: "Which item belongs in a Data Principal breach notification under the SOP?",
      options: ["Steps the person can take to protect themselves and a privacy contact for questions", "The internal password used by the incident team", "A promise that no personal data was involved without assessment", "Only a statement that the organisation is investigating"],
      correct: 0,
      explanation: "The required notification content includes what happened, likely consequences, mitigation steps, protective actions the person can take, and privacy contact details."
    }
  ]
});

quizCatalog.push({
  number: 95,
  slug: "field-data-quality-handoff",
  shortTitle: "Field Data Quality Handoff",
  pageTitle: "DPDP Quiz 95 - Field Data Quality Handoff",
  eyebrow: "DPDP Quiz 95 | Field Data Quality Handoff",
  heroTitle: "Field Data Quality Handoff: Complete, Accurate, and Controlled",
  heroIntro: "Five practical decisions for protecting data quality when beneficiary records move from field collection into programme decisions and sharing.",
  cardDescription: "Five field-to-platform scenarios on accurate records, controlled corrections, quality checks, authorised sharing, and retention-aware handoffs.",
  audience: "Field teams, programme officers, data stewards, and platform teams",
  focus: "Completeness, accuracy, consistency, correction workflows, and authorised sharing",
  resultSummary: "This set reinforces that data used for decisions or sharing needs quality checks, a traceable correction route, and access limited to people with a legitimate role.",
  topics: [
    { label: "Project Stage", text: "Field collection through programme handoff" },
    { label: "Obligation Area", text: "Data quality, security safeguards, and rights handling" },
    { label: "Source", text: "Approved act-and-rules-summary.md and data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "Data quality", topic: "Decision-ready record",
      text: "A programme will use household records to decide which beneficiaries receive follow-up support. Before the decision, which DPDP data-quality standard is most relevant?",
      options: ["Ensure the records are complete, accurate, and consistent", "Keep every field optional so data arrives faster", "Share the raw list immediately without review", "Remove all correction controls after submission"],
      correct: 0,
      explanation: "The Act summary says that when data is used to make a decision affecting a beneficiary, the Data Fiduciary must ensure completeness, accuracy, and consistency."
    },
    {
      module: "Correction workflow", topic: "Field correction request",
      text: "A beneficiary reports that their mobile number was entered incorrectly during enrolment. Which operational response best supports the right to correction?",
      options: ["Route the request through a designated correction process and update the record after verification", "Tell the beneficiary that submitted records can never change", "Ask the beneficiary to create a second duplicate record", "Ignore the request unless a donor asks about it"],
      correct: 0,
      explanation: "The reference summary recognises a right to correct inaccurate and complete incomplete data; the audit checklist also expects a designated person to handle rights requests."
    },
    {
      module: "Access control", topic: "Handoff spreadsheet",
      text: "A district team needs a beneficiary spreadsheet for a defined follow-up activity. What is the soundest sharing setup?",
      options: ["Give access only to authorised team members who need it for the defined activity", "Post the spreadsheet in a public group for faster coordination", "Share one common password with all volunteers", "Send the full file to every district office in case it becomes useful"],
      correct: 0,
      explanation: "The approved guidance requires access controls and purpose-limited handling; access should be restricted to authorised people with a work need."
    },
    {
      module: "Quality assurance", topic: "Inconsistent values",
      text: "A data review finds that the same beneficiary has two conflicting dates of birth across linked programme records. What should the team do before relying on the record for a decision?",
      options: ["Resolve and document the discrepancy through the approved data-quality process", "Pick whichever value appears first", "Delete both records without checking", "Keep the conflict because any date is adequate for analysis"],
      correct: 0,
      explanation: "Where records inform decisions or sharing, the Act summary requires completeness, accuracy, and consistency; unresolved conflicting values should be checked before use."
    },
    {
      module: "Retention", topic: "Completed handoff",
      text: "After a defined follow-up campaign ends, a team keeps its exported beneficiary spreadsheet indefinitely just in case it might help later. What should guide the next step?",
      options: ["Apply the documented retention policy and erase data once the purpose is no longer served unless law requires retention", "Keep every export forever because storage is cheap", "Email the file to personal accounts as a backup", "Publish the file so other teams can reuse it"],
      correct: 0,
      explanation: "The Act summary says personal data must be erased when the specified purpose is no longer served or consent is withdrawn, unless retention is required by law."
    }
  ]
});

quizCatalog.push({
  number: 96,
  slug: "advanced-dhis2-access-review",
  shortTitle: "Advanced DHIS2 Access Review",
  pageTitle: "DPDP Quiz 96 - Advanced DHIS2 Access Review",
  eyebrow: "DPDP Quiz 96 | Advanced DHIS2 Access Review",
  heroTitle: "Advanced DHIS2 Access Review: Traceable, Restricted, and Current",
  heroIntro: "Five advanced checks for keeping DHIS2 access, exports, logs, and metadata aligned with the approved audit checklist.",
  cardDescription: "Five advanced DHIS2 scenarios on role-restricted access, dormant accounts, audit trails, controlled exports, and keeping identifiers out of analytical metadata.",
  audience: "DHIS2 administrators, platform owners, data stewards, and audit teams",
  focus: "RBAC, account reviews, audit logs, export controls, and analytical metadata",
  resultSummary: "This set reinforces a defensible DHIS2 posture: access follows roles, evidence is retained, and beneficiary-level data is neither overexposed nor embedded in analytics labels.",
  topics: [
    { label: "Difficulty", text: "Advanced platform-control scenarios" },
    { label: "Platform", text: "DHIS2 access, audit trails, and exports" },
    { label: "Source", text: "Approved data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "RBAC", topic: "Organisation-unit access",
      text: "During a DHIS2 review, a district user can open beneficiary-level records from every state although their work is limited to one district. Which control should be corrected first?",
      options: ["Restrict organisation-unit and data-set access to the user's authorised role", "Keep nationwide access because it avoids future permission requests", "Give the user an export account instead of changing access", "Remove all user roles so access is equal"],
      correct: 0,
      explanation: "The DHIS2 checklist calls for an RBAC review to confirm that organisation-unit and data-set restrictions are correct for each user role."
    },
    {
      module: "Account audit", topic: "Dormant account",
      text: "An account has not logged in for fourteen months but still has active DHIS2 permissions. What outcome meets the checklist target?",
      options: ["Review and deactivate the inactive account rather than leaving dormant access open", "Keep the account permanently because no login means no risk", "Share its password with the replacement staff member", "Wait until an incident occurs before reviewing it"],
      correct: 0,
      explanation: "The checklist targets zero accounts older than 12 months with no login and expects a quarterly process to review and deactivate inactive accounts."
    },
    {
      module: "Audit evidence", topic: "Log retention",
      text: "A platform owner says DHIS2 audit logs are enabled but are automatically deleted after ninety days. What additional evidence should the audit seek?",
      options: ["That audit logs are exported and retained for at least one year", "That logs are deleted more quickly to save storage", "That only screenshots of dashboards are retained", "That staff rely on memory instead of system logs"],
      correct: 0,
      explanation: "The approved checklist asks whether DHIS2 audit logs are enabled and exported for retention of at least one year."
    },
    {
      module: "Export controls", topic: "Analyst request",
      text: "A new analyst requests CSV export rights for all DHIS2 datasets to explore future uses. Which response best fits the checklist?",
      options: ["Grant export access only to authorised roles and ensure bulk exports are controlled", "Give universal export access because analysis may become useful", "Email a complete export to the analyst's personal account", "Turn off logging before granting export rights"],
      correct: 0,
      explanation: "The checklist requires data export to CSV or Excel to be restricted to authorised roles, with export controls and logging used for analytical platforms."
    },
    {
      module: "Metadata", topic: "Analytics labels",
      text: "A dashboard designer proposes putting beneficiary names into DHIS2 category labels so field teams can recognise records faster. What is the checklist-aligned decision?",
      options: ["Do not store names or other personal information in analytics dimension names or categories", "Add more identifiers so categories are easier to search", "Use names only if the dashboard has attractive colours", "Move the same labels into a public report instead"],
      correct: 0,
      explanation: "The DHIS2 checklist explicitly asks whether names or personal information appear in analytics dimension names or categories and says they should not."
    }
  ]
});

quizCatalog.push({
  number: 97,
  slug: "beneficiary-rights-desk",
  shortTitle: "Beneficiary Rights Desk",
  pageTitle: "DPDP Quiz 97 - Beneficiary Rights Desk",
  eyebrow: "DPDP Quiz 97 | Beneficiary Rights Desk",
  heroTitle: "Beneficiary Rights Desk: Access, Correction, Erasure, and Grievances",
  heroIntro: "Five practical choices for teams receiving beneficiary requests about their personal data, from first routing through closure.",
  cardDescription: "Five rights-desk scenarios on access requests, correcting records, erasure decisions, grievance routing, and responsible ownership.",
  audience: "Programme officers, field supervisors, privacy contacts, and data stewards",
  focus: "Access, correction, erasure, grievance redressal, and accountable request handling",
  resultSummary: "This set reinforces a usable rights process: route requests to an accountable contact, verify and act on them, and preserve only what a lawful retention need requires.",
  topics: [
    { label: "Project Stage", text: "Rights-request intake through resolution" },
    { label: "Obligation Area", text: "Access, correction, erasure, and grievance redressal" },
    { label: "Source", text: "Approved act-and-rules-summary.md and data-audit-checklist.md" }
  ],
  questions: [
    {
      module: "Right to access", topic: "Beneficiary enquiry",
      text: "A beneficiary asks a field office what personal data the programme holds about her and which organisations it has shared it with. Which response best follows the DPDP rights guidance?",
      options: ["Route the request through the designated rights process so the beneficiary can receive the data held, its use, and sharing information", "Tell her that field-collected data cannot be discussed", "Provide only her name because sharing information is never relevant", "Ask her to submit the request only after a grievance has failed"],
      correct: 0,
      explanation: "The right of access covers personal data held, processing information, and details of sharing. The audit checklist also expects a process for individuals to request access to their own data."
    },
    {
      module: "Right to correction", topic: "Incomplete record",
      text: "A beneficiary sees that her village is missing from a record used to assign outreach visits. What should the responsible team do?",
      options: ["Provide a controlled route to complete the incomplete record and verify the update", "Leave the record unchanged because it was originally submitted", "Create an unrelated new profile without checking the old one", "Delete all programme data for the district"],
      correct: 0,
      explanation: "Section 12 gives people a right to correct inaccurate data and complete incomplete data. A controlled, verifiable update avoids creating inconsistent duplicate records."
    },
    {
      module: "Erasure", topic: "Withdrawn consent",
      text: "A beneficiary withdraws consent for a voluntary programme follow-up list. No law requires the list to be retained. What is the appropriate next action?",
      options: ["Erase the personal data through the documented process because consent was withdrawn and no legal retention need applies", "Keep the list indefinitely in case the programme restarts", "Move the list to a staff member's personal drive", "Use it for an unrelated survey before erasing it"],
      correct: 0,
      explanation: "The approved summary says personal data must be erased when consent is withdrawn or the specified purpose is no longer served, unless retention is required by law."
    },
    {
      module: "Grievance redressal", topic: "Escalation route",
      text: "A person says their correction request was not resolved and wants to complain to the DPBI immediately. What should the organisation's published mechanism make possible first?",
      options: ["A clear internal grievance route that can respond within 90 days before DPBI escalation", "A rule that grievances can only be made by email in English", "A requirement to wait a year before raising a concern", "Automatic publication of the person's complaint"],
      correct: 0,
      explanation: "Every Data Fiduciary must publish a grievance redressal mechanism and respond within 90 days. Data Principals first exhaust that mechanism before approaching the DPBI."
    },
    {
      module: "Accountability", topic: "Request ownership",
      text: "During an audit, no one can identify who receives beneficiary access and erasure requests for a programme platform. Which gap should be closed?",
      options: ["Assign and publish a designated privacy contact or responsible person for rights requests", "Ask every staff member to handle requests informally", "Disable the platform's contact page", "Send every request directly to an external vendor without oversight"],
      correct: 0,
      explanation: "Rule 9 requires published business contact information for a designated privacy point of contact, and the audit checklist asks whether a designated person handles rights requests."
    }
  ]
});

quizCatalog.push({
  number: 98,
  slug: "data-quality-sharing-gate",
  shortTitle: "Data Quality Sharing Gate",
  pageTitle: "DPDP Quiz 98 - Data Quality Sharing Gate",
  eyebrow: "DPDP Quiz 98 | Data Quality Sharing Gate",
  heroTitle: "Data Quality Sharing Gate: Accurate, Limited, and Accountable",
  heroIntro: "Five decisions on preparing personal data for sharing, access, and decision-making.",
  cardDescription: "Five practical checks on data quality, purpose-specific sharing, least-privilege access, international transfers, and consent evidence.",
  audience: "Programme teams, data stewards, analysts, and platform owners",
  focus: "Accuracy, purpose limitation, access control, transfers, and consent records",
  resultSummary: "This set reinforces a simple sharing default: use accurate data, limit it to the stated purpose, and retain evidence for each decision.",
  topics: [{ label: "Lifecycle stage", text: "Quality review and controlled sharing" }, { label: "Obligation area", text: "Accuracy, minimisation, security, and consent" }, { label: "Source", text: "Approved act-and-rules-summary.md" }],
  questions: [
    { module: "Data quality", topic: "Outreach assignment", text: "Before sharing a beneficiary list with a partner that will assign outreach visits, the team finds several duplicate records and outdated mobile numbers. What should it do first?", options: ["Share the file unchanged because the partner can sort it out later", "Check and improve completeness, accuracy, and consistency before the decision-use sharing", "Remove all contact fields without checking whether the visits can be assigned", "Send a public link so beneficiaries can edit every record"], correct: 1, explanation: "When personal data is used to make a decision affecting a beneficiary or is shared with another Data Fiduciary, Section 8(3) requires completeness, accuracy, and consistency." },
    { module: "Purpose limitation", topic: "New partner request", text: "A donor asks for individual-level beneficiary data for a new research activity that was not part of the original consent purpose. The team intends to rely on consent. What is the best next step?", options: ["Send the data because the donor funds the programme", "Use the original consent silently because the data is already collected", "Seek a fresh, specific choice for the new purpose before using the data that way", "Replace the names with serial numbers and assume consent no longer matters"], correct: 2, explanation: "Valid consent is specific to a defined purpose. Where consent is the basis, a new purpose needs a fresh, specific choice rather than silent reuse." },
    { module: "Access control", topic: "District dashboard", text: "A district coordinator needs records for two blocks but is given a dashboard showing all state beneficiaries. Which control most directly reduces the DPDP risk?", options: ["Give every coordinator the same statewide view for convenience", "Limit access to the records needed for the coordinator's assigned work", "Ask the coordinator to share the dashboard password with field teams", "Export the statewide file to a personal device for faster filtering"], correct: 1, explanation: "Rule 6 requires access controls on computer resources. Restricting access to work need reduces unnecessary exposure of personal data." },
    { module: "Sharing review", topic: "International reporting", text: "A programme wants to provide an overseas partner with an identifiable monitoring file. Which statement best reflects the approved guidance?", options: ["International transfers are always prohibited", "The file may be transferred only after publishing every beneficiary name", "Transfers are currently permitted unless restricted, but purpose limitation and minimisation still apply", "Removing the word 'beneficiary' from the filename makes the file anonymous"], correct: 2, explanation: "The summary describes a negative-list approach to cross-border transfers, while keeping purpose limitation and data minimisation relevant to any identifiable-data sharing." },
    { module: "Consent evidence", topic: "Language and proof", text: "A field team used a Hindi notice during enrolment but retained only an unsigned spreadsheet with no record of the purpose explained. What evidence gap should it close?", options: ["A record showing who agreed, when, and for which stated purpose", "A longer internal budget note", "A list of all staff birthdays", "A blanket statement allowing every future use"], correct: 0, explanation: "The Data Fiduciary bears the burden of proving that notice was given and consent obtained. A clear record should link the person, timing, and specific agreed purpose." }
  ]
});

quizCatalog.push({
  number: 99,
  slug: "consent-withdrawal-pathway",
  shortTitle: "Consent Withdrawal Pathway",
  pageTitle: "DPDP Quiz 99 - Consent Withdrawal Pathway",
  eyebrow: "DPDP Quiz 99 | Consent Withdrawal Pathway",
  heroTitle: "Consent Withdrawal Pathway: Make Choice Easy to Exercise",
  heroIntro: "Five field and programme scenarios about explaining, recording, and actioning consent withdrawal responsibly.",
  cardDescription: "Five practical scenarios on a clear withdrawal route, service fairness, verbal records, purpose boundaries, and lawful retention.",
  audience: "Field implementors, programme officers, and consent-record owners",
  focus: "Withdrawal, accessible notices, voluntary choice, recordkeeping, and erasure decisions",
  resultSummary: "This set reinforces that consent is an ongoing choice: make withdrawal accessible, preserve essential evidence, and stop voluntary processing when it is withdrawn.",
  topics: [{ label: "Project stage", text: "Enrolment through consent withdrawal" }, { label: "Field setting", text: "Low-literacy and beneficiary-facing workflows" }, { label: "Source", text: "Approved consent-templates.md and learning-modules.md" }],
  questions: [
    { module: "Withdrawal", topic: "Easy route", text: "An enrolment notice tells beneficiaries they may withdraw consent only by travelling to a distant state office, while consent was collected during a village visit. What should the team improve?", options: ["Provide a practical withdrawal route that is as easy to use as the consent process", "Remove the withdrawal information from the notice", "Require a court order before accepting withdrawal", "Tell staff to decide informally which withdrawals count"], correct: 0, explanation: "The approved consent guidance says withdrawal should be as easy as giving consent and the notice should explain how to do it." },
    { module: "Voluntary choice", topic: "Service pressure", text: "A field worker says a beneficiary cannot receive a routine voluntary programme service unless she also agrees to optional success-story photography. What is the safer response?", options: ["Separate the optional photography choice from the service so refusal does not pressure the beneficiary", "Treat silence as agreement because the service is valuable", "Use the photograph without consent if the beneficiary attends the event", "Ask a colleague to decide for her"], correct: 0, explanation: "Consent must be freely given and specific. Optional media use should not be made a condition for receiving an unrelated service." },
    { module: "Verbal consent", topic: "Recorded refusal", text: "A beneficiary who cannot read agrees to health follow-up but declines an optional audio recording. How should the field worker document this?", options: ["Record the language, purpose, exact response, field worker, and witness, including the declined optional part", "Record only that the beneficiary was present", "Assume the health agreement covers every optional recording", "Ask a family member to give audio consent without explanation"], correct: 0, explanation: "The verbal-consent template calls for a clear record of the notice, language, response, staff member, witness, and any part the beneficiary declined." },
    { module: "Purpose boundary", topic: "Old contact list", text: "After consent is withdrawn for a voluntary SMS follow-up list, a team wants to retain the number for a new awareness campaign. What is the appropriate decision?", options: ["Do not repurpose the number; a new use needs its own valid basis and the withdrawal must be respected", "Keep using it because the number was collected once", "Share it with another team before deleting it", "Publish it so the beneficiary can see it was retained"], correct: 0, explanation: "Consent is purpose-specific. Withdrawal ends consent for the specified processing, and an unrelated new use cannot be assumed from past collection." },
    { module: "Erasure", topic: "Retention exception", text: "A beneficiary withdraws consent and asks for deletion, but a government programme record must be kept under an applicable legal requirement. What should the team do?", options: ["Explain and document the lawful retention need while stopping processing that no longer has a valid purpose", "Ignore the request because government programmes have no DPDP duties", "Delete every system record without checking the requirement", "Keep all copies forever for convenience"], correct: 0, explanation: "The approved guidance allows retention where law requires it, while erasure and purpose limitation still guide data that does not need to be kept." }
  ]
});

quizCatalog.push({
  number: 100,
  slug: "processor-assurance-gate",
  shortTitle: "Processor Assurance Gate",
  pageTitle: "DPDP Quiz 100 - Processor Assurance Gate",
  eyebrow: "DPDP Quiz 100 | Processor Assurance Gate",
  heroTitle: "Processor Assurance Gate: Safe Vendor Data Handling",
  heroIntro: "Five practical decisions for teams that share beneficiary information with technology and evaluation partners.",
  cardDescription: "Five applied checks on processor contracts, least-privilege access, purpose boundaries, logs, and accountable sharing.",
  audience: "Programme owners, developers, procurement teams, and BI analysts",
  focus: "Data Processor contracts, minimum access, security safeguards, logs, and external sharing",
  resultSummary: "This set reinforces that a processor relationship needs a defined purpose, written safeguards, and active oversight by the Data Fiduciary.",
  topics: [{ label: "Role", text: "Programme owner, developer, procurement, and BI analyst" }, { label: "Obligation area", text: "Processor safeguards and controlled data sharing" }, { label: "Source", text: "Approved act-and-rules-summary.md, learning-modules.md, and Excel Quiz 2 and Quiz 3 seed concepts" }],
  questions: [
    { module: "Processor scope", topic: "Purpose-led contract", text: "A programme engages a vendor to repair its MIS. The vendor asks for a complete historical beneficiary export " + "\"for future analytics\"" + ". What should the programme owner do before any transfer?", options: ["Limit any sharing to the defined repair purpose and put required data-protection safeguards in the written processor arrangement", "Send the full export because the vendor has technical expertise", "Let the vendor decide which fields are useful after receiving the data", "Publish the export so all vendors can offer solutions"], correct: 0, explanation: "A processor handles data on the Data Fiduciary's behalf. The approved guidance requires a written arrangement with security requirements, and sharing should stay tied to a defined purpose and minimum need." },
    { module: "Access control", topic: "Temporary support account", text: "During a support call, a vendor engineer needs to diagnose one district's dashboard issue. Which access setup best follows the security guidance?", options: ["A time-bound account restricted to the relevant district and task", "A shared administrator password for the whole platform", "A permanent account covering every programme database", "A spreadsheet of all beneficiary credentials"], correct: 0, explanation: "Rule 6 guidance calls for access controls. The least-privilege approach gives only the access needed for the support task and avoids unnecessary continuing access." },
    { module: "Security safeguards", topic: "Equivalent protections", text: "A survey platform vendor says its standard contract has no clause about protecting personal data because it already has a privacy webpage. What is the best next step?", options: ["Require contractual provisions that make the processor apply equivalent security safeguards", "Accept the webpage because contracts are optional", "Send data first and discuss safeguards at renewal", "Ask field staff to personally guarantee the vendor's security"], correct: 0, explanation: "The approved act-and-rules summary lists contractual provisions with Data Processors requiring equivalent security as a minimum safeguard. A general webpage does not replace this documented responsibility." },
    { module: "Audit evidence", topic: "Investigation trail", text: "After a suspected unauthorised vendor login, what evidence should the platform team preserve for review?", options: ["Relevant access and activity logs before they are overwritten", "Only a summary written after the investigation ends", "The vendor's marketing brochure", "Unrelated beneficiary survey answers"], correct: 0, explanation: "The security and breach guidance emphasises logs, monitoring, and review to detect unauthorised access. Preserving relevant evidence supports containment and an accountable investigation." },
    { module: "Accountability", topic: "Who remains responsible", text: "A Data Fiduciary uses an external analytics firm to process programme records under instructions. Which statement is most accurate?", options: ["The Data Fiduciary remains accountable for the processor relationship and must require safeguards", "The external firm automatically becomes free to set any new purpose", "The Data Fiduciary has no duties once data leaves its servers", "A processor contract removes the need for breach response"], correct: 0, explanation: "The learning guidance explains that processors act on behalf of the Data Fiduciary, which remains responsible for ensuring the relationship has appropriate protections and purpose controls." }
  ]
});

quizCatalog.push({
  number: 101,
  slug: "jharkhand-notice-comprehension",
  shortTitle: "Jharkhand Notice Comprehension",
  pageTitle: "DPDP Quiz 101 - Jharkhand Notice Comprehension",
  eyebrow: "DPDP Quiz 101 | Jharkhand Notice Comprehension",
  heroTitle: "Jharkhand Notice Comprehension: Explain Before You Collect",
  heroIntro: "Five practical field decisions on giving an understandable notice and recording a meaningful choice before collection.",
  cardDescription: "Five Jharkhand field scenarios on notice timing, local-language explanation, itemised collection, voluntary choice, and consent evidence.",
  audience: "Gandhi Fellows, implementors, programme officers, and enrolment teams",
  focus: "Notice design, comprehension, consent records, voluntary choice, and collection boundaries",
  resultSummary: "This set reinforces a field-first standard: explain the specific collection clearly, confirm understanding, and record the choice before collecting personal data.",
  topics: [{ label: "Field setting", text: "Jharkhand enrolment and outreach workflows" }, { label: "Obligation area", text: "Clear notice and valid consent" }, { label: "Source", text: "Approved act-and-rules-summary.md, consent-templates.md, learning-modules.md, and Excel Quiz 1 seed concepts" }],
  questions: [
    { module: "Notice timing", topic: "Village enrolment", text: "At a Jharkhand enrolment desk, a volunteer starts entering a beneficiary's name and phone number, planning to explain the notice after the form is saved. What should change?", options: ["Give the clear notice and seek the person's choice before entering the personal details", "Finish entering the form because the notice can be read during the next visit", "Collect the details first if the queue is long", "Explain the notice only if the beneficiary asks"], correct: 0, explanation: "The approved notice guidance requires notice before collection when consent is the basis, so the person can make an informed choice before their data is entered." },
    { module: "Understandable language", topic: "Local-language explanation", text: "A beneficiary understands Santhali better than the written Hindi form. Which approach best supports an informed choice?", options: ["Use an understandable explanation in the beneficiary's language and confirm what the collection is for", "Ask the beneficiary to sign the Hindi form without an explanation", "Use more legal terminology so the form looks official", "Treat the presence of a family member as automatic consent"], correct: 0, explanation: "Notices must be in clear, plain language. The field guidance calls for explaining the notice in the person's language before documenting their response." },
    { module: "Itemised collection", topic: "Nutrition follow-up", text: "A team says it needs " + '"all household details"' + " for nutrition follow-up. Which notice is more appropriate?", options: ["We will collect your child's name, age, weight and caregiver mobile number to arrange nutrition follow-up", "We may collect any details that are useful now or later", "Give us all household details so the programme can decide later", "The purpose will be explained after the survey is complete"], correct: 0, explanation: "A compliant notice should itemise the data and state a specific purpose. Broad catch-all wording does not let a person understand the proposed processing." },
    { module: "Voluntary choice", topic: "Optional recording", text: "During a health outreach visit, a worker asks for an optional audio testimonial after completing the care interaction. The beneficiary hesitates. What is the safest response?", options: ["Explain the separate optional purpose and accept a refusal without affecting the care interaction", "Record the testimonial because the beneficiary accepted care", "Say the testimonial is required for future services", "Treat hesitation as a yes if a colleague is present"], correct: 0, explanation: "Consent must be free, specific and based on clear affirmative action. Optional media use should remain separate from the service and refusal must be respected." },
    { module: "Consent evidence", topic: "Supervisor review", text: "A supervisor reviews a field team's consent log and sees only names beside a tick mark. What key evidence should be added?", options: ["The date, stated purpose, method or language of notice, and the person's recorded affirmative response", "The staff member's personal opinion of each beneficiary", "A single blanket approval for all future activities", "A copy of every unrelated programme report"], correct: 0, explanation: "The Data Fiduciary bears the burden of proving notice and consent. A useful record links the person, timing, stated purpose and documented affirmative choice." }
  ]
});

quizCatalog.push({
  number: 102,
  slug: "advanced-rights-request-triage",
  shortTitle: "Advanced Rights Request Triage",
  pageTitle: "DPDP Quiz 102 - Advanced Rights Request Triage",
  eyebrow: "DPDP Quiz 102 | Advanced Rights Request Triage",
  heroTitle: "Advanced Rights Request Triage: Verify, Log, Escalate",
  heroIntro: "Five advanced scenarios on receiving, safeguarding, and routing Data Principal requests without exposing more personal data.",
  cardDescription: "Five advanced rights-desk scenarios on safe identity checks, correction, erasure limits, nomination, and grievance routing.",
  audience: "Programme officers, rights-desk staff, implementors, and data governance teams",
  focus: "Access, correction, erasure, nomination, grievance handling, and confidentiality",
  resultSummary: "This set reinforces a practical sequence for rights requests: protect identity, record the request, escalate it, and respond through the right channel.",
  topics: [{ label: "Difficulty", text: "Advanced rights-request judgment" }, { label: "Project stage", text: "Request intake, verification, escalation, and response" }, { label: "Source", text: "Approved act-and-rules-summary.md, role-guidance.md, learning-modules.md, and Excel Quiz 3 seed concepts" }],
  questions: [
    { module: "Access request", topic: "Safe caller handling", text: "A caller says she wants to know whether a TB record exists in her name, but staff cannot safely verify her identity on the call. What should the rights-desk worker do first?", options: ["Avoid confirming any record, log the request, and use the approved verification and escalation path", "Read out possible records until the caller recognises one", "Tell the caller that rights requests are accepted only in person", "Send all matching records to the caller's WhatsApp number"], correct: 0, explanation: "The learning guidance stresses that staff should not disclose a sensitive record before safe handling. Record the request and escalate through the approved process so identity and authority can be checked." },
    { module: "Correction", topic: "Wrong beneficiary detail", text: "A beneficiary reports that her mobile number is wrong in a programme MIS and asks for it to be corrected. Which response best fits the role guidance?", options: ["Log the correction request and route it to the responsible programme or system team for action", "Ask her to create a new identity instead", "Ignore the request unless a donor asks about the number", "Delete every programme record immediately without checking"], correct: 0, explanation: "Correction and completion are Data Principal rights. Frontline staff should record the request and escalate it rather than guessing, ignoring it, or making uncontrolled changes." },
    { module: "Erasure", topic: "Retention obligation", text: "A person asks a field team to erase a record that may be required in a government health system. What is the most appropriate immediate response?", options: ["Record and escalate the erasure request to determine whether a legal retention obligation applies", "Promise immediate deletion before checking the record's legal context", "Refuse all erasure requests because government systems exist", "Ask the person to withdraw the request if it might take time"], correct: 0, explanation: "Erasure requests must be handled, but the approved guidance notes that some records may need to be retained where law requires it. The team should log and escalate for a reasoned decision." },
    { module: "Nomination", topic: "Incapacity support", text: "A beneficiary has formally nominated her adult daughter to exercise DPDP rights if the beneficiary becomes incapacitated. How should the programme treat a later request from the daughter after verifying the circumstances?", options: ["Treat nomination as a recognised route for exercising the beneficiary's rights and process it through the rights workflow", "Reject it because only the original beneficiary can ever make a request", "Share the entire database with the daughter without safeguards", "Require a new blanket consent from every family member"], correct: 0, explanation: "The Act summary explains the right to nominate someone to exercise rights in case of death or incapacity. The request still needs appropriate verification and controlled handling." },
    { module: "Grievance", topic: "Unresolved complaint", text: "After a rights request has been handled, a beneficiary says the response is unsatisfactory and wants to complain further. What guidance should staff provide?", options: ["Explain the organisation's grievance route and that the Data Protection Board route follows exhaustion of that process", "Tell the beneficiary that complaints are prohibited after a response", "Ask the beneficiary to post their records publicly to prove the issue", "Close the request without recording the dissatisfaction"], correct: 0, explanation: "The approved learning module says a person can seek grievance redressal and may approach the Data Protection Board after exhausting the organisation's grievance process. Staff should record and route the concern respectfully." }
  ]
});

quizCatalog.push({
  number: 103,
  slug: "developer-privacy-release-check",
  shortTitle: "Developer Privacy Release Check",
  pageTitle: "DPDP Quiz 103 - Developer Privacy Release Check",
  eyebrow: "DPDP Quiz 103 | Developer Privacy Release Check",
  heroTitle: "Developer Privacy Release Check: Build Safeguards In",
  heroIntro: "Five release-stage choices for developers responsible for platforms that handle beneficiary personal data.",
  cardDescription: "Five developer scenarios on minimum collection, protected offline forms, audit evidence, recovery checks, and child-data release gates.",
  audience: "Developers, product owners, platform administrators, and technical reviewers",
  focus: "Privacy by design, encryption, audit logs, recovery, and children's-data safeguards",
  resultSummary: "This set reinforces that privacy controls are release requirements: reduce collection, protect data, retain evidence, test recovery, and escalate high-risk changes.",
  topics: [{ label: "Role", text: "Developer and technical release reviewer" }, { label: "Project stage", text: "Feature design, release, and operational assurance" }, { label: "Source", text: "Approved role-guidance.md, learning-modules.md, and Excel Quiz 2 security seed concepts" }],
  questions: [
    { module: "Data minimisation", topic: "New registration field", text: "A developer is asked to add a mandatory family-income field to an appointment-booking feature, but the appointment workflow does not use income. What should the developer do before release?", options: ["Challenge or remove the field unless a defined programme purpose requires it", "Make the field mandatory because it could be useful later", "Collect the field and decide its purpose after launch", "Hide the field label so people provide it quickly"], correct: 0, explanation: "The developer checklist requires identifying the minimum personal data needed for a feature. A field without a defined operational purpose should not be collected merely for possible future use." },
    { module: "ODK Collect", topic: "Offline device protection", text: "A field app will keep unsent beneficiary forms on a phone during areas with no network. Which release control most directly addresses that offline-data risk?", options: ["Enable device-level encryption and ensure remote wipe capability is in place", "Store the forms in an unprotected downloads folder", "Ask staff to share one device PIN", "Delay every form until a network is available regardless of programme need"], correct: 0, explanation: "The ODK Collect guidance calls for device-level encryption for offline forms and a remote-wipe capability for field devices, reducing the impact if a device is lost or stolen." },
    { module: "Audit logging", topic: "Export investigation", text: "A dashboard release includes an export function for authorised users. Which logging design best supports DPDP-oriented accountability?", options: ["Record who downloaded which export and when, with retention configured for at least one year", "Keep no export logs to save storage", "Log only successful logins and not export activity", "Allow every user to delete their own activity trail"], correct: 0, explanation: "The developer and dashboard guidance calls for export logs that show who downloaded what and when, while Rule 6 guidance requires audit logs to be retained for a minimum of one year." },
    { module: "Recovery readiness", topic: "Encrypted backup restore", text: "Before deploying a database upgrade that handles beneficiary records, what is the most reliable way to check that backup protection is operational?", options: ["Verify encrypted backups and test that an authorised restoration can succeed", "Assume backups work because a scheduled job exists", "Copy the database to a personal laptop as a fallback", "Disable backups during the upgrade to avoid alerts"], correct: 0, explanation: "The approved developer checklist requires a backup and recovery mechanism. The security module adds that restoration should be tested; an untested backup is not reliable evidence of recoverability." },
    { module: "Children's data", topic: "Feature escalation", text: "A product team proposes a feature that profiles children's activity patterns to personalise programme messages. What should the developer do first?", options: ["Escalate the children's-data feature for review rather than implementing profiling by default", "Deploy it because personalisation always improves services", "Replace names with nicknames and proceed without review", "Collect more data so the profiles are more accurate"], correct: 0, explanation: "The developer quick card identifies children's-data features as an escalation trigger. The learning module also flags profiling and processing likely to harm a child's well-being as prohibited concerns, so the feature cannot be treated as a routine release." }
  ]
});

quizCatalog.push({
  number: 104,
  slug: "bihar-consent-choice-points",
  shortTitle: "Bihar Consent Choice Points",
  pageTitle: "DPDP Quiz 104 - Bihar Consent Choice Points",
  eyebrow: "DPDP Quiz 104 | Bihar Consent Choice Points",
  heroTitle: "Bihar Consent Choice Points: Explain, Choose, Record",
  heroIntro: "Five Bihar field scenarios on giving people a meaningful, documented choice before using their personal data.",
  cardDescription: "Five Bihar enrolment scenarios on clear notices, active consent, optional fields, sharing explanations, and withdrawal handling.",
  audience: "Gandhi Fellows, enrolment teams, programme officers, and supervisors",
  focus: "Notice timing, affirmative choice, purpose limitation, sharing transparency, and withdrawal",
  resultSummary: "This set turns consent basics into practical field choices: explain the proposed use first, record a real choice, and respect boundaries.",
  topics: [{ label: "Location", text: "Bihar enrolment and follow-up settings" }, { label: "Obligation area", text: "Notice and consent practice" }, { label: "Source", text: "Approved act-and-rules-summary.md, learning-modules.md, consent-templates.md, and Excel Quiz 1 and 3 seed concepts" }],
  questions: [
    { module: "Notice", topic: "Registration queue", text: "At a Bihar health-camp registration desk, a worker says the privacy notice can be explained after the beneficiary gives a phone number because the queue is long. What is the appropriate response?", options: ["Give or explain the clear notice before collecting the phone number", "Collect the number first because speed replaces notice", "Explain the notice only if a beneficiary objects", "Use the same notice at the end of the month for everyone"], correct: 0, explanation: "When consent is the basis, notice must come before collection. Queue pressure does not remove the need for an informed choice." },
    { module: "Affirmative consent", topic: "Pre-selected form", text: "A digital enrolment form displays an already-selected agreement toggle for follow-up calls. Which change best supports valid consent?", options: ["Leave the toggle unselected and let the person actively choose after an explanation", "Keep it selected because the person can untick it later", "Hide the toggle in a longer form", "Treat completing the rest of the form as consent to follow-up calls"], correct: 0, explanation: "Consent needs a clear affirmative action. A pre-selected option does not reliably show that the person chose the additional purpose." },
    { module: "Purpose limitation", topic: "Optional livelihood question", text: "During a maternal-health follow-up, a worker asks to record household debt for a future livelihoods study that has not been explained. What should happen?", options: ["Do not collect it unless its separate, specific purpose is explained and the person agrees", "Record it because it may help another programme later", "Make it compulsory for every health follow-up", "Ask a neighbour to provide the answer"], correct: 0, explanation: "Consent must be specific and informed. A possible future use is not a defined purpose for collecting an additional personal detail now." },
    { module: "Sharing", topic: "Referral partner", text: "A beneficiary agrees to a disability-support referral. Before the worker shares contact details with the named partner, what should the field explanation include?", options: ["That the details will be shared with that partner for the stated referral purpose", "Only that the referral is helpful", "Nothing, because partner sharing never needs explanation", "A promise that the data will be used for every future service"], correct: 0, explanation: "The field consent process should explain the purpose and intended sharing so the person understands what will happen to their information." },
    { module: "Withdrawal", topic: "SMS reminder opt-out", text: "A beneficiary who earlier accepted appointment reminders now asks a Bihar programme team to stop the messages. What is the best next step?", options: ["Record the withdrawal and stop the reminder use through the defined process", "Keep messaging until the beneficiary submits a new paper form", "Ignore the request because the original consent was signed", "Delete all health records without checking any retention requirement"], correct: 0, explanation: "Withdrawal should be as easy as giving consent. The request should be documented and acted on for the consent-based reminder purpose." }
  ]
});

quizCatalog.push({
  number: 105,
  slug: "advanced-child-data-safeguards",
  shortTitle: "Advanced Child Data Safeguards",
  pageTitle: "DPDP Quiz 105 - Advanced Child Data Safeguards",
  eyebrow: "DPDP Quiz 105 | Advanced Child Data Safeguards",
  heroTitle: "Advanced Child Data Safeguards: Verify, Limit, Escalate",
  heroIntro: "Five advanced decisions for teams handling children's information in health, outreach, and digital programme settings.",
  cardDescription: "Five advanced child-data scenarios on verifiable parental consent, safe purpose boundaries, photo use, profiling risks, and escalation.",
  audience: "Karuna Fellows, programme officers, developers, and child-focused programme teams",
  focus: "Children's data, verifiable parental consent, purpose limitation, safety, and escalation",
  resultSummary: "This set reinforces a cautious rule for child data: verify authority, explain the purpose, collect only what is needed, and escalate uncertain or high-risk uses.",
  topics: [{ label: "Difficulty", text: "Advanced child-data judgment" }, { label: "Project stage", text: "Collection, media use, digital design, and escalation" }, { label: "Source", text: "Approved act-and-rules-summary.md, learning-modules.md, role-guidance.md, and Excel Quiz 1-3 seed themes" }],
  questions: [
    { module: "Parental consent", topic: "Camp enrolment", text: "At a child nutrition camp, an uncle says he can approve collection of a child's growth details, but the team cannot establish whether he is the child's parent or lawful guardian. What should the team do before using consent as the basis?", options: ["Use a verifiable parental or guardian consent process before proceeding with the consent-based collection", "Accept any adult relative's statement without checking", "Collect first because nutrition data is always exempt", "Ask another child to confirm the uncle's identity"], correct: 0, explanation: "The approved guidance requires verifiable parental or guardian consent for a child's personal data where consent is relied on. The team should use the established verification route rather than assume an adult relative has authority." },
    { module: "Purpose boundary", topic: "Care record and publicity", text: "A team collected a child's health measurements for care follow-up. It now wants to use the child's identifiable photograph in a public success story. Which response best fits the guidance?", options: ["Treat public photo use as a separate purpose and obtain the appropriate parental or guardian consent", "Use the photo automatically because the health record was collected", "Post the photo if the child's name is omitted", "Ask a staff member to approve the publicity use"], correct: 0, explanation: "A care-related collection purpose does not automatically cover public reporting or publicity. The learning guidance treats identifiable child photography as personal data requiring parental consent for the stated use." },
    { module: "Digital design", topic: "Behavioural profiling", text: "A developer proposes scoring children's app activity to target personalised programme prompts. What is the safest DPDP-oriented first action?", options: ["Escalate the proposal for review because profiling that may harm a child's well-being is a high-risk concern", "Release it quietly because scores are internal", "Collect more behavioural data to improve the score", "Replace names with nicknames and assume the risk is gone"], correct: 0, explanation: "The child-data guidance flags tracking, behavioural monitoring, and profiling as areas requiring heightened care; processing likely to harm a child's well-being is prohibited. This is not a routine feature decision." },
    { module: "Data minimisation", topic: "Optional family detail", text: "A school-outreach form for a child health referral includes a mandatory field for the parent's income, although the referral workflow does not use it. What should the programme do?", options: ["Remove or make the field optional unless a defined programme purpose requires it", "Keep it mandatory in case it helps a later programme", "Ask the child to estimate the income", "Collect the value and explain the purpose after referral"], correct: 0, explanation: "The approved materials require collection to stay tied to a defined purpose and minimum need. A child-focused referral does not justify unrelated mandatory family details merely because they may be useful later." },
    { module: "Incident response", topic: "Shared photo folder", text: "A Karuna Fellow finds that a shared field-drive folder containing identifiable child photographs is open to staff who do not need access. What should happen first?", options: ["Restrict access and immediately escalate the potential exposure through the breach or security process", "Leave access unchanged until the monthly review", "Copy the folder to more personal devices for safekeeping", "Post a reminder in a public group without changing permissions"], correct: 0, explanation: "Unauthorised availability of identifiable child photographs is an exposure risk. The guidance calls for access controls and immediate escalation of potential breaches so containment and assessment can begin." }
  ]
});

quizCatalog.push({
  number: 106,
  slug: "odk-release-governance",
  shortTitle: "ODK Release Governance",
  pageTitle: "DPDP Quiz 106 - ODK Release Governance",
  eyebrow: "DPDP Quiz 106 | ODK Release Governance",
  heroTitle: "ODK Release Governance: Approve, Restrict, Retire",
  heroIntro: "Five release-stage decisions for keeping ODK forms, access, and field-device handling aligned with the approved DPDP audit checklist.",
  cardDescription: "Five ODK release-stage scenarios on approving minimum fields, authorised form control, HTTPS, version retirement, and field-device readiness.",
  audience: "Form designers, ODK administrators, field supervisors, and programme data stewards",
  focus: "Minimum fields, authorised access, secure transmission, version control, and device readiness",
  resultSummary: "This set reinforces that an ODK release is a control point: confirm the need for every field, restrict administration, protect transmission, and retire risky legacy versions.",
  topics: [{ label: "Project stage", text: "ODK form design, approval, release, and retirement" }, { label: "Platform setting", text: "ODK Collect and ODK Central field operations" }, { label: "Source", text: "Approved data-audit-checklist.md and Excel Quiz 2 seed themes" }],
  questions: [
    { module: "Release approval", topic: "Unneeded identifier", text: "Before releasing an ODK form for a village survey, a reviewer sees a new alternate-contact field but cannot find a documented purpose for it. What should the reviewer require?", options: ["Remove the field or document why it is necessary before release", "Release it because extra contacts may help in a future campaign", "Collect it only from people who appear comfortable", "Move it to the form footer so it is less noticeable"], correct: 0, explanation: "The ODK checklist asks whether forms collect only the minimum required fields. A field should have a defined need before the form is released." },
    { module: "Access control", topic: "Temporary form editor", text: "A district team asks for one shared ODK Central administrator login so several temporary volunteers can quickly change live forms. Which decision best follows the checklist?", options: ["Limit form-management access to authorised staff instead of using shared administrator credentials", "Share the login but change its password after the campaign", "Give every volunteer administrator access for the sake of speed", "Publish the login in the team group so help is available"], correct: 0, explanation: "The ODK-specific checklist calls for submission access and form management to be restricted to authorised staff. Shared administrator credentials undermine that control." },
    { module: "Secure transmission", topic: "Central server link", text: "During pre-release testing, a form can be submitted to an ODK Central address over an ordinary HTTP connection. What should the release owner do?", options: ["Require HTTPS before using the connection for personal-data submissions", "Proceed because field data is encrypted only after it reaches the server", "Use HTTP only on weekdays", "Ask workers to avoid entering sensitive values"], correct: 0, explanation: "The approved ODK checklist explicitly checks that ODK Central is accessed over HTTPS, protecting data in transit." },
    { module: "Version control", topic: "Legacy form availability", text: "A corrected ODK form is ready, but the older version with an unnecessary sensitive question remains selectable on field devices. What is the best release action?", options: ["Retire the old sensitive form version and ensure teams use the approved replacement", "Leave both versions available so workers can choose", "Rename the old form without changing its availability", "Keep the old form for a future pilot without any review"], correct: 0, explanation: "The checklist asks whether old form versions with sensitive fields are retired. Releasing a safer version should not leave the risky legacy form available by default." },
    { module: "Field readiness", topic: "Device baseline", text: "A supervisor is issuing tablets for a new ODK rollout and confirms that the forms work. Which additional readiness check is directly supported by the audit checklist?", options: ["Confirm full device encryption is enabled on the tablets", "Confirm each tablet has the same wallpaper", "Confirm the devices can install any consumer app", "Confirm every worker can use one shared unlock code"], correct: 0, explanation: "For field phones and tablets running ODK, the checklist specifically asks whether full device encryption is enabled." }
  ]
});

quizCatalog.push({
  number: 107,
  slug: "notice-field-readiness",
  shortTitle: "Notice Field Readiness",
  pageTitle: "DPDP Quiz 107 - Notice Field Readiness",
  eyebrow: "DPDP Quiz 107 | Notice Field Readiness",
  heroTitle: "Notice Field Readiness: Explain, Check, Record",
  heroIntro: "Five field-readiness decisions for giving a clear DPDP notice before collection and keeping evidence that people were properly informed.",
  cardDescription: "Five field-ready notice scenarios on timing, specific purposes, understandable language, evidence of explanation, and routes for exercising rights.",
  audience: "Field implementors, programme officers, supervisors, and consent-record custodians",
  focus: "Pre-collection notice, plain language, proof of notice, and rights contact routes",
  resultSummary: "This set reinforces that field collection begins with an understandable notice, a defensible record, and a usable path for people to exercise their rights.",
  topics: [{ label: "Project stage", text: "Pre-collection briefing and field enrolment" }, { label: "Field setting", text: "Beneficiary-facing notice and consent records" }, { label: "Source", text: "Approved act-and-rules-summary.md, consent-templates.md, and Excel Quiz 1 seed themes" }],
  questions: [
    { module: "Notice timing", topic: "Before collection", text: "At a Bihar enrolment desk, a volunteer plans to explain the privacy notice only after entering a beneficiary's name and phone number. What should the supervisor require?", options: ["Give the notice before collecting the personal information", "Wait until the beneficiary asks about privacy", "Give the notice only if health information is also collected", "Explain it after the form is submitted"], correct: 0, explanation: "The DPDP notice guidance and Excel readiness assessment both place the notice before collection, so the person can understand the processing before providing data." },
    { module: "Notice content", topic: "Specific purpose", text: "A field notice says, 'We collect your details for programme purposes.' Which improvement is most important?", options: ["Add a specific, plain-language reason for each stated collection activity", "Replace it with a longer legal disclaimer", "Remove the purpose so the notice is shorter", "Use the phrase only in English, regardless of audience"], correct: 0, explanation: "A notice must state the specific purpose in understandable language. The Excel seed assessment similarly contrasts a concrete use, such as session reminders, with the vague phrase 'programme purposes'." },
    { module: "Field comprehension", topic: "Language choice", text: "A Jharkhand team has an English notice but is meeting beneficiaries who primarily understand Hindi. What is the most appropriate field-ready approach?", options: ["Use or explain the notice in a language the person understands, while keeping English available if requested", "Use English because it is the team’s standard document", "Ask a family member to sign without any explanation", "Skip the notice when the queue is long"], correct: 0, explanation: "Rule 3 guidance calls for clear, plain-language notices available in English or a scheduled Indian language. The readiness seed emphasises that the person should be able to understand the notice." },
    { module: "Proof of notice", topic: "Record keeping", text: "After a verbal explanation at a low-literacy outreach session, what record best supports the organisation's ability to show that notice was given?", options: ["A dated record of the explanation, language used, beneficiary response, field staff, and witness where applicable", "A staff member’s assurance that they usually explain it", "No record, because a spoken notice cannot be documented", "Only the programme’s monthly attendance total"], correct: 0, explanation: "The verbal-consent template calls for these field details, including a witness, and the Data Fiduciary carries the burden of proving notice and consent where consent is relied upon." },
    { module: "Rights route", topic: "Accessible contact", text: "A beneficiary asks who can help correct an incorrect mobile number after enrolment. Which notice feature should make the answer available?", options: ["A designated contact or mechanism for access, correction, erasure, withdrawal, and complaints", "A general promise that the database is secure", "The name of every volunteer on duty", "A statement that changes are never allowed"], correct: 0, explanation: "Rule 3 notice requirements include a way to withdraw consent, exercise rights, and complain. The enrolment template also directs people to the designated contact for correction and other rights." }
  ]
});

quizCatalog.push({
  number: 108,
  slug: "retention-control-checkpoint",
  shortTitle: "Retention Control Checkpoint",
  pageTitle: "DPDP Quiz 108 - Retention Control Checkpoint",
  eyebrow: "DPDP Quiz 108 | Retention Control Checkpoint",
  heroTitle: "Retention Control Checkpoint: Retain, Notify, Erase",
  heroIntro: "Five lifecycle decisions for turning retention and erasure requirements into dependable platform and field controls.",
  cardDescription: "Five retention-control scenarios on documented schedules, legal holds, 48-hour notices, individual erasure requests, and audit-log preservation.",
  audience: "Programme data stewards, platform owners, records teams, and implementation leads",
  focus: "Retention schedules, purpose completion, erasure controls, notices, and audit evidence",
  resultSummary: "This set reinforces that lifecycle controls need a documented retention decision, workable erasure mechanisms, advance notice, and evidence that essential logs are retained.",
  topics: [{ label: "Project stage", text: "Retention review, automated erasure, and records closure" }, { label: "Obligation area", text: "Section 8(7) and Rule 8 lifecycle controls" }, { label: "Source", text: "Approved act-and-rules-summary.md and data-audit-checklist.md" }],
  questions: [
    { module: "Retention policy", topic: "Undocumented platform schedule", text: "A programme dashboard holds beneficiary contact details, but its owner cannot show a retention policy or review date. What is the most appropriate next step?", options: ["Document the retention purpose, period, review trigger, and erasure approach for the platform", "Keep all records indefinitely because storage is inexpensive", "Delete the entire dashboard immediately without checking operational or legal needs", "Ask every user to choose a different retention period"], correct: 0, explanation: "The audit checklist asks whether the platform has a documented retention policy. A defensible lifecycle decision should state why data is retained, when it is reviewed, and how it will be erased when no longer needed." },
    { module: "Purpose completion", topic: "Closed follow-up programme", text: "A maternal-health follow-up programme has ended and the contact list is no longer needed for its stated purpose. No law requires the list to be kept. Which action best fits the approved guidance?", options: ["Initiate the approved erasure process because the stated purpose is no longer being served", "Keep the list for possible future campaigns", "Transfer it to a personal spreadsheet for convenience", "Publish it as an archived programme record"], correct: 0, explanation: "The summary states that personal data should be erased when consent is withdrawn or the specified purpose is no longer served, unless retention is required by law." },
    { module: "Automated erasure", topic: "Advance notice", text: "A system is scheduled to automatically erase inactive beneficiary records on Friday. What communication control should be built into the process?", options: ["Notify the Data Principal at least 48 hours before erasure", "Send notice only after the records are deleted", "Avoid notification so no one asks questions", "Notify only internal administrators after the run"], correct: 0, explanation: "The approved Rule 8 guidance calls for notifying the Data Principal at least 48 hours before erasure. The checklist tests whether this process exists." },
    { module: "Rights handling", topic: "Targeted deletion request", text: "A beneficiary asks to erase their record from a case-management system. The system can delete only an entire monthly export, not one person’s record. What gap should the owner address?", options: ["Build or adopt a controlled method to delete individual records on request, subject to lawful retention requirements", "Refuse all individual requests because batch exports exist", "Ask the beneficiary to wait until the next annual cleanup", "Delete unrelated people’s records with the same first name"], correct: 0, explanation: "The audit checklist specifically asks whether individual records can be deleted on request. The right to correction and erasure remains subject to any lawful requirement to retain data." },
    { module: "Audit evidence", topic: "Security log cleanup", text: "During a storage cleanup, an administrator proposes deleting DHIS2 audit logs from six months ago along with expired beneficiary records. What should the review distinguish?", options: ["Preserve processing logs for at least one year while applying the relevant lifecycle rule to personal records", "Delete all logs whenever any beneficiary record reaches retention review", "Keep only screenshots of the most recent login", "Replace logs with an informal team memory of events"], correct: 0, explanation: "The approved summary sets a minimum one-year retention period for logs from the date of processing. Lifecycle cleanup should distinguish necessary audit evidence from personal records that are ready for erasure." }
  ]
});

quizCatalog.push({
  number: 109,
  slug: "karuna-fellow-care-reporting-boundary",
  shortTitle: "Karuna Fellow Care and Reporting Boundary",
  pageTitle: "DPDP Quiz 109 - Karuna Fellow Care and Reporting Boundary",
  eyebrow: "DPDP Quiz 109 | Karuna Fellow Care and Reporting Boundary",
  heroTitle: "Karuna Fellow Decisions: Care, Records, and Reporting",
  heroIntro: "Five field decisions on applying higher care to health information while separating direct care from reporting and media uses.",
  cardDescription: "Five Karuna Fellow scenarios on child-care records, consent for reporting, verbal-consent evidence, confidential conversations, and safe escalation.",
  audience: "Karuna Fellows, field supervisors, programme officers, and health programme teams",
  focus: "Health-data care, children’s data, consent records, confidentiality, and escalation",
  resultSummary: "This set reinforces the difference between care delivery and secondary uses, with practical safeguards for health and children’s information.",
  topics: [{ label: "People role", text: "Karuna Fellow field decisions" }, { label: "Field setting", text: "Nutrition, maternal-health, and household outreach" }, { label: "Source", text: "Approved learning-modules.md and consent-templates.md" }],
  questions: [
    { module: "Children’s health care", topic: "Care record versus donor story", text: "At a nutrition session, a Karuna Fellow records a child’s weight to guide care. Later, a communications colleague asks for the child’s photo and progress details for a donor story. What is the best next step?", options: ["Use the care record and photo together because the child attended the session", "Obtain parent or guardian consent for the donor-story use before sharing identifiable material", "Share only the child’s first name, which removes the need for consent", "Ask the child alone to approve the story"], correct: 1, explanation: "The learning module distinguishes direct health care from photography and reporting. Identifiable material for a donor story is a separate purpose and needs appropriate parent or guardian consent for a child." },
    { module: "Health confidentiality", topic: "Family enquiry", text: "A beneficiary’s relative asks a Karuna Fellow whether the beneficiary is receiving treatment for a health condition. The beneficiary has not authorised disclosure. What should the Fellow do?", options: ["Confirm the condition because family members are entitled to know", "Avoid disclosing the health information and use the approved escalation route if help is needed", "Give the relative a screenshot of the programme record", "Discuss the information in the village group so others can assist"], correct: 1, explanation: "The role guidance says never to share a beneficiary’s health status with family or third parties without explicit consent. The safe response protects confidentiality and escalates appropriately." },
    { module: "Verbal consent", topic: "Low-literacy home visit", text: "During a home visit, a beneficiary cannot read the enrolment form but agrees after the notice is explained in her language. Which record is most complete?", options: ["Only the field worker’s name and the word ‘agreed’", "The date, location, data fields, purpose, language, beneficiary’s response, field staff, and witness", "A later message saying the household seemed comfortable", "No record because the agreement was spoken"], correct: 1, explanation: "The verbal-consent template requires a detailed record, including the explanation language, response, field staff, and witness. This supports a clear and verifiable field process." },
    { module: "Purpose limitation", topic: "Training presentation", text: "A Karuna Fellow has case notes collected for maternal-health follow-up. A training team wants to display the notes in a workshop. Which approach best respects the guidance?", options: ["Share the full notes because internal training is never a new use", "Use a genuinely de-identified example or obtain consent for the specific training use", "Replace the beneficiary’s name but retain every other identifying detail", "Post the notes in the workshop chat for convenience"], correct: 1, explanation: "Data collected for care should not be reused casually for another purpose. A genuinely de-identified example or a specific consent route reduces the risk of exposing the beneficiary." },
    { module: "Rights request", topic: "Correction at outreach", text: "A beneficiary says her recorded phone number is wrong and asks the Karuna Fellow to correct it. What should happen first?", options: ["Tell her corrections are allowed only at year-end", "Record the correction request and escalate it through the programme process", "Delete the entire programme database on the spot", "Ask a neighbour to decide whether the number is correct"], correct: 1, explanation: "The learning module directs frontline staff to record a rights request and escalate it to the Program Officer or supervisor. The organisation must then handle the request through its defined process." }
  ]
});

quizCatalog.push({
  number: 110,
  slug: "intermediate-rights-request-handoff",
  shortTitle: "Intermediate Rights Request Handoff",
  pageTitle: "DPDP Quiz 110 - Intermediate Rights Request Handoff",
  eyebrow: "DPDP Quiz 110 | Intermediate Rights Request Handoff",
  heroTitle: "Rights Requests: From First Conversation to Accountable Follow-Through",
  heroIntro: "Five practical decisions on receiving, recording, routing, and resolving beneficiary requests without improvised disclosures.",
  cardDescription: "Five intermediate scenarios on access, correction, withdrawal, grievance escalation, and nominated representatives.",
  audience: "Programme officers, field supervisors, implementors, and data-handling teams",
  focus: "Data Principal rights, request records, escalation routes, and safe communications",
  resultSummary: "This set reinforces that a respectful first response is only the start: each request needs a clear record and accountable follow-through.",
  topics: [{ label: "Lifecycle stage", text: "Rights requests and grievance handling" }, { label: "Difficulty", text: "Intermediate field-to-programme handoff" }, { label: "Source", text: "Approved learning-modules.md" }],
  questions: [
    { module: "Right to know", topic: "Village follow-up request", text: "At a village follow-up visit, a beneficiary asks, ‘What information do you hold about me, why are you using it, and who has received it?’ What should the field worker do?", options: ["Explain that only headquarters can ever hear the question", "Record the access request and route it through the defined programme process", "Read another beneficiary’s file as an example", "Ask the beneficiary to post the question publicly"], correct: 1, explanation: "The learning module describes a right to know what personal data is held, why it is used, and who it has been shared with. Frontline staff should record the request and route it through the organisation’s defined process rather than improvise." },
    { module: "Correction", topic: "Duplicate household record", text: "A beneficiary says two household records have been created in her name and asks that the inaccurate duplicate be corrected. Which response best supports the rights process?", options: ["Log the correction request with the identifying details needed to investigate and send it to the responsible team", "Tell her duplicate records cannot be reviewed", "Delete every household record from the district immediately", "Ask another household to decide which record is right"], correct: 0, explanation: "A correction request needs a usable record and responsible follow-through. The module directs staff to document the request and escalate it through the programme route, not to make unsafe or blanket changes." },
    { module: "Withdrawal", topic: "SMS reminder choice", text: "A beneficiary who previously agreed to health-session SMS reminders now asks to stop receiving them. What is the most appropriate first action?", options: ["Record the withdrawal and route it promptly so future reminder use can stop", "Keep sending reminders until the programme closes", "Require the beneficiary to explain why she changed her mind", "Treat the original agreement as permanent"], correct: 0, explanation: "The approved learning material says people can withdraw consent and that the process must be acted on through the defined route. Staff should record the request rather than make withdrawal difficult or ignore it." },
    { module: "Grievance route", topic: "Unresolved deletion request", text: "A beneficiary says her earlier erasure request was not resolved and asks how to complain outside the organisation. What guidance should the programme give?", options: ["Use the organisation’s grievance route first; if still dissatisfied, she can complain to the Data Protection Board of India", "Go directly to a public social-media campaign", "Wait until the annual audit before raising any concern", "Ask a vendor to decide the complaint"], correct: 0, explanation: "The learning module explains that a person must first use the organisation’s grievance process before approaching the Data Protection Board of India if they remain dissatisfied." },
    { module: "Right to nominate", topic: "Representative after incapacity", text: "A beneficiary wants her adult daughter to exercise her data rights if she becomes unable to do so herself. Which right is relevant?", options: ["Right to nominate", "Right to publish the beneficiary’s records", "Right to bypass all verification", "Right to give any staff member permanent access"], correct: 0, explanation: "The learning module identifies a right to nominate another person to exercise the Data Principal’s rights in the event of death or incapacity." }
  ]
});

quizCatalog.push({
  number: 111,
  slug: "phase-two-consent-manager-readiness",
  shortTitle: "Phase II Consent Manager Readiness",
  pageTitle: "DPDP Quiz 111 - Phase II Consent Manager Readiness",
  eyebrow: "DPDP Quiz 111 | Phase II Consent Manager Readiness",
  heroTitle: "Consent Manager Readiness: Timeline, Roles, and Practical Choices",
  heroIntro: "Five scenario-based decisions on the Consent Manager framework, ABDM integration planning, and the transition from Phase II preparation to full compliance.",
  cardDescription: "Five practical questions on Consent Manager purpose, the Phase II milestone, ABDM readiness, and a disciplined compliance timeline.",
  audience: "ABDM integration teams, programme leads, IT governance, and privacy coordinators",
  focus: "Consent Manager framework, registration, readiness planning, and DPDP rollout milestones",
  resultSummary: "This set clarifies what the Consent Manager framework changes, who should prepare, and why Phase II readiness does not replace broader DPDP work.",
  topics: [{ label: "Obligation area", text: "Consent Manager framework and DPBI registration" }, { label: "Project stage", text: "Phase II readiness and Phase III preparation" }, { label: "Source", text: "Approved compliance-timeline.md and act-and-rules-summary.md" }],
  questions: [
    { module: "Consent Manager", topic: "Core purpose", text: "An ABDM integration team asks what a Consent Manager is intended to help Data Principals do. Which answer best matches the approved DPDP guidance?", options: ["Give, manage, review, and withdraw consent through a registered intermediary", "Transfer ownership of all programme data to a software vendor", "Replace every organisation’s grievance process", "Approve any new data purpose without the person’s involvement"], correct: 0, explanation: "The approved Act-and-Rules summary describes a Consent Manager as a registered intermediary through which Data Principals can give, manage, review, and withdraw consent." },
    { module: "Phase II", topic: "Framework milestone", text: "A project plan marks 13 November 2026 as a key DPDP date. What becomes active on that date according to the compliance timeline?", options: ["The Phase II Consent Manager framework", "All Phase III notice and breach rules", "A ban on every data processor", "Automatic deletion of all beneficiary data"], correct: 0, explanation: "The compliance timeline identifies 13 November 2026 as Phase II, when Rule 4 and the Consent Manager framework become active." },
    { module: "Registration", topic: "Choosing an intermediary", text: "A programme wants to present itself to beneficiaries as a Consent Manager for an ABDM-linked workflow. What must it account for before doing so?", options: ["Consent Managers require registration with the DPBI", "Any field worker can declare the programme a Consent Manager", "Registration is required only after a breach", "Registration is optional if consent is collected verbally"], correct: 0, explanation: "The Phase II timeline states that registration with the DPBI is required for Consent Managers; a programme should not assume that ordinary consent collection makes it one." },
    { module: "Readiness planning", topic: "ABDM workstream", text: "In an ABDM-linked programme, which workstream is specifically identified for Consent Manager readiness by November 2026?", options: ["BIDA and IT aligning the integration with Phase II", "Communications publishing beneficiary case notes", "Field teams removing every consent record", "Finance deciding complaints without IT input"], correct: 0, explanation: "The compliance timeline assigns Consent Manager readiness for ABDM integration teams to BIDA and IT by November 2026." },
    { module: "Roadmap judgment", topic: "Preparation versus completion", text: "A manager says, ‘We are ready for the Consent Manager framework, so we can defer all remaining DPDP preparation until later.’ What is the best response?", options: ["Phase II readiness is useful, but full notice, consent, rights, security, breach, and children’s-data obligations remain part of Phase III preparation", "Consent Manager readiness ends all other DPDP obligations permanently", "Only processor contracts still matter after Phase II", "The organisation no longer needs a privacy contact point"], correct: 0, explanation: "The timeline treats November 2026 as a prudent readiness target while Phase III brings the wider core obligations into force on 13 May 2027. Consent Manager work is one preparation stream, not a substitute for the rest." }
  ]
});

quizCatalog.push({
  number: 112,
  slug: "breach-evidence-preservation",
  shortTitle: "Breach Evidence Preservation",
  pageTitle: "DPDP Quiz 112 - Breach Evidence Preservation",
  eyebrow: "DPDP Quiz 112 | Breach Evidence Preservation",
  heroTitle: "Breach Evidence Preservation: Contain Without Losing the Facts",
  heroIntro: "Five incident-response scenarios on preserving evidence, documenting containment, and preparing an accurate notification trail after a suspected personal-data breach.",
  cardDescription: "Five practical incident scenarios on evidence preservation, containment records, field escalation, and accountable breach follow-through.",
  audience: "IT teams, programme leads, field supervisors, and staff who may discover incidents",
  focus: "Evidence preservation, containment, assessment records, escalation, and notification support",
  resultSummary: "This set reinforces the discipline of preserving the facts before remediation and keeping a usable record of every response step.",
  topics: [{ label: "Project stage", text: "Incident containment and evidence preservation" }, { label: "Difficulty", text: "Advanced operational judgment" }, { label: "Source", text: "Approved breach-response-sop.md" }],
  questions: [
    { module: "Digital breach", topic: "Cloud activity evidence", text: "An IT analyst sees unusual bulk downloads from a programme cloud-storage account. Before changing access settings, what should be captured first?", options: ["Relevant logs and evidence of the activity, such as timestamps and download records", "Only a verbal account from the analyst", "A new public folder containing the affected files", "The analyst's personal opinion about who caused it"], correct: 0, explanation: "The breach SOP directs teams to preserve logs before they change. Capturing objective evidence supports containment, assessment, and later reporting." },
    { module: "Wrong-recipient disclosure", topic: "Deletion request record", text: "A beneficiary file is sent to the wrong email address. The recipient confirms by phone that it was deleted. What should the sender still do?", options: ["Treat the phone call as enough and keep no record", "Document the deletion request and the recipient's response as part of the incident record", "Delete all internal email logs to close the matter", "Wait for the annual audit to note it"], correct: 1, explanation: "For a file sent to a wrong recipient, the SOP calls for requesting deletion and documenting the response. The record is needed even if containment appears successful." },
    { module: "Physical breach", topic: "Field-device facts", text: "A field phone containing offline forms is stolen. Which detail is most useful to document immediately alongside the loss report?", options: ["The device model, time and place of loss, and the types of data stored on it", "Only the field worker's preferred replacement phone", "A promise that no beneficiary will complain", "Every unrelated contact in the field worker's address book"], correct: 0, explanation: "The physical-breach checklist calls for recording device details, date and location, and what data was held, such as offline forms or cached records. These facts support the risk assessment." },
    { module: "Containment record", topic: "Action timeline", text: "During an account-compromise response, IT isolates a database, resets credentials, and contacts the programme lead. What should make the response record most reliable?", options: ["A timestamped record of each action and who performed it", "A final summary written from memory several weeks later", "Only the name of the database", "A decision to stop recording once the system is isolated"], correct: 0, explanation: "The SOP requires response actions to be documented. A timestamped action trail makes it possible to assess containment and prepare accurate reports." },
    { module: "Post-breach review", topic: "Preventing recurrence", text: "After a contained incident, the review identifies that staff used an unapproved sharing channel. Which follow-through best matches the SOP?", options: ["Complete root-cause analysis and address the gap through a technical fix, process change, or training", "Close the incident because the data was recovered", "Keep the finding informal so it cannot be revisited", "Use the same channel but rename the group"], correct: 0, explanation: "The post-breach checklist requires root-cause analysis and action to address the security gap. The response should reduce the chance of the same failure recurring." }
  ]
});

quizCatalog.push({
  number: 113,
  slug: "bihar-field-notice-walkthrough",
  shortTitle: "Bihar Field Notice Walkthrough",
  pageTitle: "DPDP Quiz 113 - Bihar Field Notice Walkthrough",
  eyebrow: "DPDP Quiz 113 | Bihar Field Notice Walkthrough",
  heroTitle: "Bihar Field Notice Walkthrough: Explain, Record, Respect",
  heroIntro: "Five Bihar field-enrolment choices on giving a clear notice, recording consent, and respecting a beneficiary's choices before collection.",
  cardDescription: "Five Bihar field scenarios on local-language notices, documented consent, purpose limits, and practical withdrawal routes.",
  audience: "Field implementors, supervisors, programme officers, and enrolment teams",
  focus: "Consent notices, local-language explanation, verbal-consent records, and purpose-specific collection",
  resultSummary: "This set helps field teams turn notice and consent requirements into respectful, verifiable enrolment practice.",
  topics: [{ label: "Location", text: "Bihar field enrolment and beneficiary communication" }, { label: "Obligation area", text: "Notice, consent, and withdrawal" }, { label: "Source", text: "Approved consent-templates.md, learning-modules.md, and act-and-rules-summary.md" }],
  questions: [
    { module: "Field notice", topic: "Language choice", text: "At a Bihar enrolment camp, a beneficiary says she cannot read the English notice. What should the field implementor do before requesting consent?", options: ["Explain the notice in a language she understands and make the notice available in the relevant language", "Ask her to sign because the English version is the official one", "Skip the notice if the queue is long", "Tell her the purpose can be explained after data collection"], correct: 0, explanation: "Rule 3 guidance requires a clear, plain-language notice and allows English or a scheduled Indian language. The consent templates specifically recommend Hindi and relevant regional-language versions for Bihar field programmes." },
    { module: "Notice content", topic: "What to explain", text: "A worker reads a notice aloud before collecting contact details. Which combination must the explanation cover for consent-based collection?", options: ["The itemised data, the specific purpose, and how the person can withdraw consent", "Only the programme name and the worker's job title", "A promise that data may be useful for any future project", "Only the service benefits available that day"], correct: 0, explanation: "The Act-and-Rules summary states that consent notices identify the data collected, the specific purpose, and the withdrawal method. These details allow the person to make an informed choice." },
    { module: "Verbal consent", topic: "Low-literacy record", text: "A beneficiary gives consent verbally after the notice is read out. Which record best makes that consent verifiable?", options: ["Record the language used and the beneficiary's exact response, with a witness where the template requires it", "Write only 'consent received' at the end of the day", "Rely on the worker's memory if a question arises", "Ask another beneficiary to confirm without recording anything"], correct: 0, explanation: "The verbal-consent template captures the language used and the beneficiary's response, and includes certification by the person explaining it and a witness. A bare, undocumented verbal yes is not verifiable." },
    { module: "Purpose limitation", topic: "New donor-report use", text: "A Bihar programme collected phone numbers for appointment reminders. A communications colleague later wants to use them to recruit beneficiaries for a donor-report interview. What should happen first?", options: ["Check whether the new use is covered by the original purpose and obtain specific consent if it is not", "Use the numbers because the organisation collected them already", "Send the request anonymously from a personal phone", "Treat silence after one message as consent"], correct: 0, explanation: "The learning module cautions that consent for programme delivery may not cover a separate communications purpose. Consent must be specific, and silence is not affirmative consent." },
    { module: "Withdrawal", topic: "Practical route", text: "A beneficiary asks how to stop receiving reminder messages and withdraw consent. What is the most appropriate field response?", options: ["Give the designated contact or office route stated in the notice and record the request for follow-through", "Say withdrawal is available only at the next annual camp", "Require a written legal notice before accepting the request", "Explain that consent cannot be withdrawn after enrolment"], correct: 0, explanation: "The consent templates provide a contact or office route for withdrawal, and the Act-and-Rules summary requires withdrawal to be as easy as giving consent. A clear, usable route should be given at the point of request." }
  ]
});

quizCatalog.push({
  number: 114,
  slug: "advanced-breach-notification-clock",
  shortTitle: "Advanced Breach Notification Clock",
  pageTitle: "DPDP Quiz 114 - Advanced Breach Notification Clock",
  eyebrow: "DPDP Quiz 114 | Advanced Breach Notification Clock",
  heroTitle: "Breach Notification Clock: Act Early, Report Clearly",
  heroIntro: "Five advanced incident-response decisions on when the clock starts, what affected people need to know, and how to prepare a timely, evidence-based report.",
  cardDescription: "Five advanced breach-response questions on notification timing, beneficiary communication, escalation, and the 72-hour report.",
  audience: "IT teams, programme leads, privacy coordinators, and incident-response decision makers",
  focus: "Breach awareness, early notification, Data Principal communication, and detailed reporting",
  resultSummary: "This set reinforces the need to report promptly, communicate practically, and develop the detail in parallel rather than waiting for a perfect investigation.",
  topics: [{ label: "Obligation area", text: "Personal data breach notification and reporting" }, { label: "Difficulty", text: "Advanced incident-response judgment" }, { label: "Source", text: "Approved breach-response-sop.md" }],
  questions: [
    { module: "Awareness", topic: "When the clock starts", text: "A Gandhi Fellow discovers that a beneficiary spreadsheet was shared in the wrong WhatsApp group at 9:00 a.m., but the programme lead is informed only at noon. From which point should the organisation treat the breach-response clock as running?", options: ["9:00 a.m., when any person in the organisation became aware", "Noon, when the programme lead was informed", "The next working day, after the facts are complete", "Only when a beneficiary complains"], correct: 0, explanation: "The approved breach SOP says the 72-hour deadline runs from when any person in the organisation becomes aware. Escalation must begin immediately; the team should not wait for management awareness or a complaint." },
    { module: "Beneficiary notice", topic: "Useful protective guidance", text: "A health-data incident may expose beneficiaries to impersonation calls. Which addition makes the notification to affected people most useful?", options: ["A practical warning to watch for suspicious calls and a contact point for questions", "A statement that no one may discuss the incident", "Only the internal ticket number", "A promise that the investigation will never be documented"], correct: 0, explanation: "The SOP says the notice should explain likely consequences, steps the organisation is taking, protective steps people can take, and a privacy contact. Practical guidance helps people respond to the risk." },
    { module: "Low connectivity", topic: "Reaching affected people", text: "Many affected beneficiaries have unreliable phones and do not receive SMS. What approach best follows the breach SOP?", options: ["Use field teams to notify people in person where practical and document attempts and outcomes", "Wait until every phone becomes reachable before taking other action", "Post beneficiary names in a public notice", "Assume notification is unnecessary outside cities"], correct: 0, explanation: "For low-connectivity field beneficiaries, the SOP recommends in-person notification where practical and requires teams to document notification attempts and outcomes." },
    { module: "Initial report", topic: "Essential early facts", text: "During the first report to the DPBI, the team knows the likely number affected, where the incident occurred, when it was discovered, and the type of data involved. What should it do?", options: ["Submit the available initial facts without delay while investigating further", "Wait until every cause and mitigation action is fully confirmed", "Send only the affected system name", "Avoid recording the location because it may change"], correct: 0, explanation: "The SOP calls for an initial report without delay and lists the nature, extent, timing, location, and likely impact. Investigation can continue in parallel; a late complete report is not the preferred response." },
    { module: "Detailed report", topic: "72-hour follow-through", text: "What is a key element of the detailed breach report due within 72 hours that goes beyond the initial notification?", options: ["The facts and circumstances, mitigation measures, findings on cause, and steps to prevent recurrence", "A list of every unrelated programme activity", "A guarantee that no future incident can occur", "Only the original one-line incident title"], correct: 0, explanation: "The detailed-report checklist includes a fuller description, circumstances and reasons, mitigation, findings on who caused the breach, remedial steps, and the record of notifications to affected Data Principals." }
  ]
});

quizCatalog.push({
  number: 115,
  slug: "enrolment-data-design",
  shortTitle: "Enrolment Data Design",
  pageTitle: "DPDP Quiz 115 - Enrolment Data Design",
  eyebrow: "DPDP Quiz 115 | Enrolment Data Design",
  heroTitle: "Enrolment Data Design: Collect With Purpose",
  heroIntro: "Five field-design decisions on choosing necessary fields, explaining them before collection, and preserving a defensible consent trail.",
  cardDescription: "Five enrolment-design scenarios on minimum fields, specific purposes, optional choices, notice clarity, and consent evidence.",
  audience: "Form designers, field implementors, programme officers, and enrolment supervisors",
  focus: "Data minimisation, itemised notices, freely given consent, purpose limits, and proof of consent",
  resultSummary: "This set reinforces that good enrolment design starts with a defined purpose for every field and a clear record of the person’s informed choice.",
  topics: [{ label: "Project stage", text: "Enrolment form design and pre-collection review" }, { label: "Obligation area", text: "Data minimisation, notice, consent, and accountability" }, { label: "Source", text: "Approved act-and-rules-summary.md, consent-templates.md, learning-modules.md, and Excel Quiz 1 seed themes" }],
  questions: [
    { module: "Data minimisation", topic: "Unused form field", text: "A village enrolment form adds a household's caste category because it might be useful for a future analysis, but the current service workflow has no use for it. What should the form owner do?", options: ["Remove the field unless a defined current purpose justifies collecting it", "Keep it mandatory because future analysis is always a valid purpose", "Collect it without mentioning it in the notice", "Ask the field worker to decide household by household"], correct: 0, explanation: "The approved guidance requires data minimisation and a specific purpose. A field that has no defined role in the present service or programme workflow should not be collected merely because it could be useful later." },
    { module: "Itemised notice", topic: "Explaining each field", text: "Before a maternal-health follow-up enrolment, which explanation best supports an informed choice about the data being requested?", options: ["We will record your name, phone number, and visit details to arrange and follow up on your health sessions", "We need some information for programme purposes", "Give us all details now and we will explain later", "Your data may be used for any activity we start in the future"], correct: 0, explanation: "The consent and notice guidance calls for itemised data and a specific, plain-language purpose. Naming the relevant fields and their concrete use lets the person understand what they are agreeing to." },
    { module: "Free consent", topic: "Unrelated condition", text: "A programme form makes an optional communications preference mandatory before a beneficiary can receive a health appointment. What is the most appropriate redesign?", options: ["Separate the communications choice from the appointment service and make it a genuine optional choice", "Keep it mandatory because the programme provides the appointment", "Replace the checkbox with a pre-ticked box", "Ask the field worker to tick it after the beneficiary leaves"], correct: 0, explanation: "Valid consent must be freely given and cannot be bundled as a condition for an unrelated service. A communications preference should be separately presented so declining it does not block the health appointment." },
    { module: "Purpose change", topic: "New survey invitation", text: "A team collected contact details to schedule nutrition sessions. Months later it wants to invite the same people to an unrelated research survey. What should the team check before sending invitations?", options: ["Whether the new use is covered by the original stated purpose, and obtain a fresh specific choice if it is not", "Whether the old contact list is still easy to export", "Whether the survey has a shorter title than the original programme", "Whether a colleague can send invitations from a personal number"], correct: 0, explanation: "Consent is purpose-specific. The approved learning material distinguishes the original programme use from a new purpose, so the team should check coverage and use a fresh, specific consent path when needed." },
    { module: "Accountability", topic: "Showing consent", text: "During a review, a supervisor needs to show that a beneficiary was given the right notice and agreed to the enrolment processing. Which evidence is most useful?", options: ["A dated consent record linked to the notice or notice version, the stated purpose, and the beneficiary's affirmative response", "A claim that the field team usually explains privacy", "Only a list of everyone who attended the camp", "A blank copy of the form with no beneficiary record"], correct: 0, explanation: "The Data Fiduciary bears the burden of showing that notice was given and consent obtained. A dated record tied to the relevant notice, purpose, and affirmative response provides much stronger evidence than a general assurance." }
  ]
});

quizCatalog.push({
  number: 116,
  slug: "dhis2-access-hygiene",
  shortTitle: "DHIS2 Access Hygiene",
  pageTitle: "DPDP Quiz 116 - DHIS2 Access Hygiene",
  eyebrow: "DPDP Quiz 116 | DHIS2 Access Hygiene",
  heroTitle: "DHIS2 Access Hygiene: Limit, Review, Evidence",
  heroIntro: "Five practical platform-governance decisions on controlling access, protecting exports, and maintaining evidence for a DPDP-ready DHIS2 deployment.",
  cardDescription: "Five DHIS2 scenarios on role-based access, inactive accounts, audit trails, exports, and protected backups.",
  audience: "DHIS2 administrators, programme data leads, developers, and platform auditors",
  focus: "RBAC, account review, audit trails, export controls, and recovery readiness",
  resultSummary: "This set reinforces that platform access is an ongoing control: permissions, logs, exports, and backups all need deliberate review.",
  topics: [{ label: "Platform", text: "DHIS2 programme-data administration" }, { label: "Lifecycle stage", text: "Access management and operational audit" }, { label: "Source", text: "Approved data-audit-checklist.md and learning-modules.md" }],
  questions: [
    { module: "RBAC", topic: "New district assignment", text: "A DHIS2 coordinator moves from one district to another but retains access to both districts' beneficiary data. What should the administrator do?", options: ["Review the role and remove the former district access unless there is a current authorised need", "Keep both permissions because access is easier to retain", "Give the coordinator a shared administrator account", "Export both districts' records to the coordinator's personal device"], correct: 0, explanation: "The approved checklist requires role-based access limited to authorised need. When responsibilities change, access should be reviewed and reduced to the current assignment." },
    { module: "Account review", topic: "Dormant user", text: "A quarterly DHIS2 review finds an account with no login for fourteen months. Which control best follows the checklist?", options: ["Review and deactivate or restrict the inactive account", "Leave it active until a breach proves it is risky", "Change only the display name", "Share the password with the replacement staff member"], correct: 0, explanation: "The DHIS2 checklist sets a target of no accounts older than 12 months with no login and calls for a process to review and deactivate inactive accounts." },
    { module: "Audit trail", topic: "Access investigation", text: "A supervisor needs to determine who opened a beneficiary record during an internal review. Which platform control should make this possible?", options: ["An enabled audit trail that records relevant access activity", "A staff WhatsApp group asking who remembers", "A monthly screenshot of the homepage", "A public spreadsheet of all beneficiary names"], correct: 0, explanation: "The checklist calls for an enabled DHIS2 audit trail and access logs. Those records provide evidence of who accessed what and when." },
    { module: "Export control", topic: "CSV request", text: "A programme colleague asks for a full beneficiary-level CSV ‘just in case it is useful later’. What is the most appropriate response?", options: ["Confirm a defined authorised need and use restricted, logged export access; otherwise do not release it", "Send the entire CSV because the colleague works in the organisation", "Upload it to an unrestricted shared drive", "Replace names with IDs and assume no further control is needed"], correct: 0, explanation: "The DHIS2 checklist requires data-export access to be restricted to authorised roles, while the learning guidance emphasises minimum necessary use. A vague future use is not enough to justify a broad export." },
    { module: "Backup readiness", topic: "Restoration test", text: "A platform owner says daily encrypted backups are sufficient and has never tried restoring one. What gap remains?", options: ["Backups should be tested for restorability", "No gap; backup testing is unnecessary", "Only public copies need testing", "The owner should delete old backup records immediately"], correct: 0, explanation: "The general checklist requires both a regular backup process and evidence that backups can be restored. An untested backup may not support recovery when it is needed." }
  ]
});

quizCatalog.push({
  number: 117,
  slug: "retention-evidence-review",
  shortTitle: "Retention Evidence Review",
  pageTitle: "DPDP Quiz 117 - Retention Evidence Review",
  eyebrow: "DPDP Quiz 117 | Retention Evidence Review",
  heroTitle: "Retention Evidence Review: Keep What Is Needed, Erase What Is Not",
  heroIntro: "Five practical lifecycle decisions on documented retention, pre-erasure notice, protected backups, and showing that personal data is not kept without purpose.",
  cardDescription: "Five intermediate scenarios on retention schedules, automated erasure notice, backup controls, and evidence of purpose-complete deletion.",
  audience: "Programme data owners, platform administrators, auditors, and implementation teams",
  focus: "Retention policy, erasure controls, 48-hour notice, backup handling, and audit evidence",
  resultSummary: "This set reinforces that retention is an active control: teams must define a purpose-based schedule, notify before automated erasure, and retain evidence that the controls work.",
  topics: [{ label: "Lifecycle stage", text: "Retention, erasure, and audit evidence" }, { label: "Difficulty", text: "Intermediate operational review" }, { label: "Source", text: "Approved data-audit-checklist.md and compliance-timeline.md" }],
  questions: [
    { module: "Retention policy", topic: "Undefined legacy records", text: "A programme platform holds beneficiary records from a closed activity, but no one can identify a current purpose or retention period for them. What should the data owner do first?", options: ["Review the records against a documented retention policy and determine whether erasure is required", "Keep them indefinitely because storage is inexpensive", "Copy them to more shared drives before deciding", "Wait for a beneficiary to complain before reviewing them"], correct: 0, explanation: "The approved checklist asks whether a documented retention policy exists and whether data is kept only as long as necessary. Records from a closed activity need a purpose-and-retention review, not indefinite passive storage." },
    { module: "Automated erasure", topic: "Beneficiary warning", text: "A system is configured to delete inactive beneficiary records automatically when the retention period ends. What communication control should be built into that workflow?", options: ["Notify the affected person at least 48 hours before automated erasure", "Notify only after deletion has completed", "Give notice only if the person lives in the same district as the server", "Avoid notice so the deletion is faster"], correct: 0, explanation: "The compliance timeline and audit checklist identify a process to notify people 48 hours before automated erasure. That notice gives the person a practical opportunity to act before deletion." },
    { module: "Erasure controls", topic: "Spreadsheet duplicate", text: "After records are erased from the main application, an audit finds an old downloadable spreadsheet with the same identifiable records in a team folder. What does this show?", options: ["Erasure controls should cover duplicate copies and their storage locations, not only the main application", "The main-system deletion makes every other copy irrelevant", "The spreadsheet can stay because it was created earlier", "The team should email the spreadsheet broadly to confirm it exists"], correct: 0, explanation: "The audit checklist asks whether technical controls enforce erasure. A workable lifecycle control must account for identifiable duplicates and the places where they are stored, rather than deleting only one system copy." },
    { module: "Backup review", topic: "Retention alignment", text: "An auditor asks whether deleted production records remain in backups and for how long. Which evidence best supports a DPDP-ready answer?", options: ["A documented backup-retention approach, access protection, and a tested process for managing backup copies", "A verbal assurance that backups exist somewhere", "A list of backup file names without any retention or access details", "A promise never to restore backups"], correct: 0, explanation: "The approved checklist requires encrypted backups, documented retention periods, and tested restore capability. Evidence should show that backup copies are protected and governed rather than silently retaining personal data without control." },
    { module: "Audit evidence", topic: "Proof of deletion", text: "During a DPDP review, a platform owner says, ‘Our team deletes records when asked.’ What evidence would make that claim most credible?", options: ["A documented process with retention periods, technical erasure controls, and records showing the control has been applied", "A general statement that staff understand privacy", "A screenshot of the platform home page", "A list of unrelated training attendees"], correct: 0, explanation: "The audit checklist is evidence-oriented: it asks for a documented retention policy, technical controls, and pre-erasure notice. A repeatable process and records of its use are stronger than an informal assurance." }
  ]
});

quizCatalog.push({
  number: 118,
  slug: "bi-analyst-sharing-thresholds",
  shortTitle: "BI Analyst Sharing Thresholds",
  pageTitle: "DPDP Quiz 118 - BI Analyst Sharing Thresholds",
  eyebrow: "DPDP Quiz 118 | BI Analyst Sharing Thresholds",
  heroTitle: "BI Analyst Sharing Thresholds: Aggregate First, Escalate When Needed",
  heroIntro: "Five applied decisions for analysts preparing programme insights, donor reporting, research outputs, and partner data requests under DPDP guidance.",
  cardDescription: "Five BI analyst scenarios on re-identification risk, external sharing checks, small-cell suppression, research boundaries, and media consent.",
  audience: "BI analysts, programme data leads, evaluation teams, and report reviewers",
  focus: "Aggregation, re-identification risk, sharing agreements, research limits, and identifiable media",
  resultSummary: "This set reinforces the safe analytical default: use the least identifiable output, confirm purpose and sharing controls, and escalate unclear individual-level requests.",
  topics: [{ label: "Role", text: "BI and data-analysis decision-making" }, { label: "Lifecycle stage", text: "Analysis, reporting, and external sharing" }, { label: "Source", text: "Approved role-guidance.md and learning-modules.md" }],
  questions: [
    { module: "Re-identification", topic: "Small village table", text: "A BI analyst prepares a block-level dashboard. One village row shows only two beneficiaries with a rare health condition, and local staff could infer who they are. What is the safest next step?", options: ["Suppress or further aggregate the small cell before sharing the dashboard", "Publish the row because names are absent", "Add the beneficiaries' ages to make the row clearer", "Send the raw records to all field teams for confirmation"], correct: 0, explanation: "The BI guidance says that data can remain personal when people can be identified indirectly. Aggregation and small-cell suppression reduce this re-identification risk before an output is shared." },
    { module: "External sharing", topic: "Donor request", text: "An international donor asks for the individual-level file behind a programme outcome chart. What should the analyst verify before any release?", options: ["Whether the original notice covers the sharing, a data-sharing agreement exists, the purpose is in scope, and an aggregated alternative is possible", "Only whether the donor promises to keep the file private", "Whether the chart has already been sent", "Whether the file can be compressed before email"], correct: 0, explanation: "The role guidance requires checks for original-purpose coverage and an appropriate sharing agreement, and asks teams to prefer anonymised or aggregated data when it can meet the need." },
    { module: "Pseudonymisation", topic: "Coded case file", text: "A researcher receives a dataset where names are replaced with participant IDs, but the programme team still holds a table that links every ID to a person. How should the analyst classify the shared dataset?", options: ["It remains personal data because people can still be re-identified", "It is automatically anonymous because names were removed", "It is public information once it has IDs", "It can be posted online if the reference table stays internal"], correct: 0, explanation: "Replacing names with IDs is pseudonymisation, not anonymisation, when a link back to individuals remains possible. The dataset still needs the relevant DPDP-purpose and security controls." },
    { module: "Research boundary", topic: "Individual targeting", text: "An evaluation team proposes to use a statistical dataset to decide which named households should be denied a service. Which point makes the research or statistical exemption unsuitable for that use?", options: ["The processing would be used to make a decision specific to an individual", "The dataset has more than one column", "The analysis has a deadline", "The team plans to make a chart"], correct: 0, explanation: "The learning material says the research or statistical exemption may apply only where the work is not used to make a decision specific to an individual Data Principal, alongside other safeguards." },
    { module: "Media reporting", topic: "Identified case study", text: "A donor report combines an identifiable beneficiary photograph, name, and quote with outcome statistics. What should the analyst require before treating it as a routine aggregate report?", options: ["Explicit photography or media consent for the identified use", "Only a note that the report is for a donor", "Removal of the programme logo", "A promise that the donor will not print the report"], correct: 0, explanation: "The approved role guidance distinguishes aggregate reporting from identified photographs, names, and quotes. Identified media needs the relevant explicit photography or media consent." }
  ]
});

quizCatalog.push({
  number: 119,
  slug: "developer-breach-containment",
  shortTitle: "Developer Breach Containment",
  pageTitle: "DPDP Quiz 119 - Developer Breach Containment",
  eyebrow: "DPDP Quiz 119 | Developer Breach Containment",
  heroTitle: "Developer Breach Containment: Preserve, Isolate, Escalate",
  heroIntro: "Five technical-response decisions on protecting evidence, limiting exposure, and escalating a suspected platform breach without delay.",
  cardDescription: "Five developer scenarios on breach containment, log preservation, credential control, and evidence-led remediation.",
  audience: "Developers, platform administrators, IT teams, and technical incident coordinators",
  focus: "System isolation, log preservation, compromised credentials, breach scoping, and recurrence prevention",
  resultSummary: "This set reinforces the technical sequence that matters most: preserve facts, contain exposure, escalate quickly, and record actions for accountable follow-through.",
  topics: [{ label: "People role", text: "Developer and IT incident-response decisions" }, { label: "Project stage", text: "Technical breach containment and investigation" }, { label: "Source", text: "Approved breach-response-sop.md and role-guidance.md" }],
  questions: [
    { module: "Detection", topic: "Suspicious database access", text: "A developer sees unusual overnight downloads from a programme database and suspects an account was compromised. What should the developer do first?", options: ["Preserve the relevant logs and alert BIDA or the IT Head while isolating the affected access", "Quietly delete the download history before anyone notices", "Wait for the weekly operations meeting to see whether the pattern repeats", "Reset the entire database without saving any evidence"], correct: 0, explanation: "The breach SOP directs technical teams to preserve logs before changes, isolate affected systems or access, and alert BIDA or IT immediately. Evidence is needed to assess the breach and support reporting." },
    { module: "Containment", topic: "Compromised credential", text: "An investigation confirms that a staff password may have been exposed. Which containment step is specifically appropriate?", options: ["Revoke the compromised credential and force password resets for affected users as needed", "Keep the account active so the team can watch it for a month", "Share the password with a colleague to maintain service", "Publish the password history for transparency"], correct: 0, explanation: "The technical-response checklist calls for revoking compromised credentials and forcing password resets for affected users. This limits ongoing unauthorised access while the incident is assessed." },
    { module: "Evidence", topic: "Fix before facts", text: "A developer wants to immediately patch a suspected vulnerability that may have exposed beneficiary data. What is the most defensible sequence?", options: ["Capture the relevant logs and incident evidence, then contain and remediate through the incident process", "Patch silently and avoid documenting the issue", "Wait until the detailed report is finished before reducing exposure", "Ask field teams to delete their local notes instead"], correct: 0, explanation: "The SOP says not to attempt to fix a technical breach before documenting it. Preserve evidence first, then isolate and remediate so the organisation can assess facts, notifications, and prevention steps." },
    { module: "Scoping", topic: "What was accessible", text: "After a cloud-storage account is compromised, which question should the technical team answer during the early assessment?", options: ["Which accounts or roles were compromised and what personal data they could access", "Which staff member has the most storage quota", "Whether the team can postpone all documentation", "Whether a new dashboard colour would improve security"], correct: 0, explanation: "The SOP directs the team to identify compromised accounts or roles and the data accessible from them, alongside checking for unusual downloads or API calls. These facts determine scope and likely impact." },
    { module: "Post-breach", topic: "Preventing recurrence", text: "A breach review finds that an export endpoint allowed broad access because role checks were missing. What follow-through best matches the approved guidance?", options: ["Implement the technical access-control fix, document it, and address the root security gap", "Close the incident because the affected export was recovered", "Keep the endpoint unchanged to avoid disrupting users", "Remove the audit trail so the issue is harder to revisit"], correct: 0, explanation: "The post-breach checklist requires root-cause analysis and addressing the security gap through a technical fix, process change, or training. Role guidance also requires RBAC so authorised people see only the data they need." }
  ]
});

quizCatalog.push({
  number: 120,
  slug: "nikshay-processor-assurance",
  shortTitle: "Nikshay Processor Assurance",
  pageTitle: "DPDP Quiz 120 - Nikshay Processor Assurance",
  eyebrow: "DPDP Quiz 120 | Nikshay Processor Assurance",
  heroTitle: "Nikshay Processor Assurance: Use Only What the Programme Authorises",
  heroIntro: "Five applied decisions on role clarity, authorised access, local-copy controls, and processor assurance in a Nikshay-linked programme workflow.",
  cardDescription: "Five Nikshay assurance scenarios on processor role clarity, authorised access, local-copy limits, purpose boundaries, and written safeguards.",
  audience: "Programme leads, Nikshay users, platform administrators, and implementation partners",
  focus: "Processor role clarity, authorised access, local-copy limits, purpose boundaries, and documented safeguards",
  resultSummary: "This set reinforces a disciplined Nikshay default: confirm the authorised role and purpose, limit access and copies, and keep the relevant processing safeguards documented.",
  topics: [{ label: "Platform setting", text: "Nikshay-linked tuberculosis programme operations" }, { label: "Obligation area", text: "Processor assurance, access control, and purpose limitation" }, { label: "Source", text: "Approved data-audit-checklist.md and role-guidance.md" }],
  questions: [
    { module: "Role clarity", topic: "Documenting the relationship", text: "A new team joins a Nikshay-linked programme and assumes it can decide new uses for the records because it can see them in the system. What should the team establish first?", options: ["Whether Piramal Foundation's Data Processor role and permitted processing are formally documented with the relevant programme authority", "That every user may choose a new use if it helps operations", "That access alone makes the team the Data Fiduciary", "That records can be copied into any internal tracker"], correct: 0, explanation: "The Nikshay checklist calls for Piramal Foundation's role as Data Processor to be formally documented and for a written agreement covering processing obligations. System access does not by itself authorise new purposes." },
    { module: "Access control", topic: "Shared login request", text: "A district colleague asks a Nikshay user to share credentials so the colleague can check one case quickly. What is the best response?", options: ["Use individual authorised access and do not share credentials", "Share the password for the day and change it later", "Export the full case list to a personal device instead", "Post the credentials in the team group so everyone can help"], correct: 0, explanation: "The approved Nikshay checklist requires login credentials to be restricted to authorised staff. Shared credentials undermine access control and make accountability for system activity unclear." },
    { module: "Local-copy control", topic: "Offline convenience file", text: "A field coordinator downloads a Nikshay case list to a personal laptop for convenience between visits. Which control best matches the checklist?", options: ["Avoid local storage of Nikshay data and use only authorised programme access arrangements", "Keep the file forever if the laptop has a password", "Email the file to all supervisors as a backup", "Rename the file so it is harder to find"], correct: 0, explanation: "The Nikshay checklist specifically asks whether Nikshay data is avoided from local storage and not downloaded to personal devices. Convenience does not replace controlled, authorised access." },
    { module: "Purpose limitation", topic: "Unrelated analytics", text: "A team proposes using named Nikshay records to identify households for an unrelated education campaign. What should happen before any reuse?", options: ["Confirm whether the proposed use is authorised and within the NTEP programme purpose; otherwise do not use the records for it", "Proceed because the campaign may benefit the same households", "Remove the Nikshay logo and treat the records as general programme data", "Send the records to a partner for a second opinion"], correct: 0, explanation: "The checklist says Nikshay data should be used only for NTEP programme purposes, not for other analytics without separate authorisation. A potentially helpful unrelated use does not by itself create permission." },
    { module: "Processor assurance", topic: "Integration vendor", text: "A vendor supports a TruNAT-to-Nikshay integration and can handle patient-related data during troubleshooting. What assurance should the programme seek?", options: ["A formal data-processing contract that sets the vendor's processing and security obligations", "A verbal promise that the vendor is experienced", "A public spreadsheet listing every patient affected by troubleshooting", "An open shared account so the vendor can work faster"], correct: 0, explanation: "The Nikshay checklist calls for a formal data-processing contract for relevant vendor integrations, while the role guidance expects processor arrangements to specify security requirements. This creates an accountable basis for access and safeguards." }
  ]
});

quizCatalog.push({
  number: 121,
  slug: "gandhi-fellow-community-records",
  shortTitle: "Gandhi Fellow Community Records",
  pageTitle: "DPDP Quiz 121 - Gandhi Fellow Community Records",
  eyebrow: "DPDP Quiz 121 | Gandhi Fellow Community Records",
  heroTitle: "Community Records: Explain, Respect, Escalate",
  heroIntro: "Five field-facing decisions on household-survey notice, respectful refusals, photography, audio recordings, and safe escalation during community work.",
  cardDescription: "Five Gandhi Fellow scenarios on clear notice, limited collection, media consent, recording choices, and safe handling of community requests.",
  audience: "Gandhi Fellows, community mobilisers, field coordinators, and programme officers",
  focus: "Informed consent, refusal, media and audio choices, corrections, and escalation",
  resultSummary: "This set reinforces a community-work default: explain first, collect only what is agreed, keep media separate, and escalate requests rather than improvising.",
  topics: [{ label: "People role", text: "Gandhi Fellow community and household work" }, { label: "Lifecycle stage", text: "Collection, documentation, and request handling" }, { label: "Source", text: "Approved role-guidance.md and consent-templates.md" }],
  questions: [
    { module: "Household survey", topic: "Simple notice", text: "Before beginning a household survey, what should a Gandhi Fellow explain so a community member can make an informed choice?", options: ["What information will be collected, why it is needed, and that the person may ask for changes or deletion", "Only that the survey is important to the programme", "That all answers are compulsory once the visitor arrives", "That the data will be discussed later if there is time"], correct: 0, explanation: "The Gandhi Fellow guidance calls for a simple explanation of the data, programme purpose, and the person's ability to seek correction or deletion before collection begins." },
    { module: "Refusal", topic: "Optional income field", text: "During a maternal-health survey, a participant agrees to speak about care access but refuses to disclose household income. What should the Gandhi Fellow do?", options: ["Record the income field as refused and continue only with the information the participant agrees to provide", "Estimate an income range from the neighbourhood", "End the interaction only after insisting income is mandatory", "Ask another household member to provide the answer without explanation"], correct: 0, explanation: "The role guidance says a person may say no to collection and that Fellows should not force or invent an answer. Record the refusal and proceed only where the programme can still do so appropriately." },
    { module: "Photography", topic: "Village event recap", text: "A Fellow wants to photograph an identifiable beneficiary at a village event for a donor presentation. Which step is required before taking and using the image?", options: ["Explain the intended external use and obtain the appropriate photography consent", "Take the photo first because the event is public", "Rely on the person's survey consent for all future media use", "Post the image only in an internal group so no consent is needed"], correct: 0, explanation: "The Gandhi Fellow guidance treats an identifiable photograph as personal data. For reports, websites, social media, or donor presentations, use the photography consent notice after explaining the intended use." },
    { module: "Audio recording", topic: "Interview notes", text: "A community member agrees to an interview but declines an audio recording for a Fellow's notes. What is the right response?", options: ["Do not record; continue with non-recorded notes only if the person is comfortable", "Record discreetly because the interview itself was accepted", "Ask a colleague to record from a distance", "Treat silence after the refusal as approval"], correct: 0, explanation: "The role guidance says recording a conversation is processing personal data. The Fellow should explain the recording in advance and, if the person says no, not record it." },
    { module: "Correction request", topic: "Wrong household detail", text: "A community member says a household detail on the programme list is wrong. What should the Gandhi Fellow do next?", options: ["Note the correction and inform the supervisor for the record to be updated", "Tell the person the list cannot be changed", "Delete every household record from the device immediately", "Share the list in a WhatsApp group to ask who is correct"], correct: 0, explanation: "The Gandhi Fellow quick card says to note a correction and inform the supervisor. The request should be handled through the programme's record-correction process, not dismissed or exposed publicly." }
  ]
});

quizCatalog.push({
  number: 122,
  slug: "cross-border-transfer-checkpoint",
  shortTitle: "Cross-Border Transfer Checkpoint",
  pageTitle: "DPDP Quiz 122 - Cross-Border Transfer Checkpoint",
  eyebrow: "DPDP Quiz 122 | Cross-Border Transfer Checkpoint",
  heroTitle: "Cross-Border Transfer: Map, Check, Protect",
  heroIntro: "Five operational decisions on mapping overseas data flows, checking current restrictions, limiting access, and recording accountable approvals.",
  cardDescription: "Five operational checks for overseas data flows: map the transfer, verify current restrictions, minimise access, and record safeguards.",
  audience: "Programme leads, platform owners, BI teams, and vendor managers",
  focus: "Transfer mapping, restriction checks, least-privilege access, and accountable sharing records",
  resultSummary: "This set reinforces that cross-border transfers need a current restriction check, a defined purpose, minimum necessary data, and documented safeguards.",
  topics: [{ label: "Obligation area", text: "Cross-border transfer governance" }, { label: "Lifecycle stage", text: "Vendor selection, sharing, and access review" }, { label: "Source", text: "Approved act-and-rules-summary.md and data-audit-checklist.md" }],
  questions: [
    { module: "Data inventory", topic: "Hosted platform mapping", text: "A programme plans to use an overseas cloud platform for beneficiary case records. What should the team establish before moving any records?", options: ["That the platform has the lowest price, with no further review", "The data categories, transfer destination, purpose, and safeguards needed for the flow", "Only the number of staff who prefer the platform", "That an overseas vendor is automatically approved"], correct: 1, explanation: "The audit checklist calls for a record of where personal data is held, including whether it is in India or abroad. Mapping the data, destination, purpose, and safeguards enables an accountable review." },
    { module: "Transfer restriction check", topic: "Current government direction", text: "Before a cross-border transfer is activated, what is the safest compliance check?", options: ["Check whether a current government notification restricts transfer to the proposed country or territory", "Assume that a contract clause replaces all legal checks", "Send a sample of personal data first to test the service", "Rely on an old vendor presentation"], correct: 0, explanation: "The approved Act-and-Rules summary explains that transfers are permitted except to countries or territories restricted by government notification. The restriction check must be current and documented." },
    { module: "Vendor access", topic: "Least-privilege support", text: "An overseas vendor needs to troubleshoot a dashboard. Which access arrangement best follows the data-minimisation and security guidance?", options: ["Give all vendor engineers permanent access to the production database", "Export a full beneficiary file to a shared folder for convenience", "Give time-bound, role-based access only to the data needed for the support task and log the activity", "Ask a field worker to share screenshots over a personal messaging app"], correct: 2, explanation: "The approved guidance emphasises minimum necessary access, role-based controls, and auditability. Support access should be narrow, controlled, and reviewable rather than broad or permanent." },
    { module: "Processor accountability", topic: "Transfer evidence", text: "What record best supports a defensible decision to share personal data with an overseas service provider?", options: ["An undocumented verbal assurance from the provider", "A record of the purpose, data involved, destination, approval, processor obligations, and security safeguards", "A list of unrelated project deadlines", "Only a screenshot of the provider's home page"], correct: 1, explanation: "The audit guidance calls for data-sharing records and evidence that privacy controls are in place. Documenting the purpose, destination, safeguards, and accountable approvals makes the flow reviewable." },
    { module: "Purpose limitation", topic: "Research reuse request", text: "A regional team wants to send identifiable programme data to an overseas research partner for a new analysis. What should happen before the transfer?", options: ["Confirm the new purpose is authorised, assess whether the data can be anonymised or minimised, and complete the required sharing review", "Reuse the data because it was already collected once", "Send the whole database because research teams may need it later", "Let an individual staff member decide without a recorded review"], correct: 0, explanation: "A new analysis is a new use to assess. The approved materials emphasise purpose limitation, data minimisation, anonymisation where possible, and documented review before external sharing." }
  ]
});

quizCatalog.push({
  number: 123,
  slug: "advanced-notice-quality-review",
  shortTitle: "Advanced Notice Quality Review",
  pageTitle: "DPDP Quiz 123 - Advanced Notice Quality Review",
  eyebrow: "DPDP Quiz 123 | Advanced Notice Quality Review",
  heroTitle: "Notice Quality Review: Specific, Understandable, Accountable",
  heroIntro: "Five advanced review decisions for making a beneficiary notice specific, understandable, evidenced, and ready for real field use.",
  cardDescription: "Five advanced notice-review scenarios on clear purposes, understandable language, proof of delivery, legacy data, and rights routing.",
  audience: "Programme leads, implementors, compliance reviewers, and platform owners",
  focus: "Notice specificity, language testing, evidence, legacy-data notice, and rights contact routes",
  resultSummary: "This set reinforces that a notice is operational evidence: it must be clear before collection, usable by the person, and supported by a reliable record.",
  topics: [{ label: "Difficulty", text: "Advanced notice-quality review" }, { label: "Lifecycle stage", text: "Design, collection, and legacy-data remediation" }, { label: "Source", text: "Approved consent-templates.md, learning-modules.md, and Excel Quiz 1–3 notice seeds" }],
  questions: [
    { module: "Purpose wording", topic: "Generic programme language", text: "During a quality review, a notice says personal data is collected 'for programme purposes.' What change is most important?", options: ["Replace it with the actual service, follow-up, or reporting purpose in plain language", "Keep it because broad wording covers future activities", "Remove the purpose entirely to shorten the notice", "Add a legal disclaimer instead of describing the use"], correct: 0, explanation: "The approved templates require the specific programme purpose to be stated. General wording does not help a person understand why their information is needed." },
    { module: "Comprehension", topic: "Local-language field test", text: "A Hindi notice has been translated for a Jharkhand field programme. What is the strongest next quality check?", options: ["Ask a small group of intended beneficiaries to explain the notice back in their own words", "Assume the translation is understood because it uses a local script", "Give the notice only after enrolment is finished", "Replace the notice with a staff-only checklist"], correct: 0, explanation: "The assessment workbook's notice guidance recommends testing comprehension with real beneficiaries. A translation should be understandable in practice, not merely available on paper." },
    { module: "Delivery evidence", topic: "Verifiable notice", text: "Which record best demonstrates that a notice was given before an enrolment conversation began?", options: ["A dated form, app record, register entry, or other traceable acknowledgement tied to the interaction", "A team member's memory at the end of the quarter", "A blank copy of the notice stored in a shared folder", "A donor presentation that describes the programme"], correct: 0, explanation: "The approved assessment material treats a signed form, app record, tick box, or register entry as evidence that notice was delivered. The record should connect to the actual collection interaction." },
    { module: "Legacy data", topic: "Earlier collection", text: "A project discovers beneficiary data collected before the current Rules rollout but still actively used for follow-up. What should its review plan include?", options: ["Giving or planning the required notice for the continuing use and documenting the remediation", "Ignoring the records because they pre-date the rollout", "Deleting the audit trail while keeping the data", "Sending the dataset to another partner for safekeeping"], correct: 0, explanation: "The notice assessment material expressly asks whether notice has been given or planned for information collected before the Rules. Continuing use calls for a documented remediation approach." },
    { module: "Rights routing", topic: "Actionable help channel", text: "A draft notice explains the collection purpose well but only says 'contact the office for questions.' What critical improvement is needed?", options: ["Name a usable contact or mechanism for withdrawal and rights requests, including escalation information", "Add a longer organisation history", "State that signed consent cannot be changed", "Move the sentence into a separate staff manual"], correct: 0, explanation: "The approved notice guidance requires people to know where to seek help, withdraw consent, and request access, correction, or erasure, with the relevant complaint route explained." }
  ]
});

quizCatalog.push({
  number: 124,
  slug: "odk-offline-data-hygiene",
  shortTitle: "ODK Offline Data Hygiene",
  pageTitle: "DPDP Quiz 124 - ODK Offline Data Hygiene",
  eyebrow: "DPDP Quiz 124 | ODK Offline Data Hygiene",
  heroTitle: "ODK Offline Data: Minimise, Sync, Protect",
  heroIntro: "Five field-operations decisions on collecting only what is needed, protecting offline forms, synchronising safely, and retiring unnecessary sensitive fields.",
  cardDescription: "Five ODK field-data scenarios on minimum collection, encrypted devices, safe sync, local-copy cleanup, and form-version control.",
  audience: "Field implementors, ODK form owners, programme officers, and platform support teams",
  focus: "Data minimisation, device encryption, sync hygiene, access control, and sensitive-form retirement",
  resultSummary: "This set reinforces that offline collection needs deliberate safeguards from form design through successful sync and cleanup.",
  topics: [{ label: "Field setting", text: "ODK Collect and ODK Central operations" }, { label: "Lifecycle stage", text: "Collection, offline storage, synchronisation, and retirement" }, { label: "Source", text: "Approved data-audit-checklist.md and bilingual assessment workbook seed themes" }],
  questions: [
    { module: "Form design", topic: "Future-use field", text: "An ODK form designer proposes adding each beneficiary's alternate phone number because it might help a future project, although the current follow-up workflow does not use it. What is the best decision?", options: ["Leave the field out unless a defined current purpose requires it", "Make it mandatory so it is available for every future programme", "Collect it without showing it in the notice", "Ask enumerators to decide informally which households should provide it"], correct: 0, explanation: "The ODK checklist requires forms to collect only the minimum required fields. A speculative future use is not a reason to add personal data to the current form." },
    { module: "Device safeguards", topic: "New field tablet", text: "Before a newly issued tablet is used for offline ODK collection, which safeguard is most important to confirm?", options: ["Full-device encryption is enabled", "The home-screen wallpaper shows the programme logo", "All staff can use the same device PIN", "Forms are copied to a personal backup phone"], correct: 0, explanation: "The ODK-specific audit checklist calls for full device encryption on phones and tablets used for field collection. This helps protect forms if a device is lost or accessed without authorisation." },
    { module: "Successful sync", topic: "Local submissions", text: "An enumerator has confirmed that completed forms were successfully synchronised to ODK Central. What should the team’s controlled process address next?", options: ["Delete personal-data forms from the device according to the approved sync and cleanup process", "Keep every synced form on the device indefinitely for convenience", "Send copies of the forms to a personal email account", "Turn off the device lock because the forms are now backed up"], correct: 0, explanation: "The checklist asks whether forms containing personal data are deleted from devices after successful sync. A defined cleanup process reduces unnecessary local exposure while retaining approved central records." },
    { module: "Access control", topic: "Form manager request", text: "A volunteer asks for ODK Central form-management access so they can view submissions during a one-day event. What should the platform owner do?", options: ["Grant access only if the role is authorised and limited to the necessary task", "Share a supervisor's login for the event", "Export all submissions to the volunteer's personal drive", "Create a permanent administrator account for convenience"], correct: 0, explanation: "The ODK checklist requires submission access and form management to be restricted to authorised staff. Access should be based on a defined role and minimum necessary permissions." },
    { module: "Version control", topic: "Retired sensitive field", text: "A revised ODK form removes an unnecessary sensitive field, but the old version remains available for selection. What should happen?", options: ["Retire the old form version so it cannot continue collecting the unnecessary field", "Keep both versions active so enumerators can choose", "Hide the field label but continue storing the value", "Ask enumerators to remember not to use the older form"], correct: 0, explanation: "The approved checklist calls for old ODK form versions with sensitive fields to be retired. Technical version control is more reliable than relying on individual memory." }
  ]
});

quizCatalog.push({
  number: 125,
  slug: "amrit-access-assurance",
  shortTitle: "AMRIT Access Assurance",
  pageTitle: "DPDP Quiz 125 - AMRIT Access Assurance",
  eyebrow: "DPDP Quiz 125 | AMRIT Access Assurance",
  heroTitle: "AMRIT Access: Authorise, Protect, Review",
  heroIntro: "Five practical access-control decisions for protecting patient records in AMRIT through role limits, session discipline, evidence, and vendor accountability.",
  cardDescription: "Five AMRIT access scenarios on role-based visibility, inactive sessions, audit trails, ABHA-linked records, and vendor safeguards.",
  audience: "AMRIT owners, clinical teams, platform administrators, and privacy reviewers",
  focus: "Role-based access, session management, audit evidence, ABHA-linked record controls, and processor assurance",
  resultSummary: "This set reinforces that patient-data access must be limited, reviewable, and protected through both platform controls and accountable vendor arrangements.",
  topics: [{ label: "Platform", text: "AMRIT patient-data operations" }, { label: "Lifecycle stage", text: "Access, use, monitoring, and review" }, { label: "Source", text: "Approved data-audit-checklist.md and bilingual assessment workbook access-control seed themes" }],
  questions: [
    { module: "Role-based visibility", topic: "Reception desk request", text: "A reception worker asks for access to all AMRIT patient records so they can assist any clinic when it is busy. What should the platform owner do?", options: ["Limit access to the worker's authorised role and only the records needed for their duties", "Grant broad access because busy periods are unpredictable", "Share a clinician's account for the day", "Export all patient records to a shared spreadsheet"], correct: 0, explanation: "The AMRIT checklist requires patient data to be visible only to treating clinicians and authorised roles. Access should be role-based and limited to what is needed." },
    { module: "Session management", topic: "Unattended terminal", text: "A clinician leaves an AMRIT terminal open while stepping away from a consultation area. Which control best reduces the exposure?", options: ["Automatic session timeout after inactivity, with users signing in again when needed", "Keeping the session open so the next user can continue", "Posting the password near the terminal", "Turning off the screen lock during clinic hours"], correct: 0, explanation: "The AMRIT-specific checklist asks whether sessions time out after inactivity. This reduces the chance that an unattended terminal exposes patient records." },
    { module: "Audit evidence", topic: "Record-access concern", text: "A supervisor receives a concern that a patient record may have been viewed without a work reason. What evidence should be checked first?", options: ["The access log or audit trail for the patient record", "The clinic's monthly attendance sheet", "The patient’s programme eligibility score", "A staff member's personal recollection alone"], correct: 0, explanation: "The checklist calls for access logs for patient records to be enabled and retained. An audit trail provides the evidence needed to review who accessed a record and when." },
    { module: "ABHA linkage", topic: "New analytics view", text: "A product team proposes showing ABHA-linked records in a broad analytics view used by non-clinical staff. What is the most appropriate safeguard?", options: ["Apply separate, role-based access controls before exposing ABHA-linked records", "Make the view public because it is an internal dashboard", "Remove only the patient name and keep all other identifiers unrestricted", "Let each analyst decide whether access is necessary"], correct: 0, explanation: "The AMRIT checklist specifically asks whether ABHA-linked records are access-controlled separately. Broad analytics access should not bypass that control." },
    { module: "Vendor assurance", topic: "Support renewal", text: "Before renewing AMRIT vendor support that may involve patient-data access, what should the organisation confirm?", options: ["A written agreement requires the vendor to meet equivalent DPDP security safeguards", "The vendor has a polished presentation template", "The vendor can retain every support export indefinitely", "Support engineers may use any personal device"], correct: 0, explanation: "The approved checklist asks whether the AMRIT vendor or NIC has a written agreement covering DPDP security safeguards. Processor safeguards need to be explicit and accountable." }
  ]
});

quizCatalog.push({
  number: 126,
  slug: "grievance-resolution-practice",
  shortTitle: "Grievance Resolution Practice",
  pageTitle: "DPDP Quiz 126 - Grievance Resolution Practice",
  eyebrow: "DPDP Quiz 126 | Grievance Resolution Practice",
  heroTitle: "Grievance Resolution: Receive, Route, Respond",
  heroIntro: "Five applied decisions for turning a beneficiary complaint into a clear, evidenced, and timely DPDP grievance response.",
  cardDescription: "Five grievance-handling scenarios on published channels, request routing, response evidence, the 90-day window, and escalation after an internal resolution attempt.",
  audience: "Programme officers, grievance owners, implementors, and privacy coordinators",
  focus: "Published grievance channels, accountable routing, response records, timing, and escalation",
  resultSummary: "This set reinforces that a grievance mechanism must be usable in practice: teams need a clear route, an accountable response, and a record of what was resolved.",
  topics: [{ label: "Obligation area", text: "Grievance redressal under Section 8(10) and Rule 14(3)" }, { label: "Lifecycle stage", text: "Complaint intake, resolution, response, and escalation" }, { label: "Source", text: "Approved act-and-rules-summary.md and learning-modules.md" }],
  questions: [
    { module: "Grievance mechanism", topic: "Public route", text: "A beneficiary asks where to raise a DPDP complaint, but the programme website has no grievance contact or process. What should the organisation put in place?", options: ["A published grievance redressal mechanism on its website or app", "A private staff chat that beneficiaries cannot access", "A promise to explain the route only after a complaint is received", "A single annual grievance meeting"], correct: 0, explanation: "The approved Act-and-Rules summary says every Data Fiduciary must publish a grievance redressal mechanism on its website or app so people have a usable route to raise concerns." },
    { module: "Rights handling", topic: "Wrong-team receipt", text: "A field implementor receives a complaint that a beneficiary's mobile number is incorrect in the programme system. What is the best first operational response?", options: ["Record the request and route it through the defined correction or grievance process", "Tell the beneficiary to return only when the annual audit starts", "Edit unrelated records until the correct number is found", "Delete the entire beneficiary profile without checking the request"], correct: 0, explanation: "The learning material links correction and grievance rights to an operational routing process. Intake should be recorded and passed to the accountable team rather than handled informally or ignored." },
    { module: "Response timing", topic: "Open complaint", text: "A complaint about an unresolved access request has been open for 70 days. Which management action best matches the source guidance?", options: ["Prioritise a documented resolution and response before the maximum 90-day period expires", "Wait until the next financial year because the request is already old", "Close the complaint without replying because internal review is taking time", "Tell the beneficiary to contact the Board before any organisational response"], correct: 0, explanation: "The approved summary states that grievances must be responded to within a maximum of 90 days. An open case at day 70 needs active ownership and a timely documented response." },
    { module: "Resolution evidence", topic: "Verifiable closure", text: "Which record gives the strongest evidence that a data grievance was handled properly?", options: ["The complaint received, actions taken, decision, response sent, and closure date", "A verbal assurance that the team discussed the issue", "Only the name of the staff member who first heard the complaint", "A blank copy of the grievance form"], correct: 0, explanation: "Accountable handling needs a traceable record. Capturing the request, investigation or action, response, and closure makes the outcome reviewable and supports follow-through." },
    { module: "Escalation", topic: "After internal resolution", text: "After using the organisation's grievance process, a beneficiary remains dissatisfied with the response. What is the appropriate next step described in the approved learning material?", options: ["They may escalate to the Data Protection Board of India after exhausting the organisational grievance process", "They lose the right to raise the matter further", "The programme may erase the complaint record", "They must obtain a new consent form before seeking help"], correct: 0, explanation: "The learning modules explain that a Data Principal must first exhaust the organisation's grievance process and may then escalate an unresolved complaint to the Data Protection Board of India." }
  ]
});

quizCatalog.push({
  number: 127,
  slug: "jharkhand-consent-conversation",
  shortTitle: "Jharkhand Consent Conversation",
  pageTitle: "DPDP Quiz 127 - Jharkhand Consent Conversation",
  eyebrow: "DPDP Quiz 127 | Jharkhand Consent Conversation",
  heroTitle: "Jharkhand Consent Conversation: Explain, Choice, Record",
  heroIntro: "Five field-facing consent decisions that turn a notice into an understandable, voluntary and documented choice.",
  cardDescription: "Five Jharkhand field scenarios on language choice, specific purposes, separate media consent, refusal without service loss, and witnessed verbal-consent records.",
  audience: "Karuna Fellows, Gandhi Fellows, implementors, and programme leads",
  focus: "Plain-language notice, specific choices, voluntary consent, and consent evidence",
  resultSummary: "This set reinforces that good consent is a real conversation: explain the exact use, respect every choice, and keep evidence of what was agreed.",
  topics: [{ label: "Field setting", text: "Jharkhand beneficiary enrolment and community sessions" }, { label: "Obligation area", text: "Notice, consent, withdrawal, and consent records" }, { label: "Source", text: "Approved consent-templates.md, learning-modules.md, and bilingual Quiz 1-3 seed concepts" }],
  questions: [
    { module: "Notice language", topic: "Community meeting", text: "At a Jharkhand livelihood meeting, an implementor has an English enrolment notice but most participants prefer Hindi. Before asking for agreement, what is the best next step?", options: ["Explain the notice in a language participants understand and make the relevant version available", "Read the English notice faster so the meeting can finish", "Ask a participant to sign first and explain the purpose later", "Replace the notice with a general promise to keep data safe"], correct: 0, explanation: "The approved templates say notices should be available in English or an Eighth Schedule language and recommend Hindi or relevant regional-language versions for field programmes. A person needs an understandable explanation before making a choice." },
    { module: "Purpose clarity", topic: "Follow-up calls", text: "A field team collects a mobile number for nutrition-session reminders. Which explanation gives the beneficiary the clearest, purpose-specific choice?", options: ["We may contact you whenever useful", "We will use your mobile number to remind you about nutrition sessions in this programme", "Your number will be used for all future Foundation work", "We only need your number because the form has a space for it"], correct: 1, explanation: "The consent template requires the team to state the specific programme purpose. Naming the reminder use is clearer than broad future-use language." },
    { module: "Separate media choice", topic: "Community success story", text: "After completing enrolment, a fellow asks to record a beneficiary's video testimonial for a donor report. What should happen before recording?", options: ["Obtain consent that specifically describes the video and donor-report purpose", "Treat the enrolment consent as permission for every recording", "Record first because the beneficiary already receives services", "Ask only the local volunteer to approve the recording"], correct: 0, explanation: "Photography, video, and audio use has its own approved consent template. The purpose and intended use should be described specifically rather than assumed from an enrolment form." },
    { module: "Voluntary choice", topic: "Refusal", text: "A beneficiary agrees to programme enrolment but declines a photograph for social media. How should the team respond?", options: ["Respect the refusal and continue the programme service without using the photograph", "Explain that photographs are compulsory for receiving the service", "Take the photograph without a name so consent is unnecessary", "Ask another beneficiary to agree on the person's behalf"], correct: 0, explanation: "The media-consent template states that a person can say no and that this must not affect their services or benefits. A separate optional use cannot be made a condition of programme support." },
    { module: "Verbal consent record", topic: "Low-literacy enrolment", text: "A beneficiary chooses to give consent verbally after the notice is explained aloud. Which record most directly shows that the field process was completed properly?", options: ["The date and location, fields collected, purpose and language explained, exact response, field staff details, and witness details", "Only the beneficiary's first name because the explanation was spoken", "A blank paper marked verbal consent", "The field worker's memory of the discussion at month end"], correct: 0, explanation: "The verbal-consent template calls for the setting, data fields, purpose, language, response, staff and witness details. These records evidence that the notice was explained and the person actively agreed." }
  ]
});

quizCatalog.push({
  number: 128,
  slug: "advanced-retention-control-review",
  shortTitle: "Advanced Retention Control Review",
  pageTitle: "DPDP Quiz 128 - Advanced Retention Control Review",
  eyebrow: "DPDP Quiz 128 | Advanced Retention Control Review",
  heroTitle: "Retention Control Review: Decide, Notify, Evidence",
  heroIntro: "Five advanced audit decisions on defining retention, preparing automated erasure, retaining required logs, and proving lifecycle controls work in practice.",
  cardDescription: "Five advanced retention-control scenarios on documented schedules, 48-hour erasure notice, legal holds, audit-log retention, and evidence of deletion.",
  audience: "Platform owners, privacy reviewers, programme leads, and data-governance teams",
  focus: "Retention schedules, automated erasure, pre-erasure notice, required records, and audit evidence",
  resultSummary: "This set reinforces that retention is an operational control: define the period, notify before automated erasure, preserve what law requires, and keep evidence that the control ran.",
  topics: [{ label: "Difficulty", text: "Advanced lifecycle-control review" }, { label: "Lifecycle stage", text: "Retention, pre-erasure notification, deletion, and audit" }, { label: "Source", text: "Approved act-and-rules-summary.md, data-audit-checklist.md, and Excel Quiz 2 retention seed" }],
  questions: [
    { module: "Retention policy", topic: "Undefined case-record period", text: "An audit finds that a programme platform holds identifiable case records but its team cannot state when each category should be deleted or anonymised. What is the most important corrective action?", options: ["Create and apply a documented retention policy with defined periods and disposal actions for the relevant data categories", "Keep every record indefinitely until storage becomes expensive", "Ask each user to decide when to delete records", "Copy the records to another system so the issue is less visible"], correct: 0, explanation: "The audit checklist asks whether a documented retention policy exists for the platform. Retention decisions need defined periods and controlled deletion or anonymisation rather than ad hoc choices." },
    { module: "Automated erasure", topic: "Scheduled deletion job", text: "A platform's automated rule will erase an inactive beneficiary record tomorrow morning. Which step should be built into the process before the erasure runs?", options: ["Notify the Data Principal at least 48 hours before automated erasure", "Send the record to a personal email as a backup", "Erase it without notice because the rule is automatic", "Ask another team to publish a list of affected people"], correct: 0, explanation: "The approved summary and audit checklist require notice at least 48 hours before automated erasure. Automation does not remove the need for a usable pre-erasure notification step." },
    { module: "Retention exception", topic: "Required preservation", text: "A record has reached its normal retention end date, but a law requires the organisation to keep that category for a longer period. What should the lifecycle control do?", options: ["Retain it for the legally required period and document the basis instead of applying routine erasure", "Delete it immediately because every schedule must override law", "Share it broadly so others can decide", "Remove the audit trail while keeping the record"], correct: 0, explanation: "The source summary says data is erased when consent is withdrawn or the purpose is no longer served unless retention is required by law. The exception should be governed and documented, not handled informally." },
    { module: "Audit logs", topic: "Investigation evidence", text: "A system owner proposes deleting access and processing logs after three months to save space. Which requirement should guide the decision?", options: ["Keep logs related to personal-data processing for at least one year from the date of processing", "Delete all logs once a dashboard looks stable", "Keep only screenshots chosen by individual users", "Replace logs with a monthly verbal update"], correct: 0, explanation: "The approved Act-and-Rules summary sets a minimum one-year retention expectation for logs related to personal-data processing. Logs provide accountability and investigation evidence." },
    { module: "Control evidence", topic: "Deletion assurance", text: "A reviewer asks how the programme knows its automated retention control actually works. What evidence is strongest?", options: ["Scheduled-job records, deletion or anonymisation logs, exceptions, and periodic review evidence tied to the policy", "A general statement that the platform is privacy friendly", "A copy of an unrelated staff-training poster", "A promise that the vendor will remember to delete data"], correct: 0, explanation: "The audit checklist is evidence-focused: technical controls should enforce erasure and the organisation should be able to show the documented process has operated. Logs, exception records, and reviews make that assurance testable." }
  ]
});

quizCatalog.push({
  number: 129,
  slug: "beginner-beneficiary-rights-basics",
  shortTitle: "Beginner Beneficiary Rights Basics",
  pageTitle: "DPDP Quiz 129 - Beginner Beneficiary Rights Basics",
  eyebrow: "DPDP Quiz 129 | Beginner Beneficiary Rights Basics",
  heroTitle: "Beneficiary Rights Basics: Ask, Act, Respond",
  heroIntro: "Five beginner-friendly field scenarios on recognising a beneficiary request and moving it through a clear, respectful DPDP response process.",
  cardDescription: "Five beginner scenarios on access, correction, withdrawal, nomination, and grievance routing for beneficiary data requests.",
  audience: "Field teams, programme staff, new privacy coordinators, and beneficiary-support teams",
  focus: "Access, correction, consent withdrawal, nomination, and grievance routing",
  resultSummary: "This set reinforces that rights requests need a usable route, respectful intake, accountable follow-through, and a clear record of the outcome.",
  topics: [{ label: "Difficulty", text: "Beginner practical rights handling" }, { label: "Lifecycle stage", text: "Request intake, verification, action, and response" }, { label: "Source", text: "Approved act-and-rules-summary.md, consent-templates.md, and learning-modules.md" }],
  questions: [
    { module: "Access request", topic: "What data is held", text: "A beneficiary asks what personal information the programme holds about her and how it has been used. Which DPDP right is she seeking to use?", options: ["The right to obtain a summary of personal data and processing activities", "The right to make every staff member a system administrator", "The right to stop all programme services for other beneficiaries", "The right to receive another person's health record"], correct: 0, explanation: "The approved learning material describes a right to access a summary of the personal data being processed and related processing information. The request should be handled through the published rights route." },
    { module: "Correction", topic: "Changed phone number", text: "During a follow-up visit, a beneficiary says the mobile number in her programme record is wrong. What is the most appropriate field-team response?", options: ["Record and route the correction request through the defined process for verification and update", "Tell her that records can never be changed after enrolment", "Change unrelated beneficiaries' contact details until the number appears", "Ask her to post the correct number in a public group"], correct: 0, explanation: "The rights guidance includes correction and completion of inaccurate or incomplete personal data. A field team should use the accountable correction process rather than ignore the request or handle it insecurely." },
    { module: "Withdrawal", topic: "Optional reminders", text: "A beneficiary no longer wants health-session reminder messages that she previously agreed to receive. What should the programme make possible?", options: ["A withdrawal route that is as easy to use as the original consent route", "A rule that reminders continue until the programme ends", "A requirement to visit headquarters before making any request", "A request that she find another beneficiary to withdraw for her"], correct: 0, explanation: "The consent guidance says a person must be able to withdraw consent as easily as it was given. The team should make the route clear and act on the withdrawal for that consent-based purpose." },
    { module: "Nomination", topic: "Future incapacity", text: "A beneficiary wants to name her adult son to exercise her data rights if she becomes unable to do so herself. Which right addresses this request?", options: ["The right to nominate", "The right to publish all programme records", "The right to bypass identity checks", "The right to keep data forever"], correct: 0, explanation: "The approved learning module identifies the right to nominate another person to exercise Data Principal rights in the event of death or incapacity." },
    { module: "Grievance route", topic: "Unresolved request", text: "A beneficiary says her earlier correction request was not resolved. Before directing her elsewhere, what should the organisation provide?", options: ["A published grievance redressal mechanism that can receive and resolve the concern", "A private staff-only chat without beneficiary access", "A request to submit a fresh consent form", "A promise to consider the issue only at the next annual audit"], correct: 0, explanation: "The Act-and-Rules summary says every Data Fiduciary must publish a grievance redressal mechanism on its website or app. It gives the person a usable internal route before any escalation." }
  ]
});

quizCatalog.push({
  number: 130,
  slug: "advanced-breach-decision-sequence",
  shortTitle: "Advanced Breach Decision Sequence",
  pageTitle: "DPDP Quiz 130 - Advanced Breach Decision Sequence",
  eyebrow: "DPDP Quiz 130 | Advanced Breach Decision Sequence",
  heroTitle: "Advanced Breach Response: Preserve, Contain, Assess",
  heroIntro: "Five advanced scenarios on maintaining an evidence-led response when a possible personal-data breach is discovered.",
  cardDescription: "Five advanced breach-response scenarios on evidence preservation, containment, assessment, notifications, and prevention of recurrence.",
  audience: "IT, governance, programme leads, and privacy-response teams",
  focus: "Technical containment, evidence preservation, impact assessment, notification content, and remediation",
  resultSummary: "This set reinforces acting quickly without destroying evidence, while assessing impact and documenting a defensible response.",
  topics: [{ label: "Difficulty", text: "Advanced response judgement" }, { label: "Lifecycle stage", text: "Detection, containment, assessment, notification, and remediation" }, { label: "Source", text: "Approved breach-response-sop.md" }],
  questions: [
    { module: "Evidence preservation", topic: "Unusual database activity", text: "A monitoring alert shows unusual downloads from a programme database. Before the technical team changes the configuration, what should be preserved first?", options: ["Relevant logs and evidence such as screenshots or exports", "Only the names of the staff on duty", "A new marketing consent form", "The original alert should be deleted to prevent confusion"], correct: 0, explanation: "The breach SOP directs teams to preserve logs before taking action on a technical breach. Evidence is needed to understand what happened and support the response." },
    { module: "Containment", topic: "Compromised account", text: "An administrator account may have been compromised. Which combined immediate action best follows the approved SOP?", options: ["Disconnect the affected system from the network, preserve evidence, revoke compromised credentials, and alert IT/BIDA", "Wait for a completed investigation before alerting anyone", "Keep the account active so its activity continues to be visible", "Send all beneficiary records to a personal email for safekeeping"], correct: 0, explanation: "For a technical breach, the SOP calls for immediate containment, evidence preservation, credential revocation, and escalation to the IT/BIDA team." },
    { module: "Assessment", topic: "Scope of impact", text: "After a suspected cloud-storage compromise is contained, which question is most useful during the 2–4 hour assessment stage?", options: ["What personal data was accessible and approximately how many Data Principals were affected?", "Which team can publish a celebratory announcement first?", "How can the incident be removed from every internal record?", "Which unrelated system can be upgraded this quarter?"], correct: 0, explanation: "The SOP requires assessment of the data involved, affected people, likely harm, whether the breach is ongoing, timing, and likely cause." },
    { module: "Data Principal communication", topic: "Plain-language notice", text: "A breach communication is being drafted for affected beneficiaries. Which element belongs in that communication under the SOP?", options: ["A description of what happened, likely consequences, steps being taken, and a contact route", "A promise that no follow-up will ever be required", "The internal passwords of the response team", "A request that beneficiaries investigate the incident themselves"], correct: 0, explanation: "The SOP says affected people should receive a clear description, likely consequences, the steps being taken, and a way to seek information or help." },
    { module: "Remediation", topic: "Preventing recurrence", text: "The immediate incident response is complete. Which follow-up best demonstrates a proper post-breach approach?", options: ["Document lessons, implement corrective controls, and include remedial steps in the detailed report", "Delete the incident record once systems are running", "Treat the incident as closed because no complaint has arrived", "Reuse the compromised credentials to test whether they still work"], correct: 0, explanation: "The detailed report and post-breach process require mitigation and remedial steps to prevent recurrence, supported by documented evidence and lessons learned." }
  ]
});

quizCatalog.push({
  number: 131,
  slug: "gandhi-fellow-audio-consent",
  shortTitle: "Gandhi Fellow Audio Consent",
  pageTitle: "DPDP Quiz 131 - Gandhi Fellow Audio Consent",
  eyebrow: "DPDP Quiz 131 | Gandhi Fellow Audio Consent",
  heroTitle: "Gandhi Fellow Audio Consent: Explain, Agree, Delete",
  heroIntro: "Five field scenarios on seeking clear consent before recording community voices and handling recordings only for the stated purpose.",
  cardDescription: "Five field-ready scenarios on audio consent, clear purpose explanations, children's recordings, secure sharing, and deletion after use.",
  audience: "Gandhi Fellows, field teams, and community-mobilisation partners",
  focus: "Audio-recording consent, purpose limitation, children's data, sharing boundaries, and deletion",
  resultSummary: "This set reinforces that voice recordings are personal data: explain the purpose, honour refusal, use only the agreed channel, and delete after use.",
  topics: [{ label: "Role", text: "Gandhi Fellow field practice" }, { label: "Lifecycle stage", text: "Recording, use, sharing, and deletion" }, { label: "Source", text: "Approved consent-templates.md and role-guidance.md" }],
  questions: [
    { module: "Audio recording", topic: "Explaining before record", text: "At a village meeting, a Gandhi Fellow wants to record a participant's voice so she can prepare field notes later. What should she do before starting the recording?", options: ["Explain that the conversation will be recorded for notes and ask whether the participant agrees", "Start recording quietly because the meeting is about a public programme", "Record first and ask for permission only if the participant objects", "Ask another participant to agree on everyone's behalf"], correct: 0, explanation: "The role guidance treats a recorded conversation as processing personal data. The Fellow should explain the intended recording before it starts and respect the person's decision." },
    { module: "Purpose limitation", topic: "New use of an interview", text: "A voice interview was recorded with agreement for internal field notes. The communications team later asks to use a clip in a public campaign. What is the appropriate next step?", options: ["Seek consent for the public campaign use described specifically", "Share it because internal notes and public campaigns are both programme work", "Remove the speaker's name and publish without asking", "Send the clip to a WhatsApp group for a quick vote"], correct: 0, explanation: "Consent should be tied to a stated purpose. A recording agreed for internal notes should not be repurposed for a public campaign without a clear, specific further consent." },
    { module: "Children's recordings", topic: "School event testimonial", text: "A Gandhi Fellow wants to record an identifiable schoolchild describing a learning activity for a training video. Whose consent is needed before recording?", options: ["The child's parent or guardian", "Any teacher who is nearby", "Only the Fellow's supervisor", "No consent if the child speaks voluntarily"], correct: 0, explanation: "The approved photography/video/audio template requires a parent or guardian to consent where the subject is under 18. A child's willingness alone does not replace that consent." },
    { module: "Refusal", topic: "Participant says no", text: "After hearing why an interview would be recorded, a participant says she does not want an audio recording but is willing to speak off the record. What should the Fellow do?", options: ["Do not record and continue only in the non-recorded way the participant accepts", "Record anyway because the participant still agreed to talk", "Ask a colleague to record from another phone", "Tell her programme support depends on allowing the recording"], correct: 0, explanation: "Consent must be a genuine choice. The guidance says that if a person says no to recording, the Fellow should not record; services or participation should not be made conditional on an unnecessary recording." },
    { module: "Retention", topic: "Notes completed", text: "A Fellow has used an agreed voice recording to prepare the required field note and no longer needs the file. Which action best fits the field guidance?", options: ["Delete the recording once its stated purpose has been served", "Keep it indefinitely on the personal phone in case it is useful", "Forward it to all Fellows as an example", "Upload it to a public drive without the speaker's name"], correct: 0, explanation: "The Gandhi Fellow guidance directs deletion of a recording after it has served its purpose. Keeping or sharing it beyond that purpose creates avoidable privacy risk." }
  ]
});

quizCatalog.push({
  number: 132,
  slug: "implementor-grievance-routing",
  shortTitle: "Implementor Grievance Routing",
  pageTitle: "DPDP Quiz 132 - Implementor Grievance Routing",
  eyebrow: "DPDP Quiz 132 | Implementor Grievance Routing",
  heroTitle: "Implementor Grievance Routing: Listen, Log, Escalate",
  heroIntro: "Five applied scenarios on recognising a DPDP grievance, protecting confidentiality, and routing it through the published redressal process.",
  cardDescription: "Five practical questions on receiving privacy grievances, recording requests safely, escalation, response timing, and the route to the DPBI.",
  audience: "Implementors, programme officers, and frontline grievance-handling teams",
  focus: "Grievance channels, access and correction requests, confidential intake, escalation, and 90-day response handling",
  resultSummary: "This set reinforces a reliable first response: do not guess, do not expose records, log the request, and escalate it through the right channel.",
  topics: [{ label: "Role", text: "Implementor and programme grievance intake" }, { label: "Obligation area", text: "Data Principal rights and grievance redressal" }, { label: "Source", text: "Approved act-and-rules-summary.md and learning-modules.md" }],
  questions: [
    { module: "Grievance intake", topic: "First response", text: "At a Bihar enrolment desk, a beneficiary says her mobile number is wrong in programme records and asks for it to be corrected. What should the implementor do first?", options: ["Record the correction request and route it to the responsible programme process", "Change the number from memory without recording the request", "Tell her corrections are allowed only after a complaint to the DPBI", "Ask another beneficiary to confirm her number publicly"], correct: 0, explanation: "Correction is a Data Principal right. The learning module directs frontline staff to record the request, including its date and type, then escalate it through the programme process rather than improvising." },
    { module: "Confidentiality", topic: "Helpline caller", text: "A caller asks whether her name appears in a sensitive beneficiary list. The implementor cannot verify the caller's identity on that call. Which response is safest?", options: ["Acknowledge the request, avoid confirming any record on the call, and escalate it for secure handling", "Read out the list so the caller can check", "Confirm the record because the caller knows the district", "Ignore the call because only written requests count"], correct: 0, explanation: "The rights-handling scenario in the learning modules stresses that staff should not confirm sensitive records over an insecure interaction. They should log the request and route it safely." },
    { module: "Published channel", topic: "Finding the right route", text: "A beneficiary wants to complain that a previous correction request received no response. Which organisational control should already be publicly available?", options: ["A grievance redressal mechanism on the website or app", "A rule that all grievances must be sent to a staff member's personal WhatsApp", "A promise that only donors may complain", "A requirement to visit the DPBI before contacting the organisation"], correct: 0, explanation: "The approved Act-and-Rules summary says every Data Fiduciary must publish a grievance redressal mechanism. The Data Principal uses that route before escalating an unresolved grievance to the DPBI." },
    { module: "Response timing", topic: "Open grievance", text: "A logged DPDP grievance is still unresolved after internal review. What maximum response period does the approved summary set for the organisation?", options: ["90 days", "7 days", "30 minutes", "One calendar year"], correct: 0, explanation: "The summary states that grievances must receive a response within 90 days. A good intake record makes that deadline trackable and prevents a request from disappearing between teams." },
    { module: "Escalation", topic: "Erasure request with retention duty", text: "A participant asks an implementor to erase her records, but the team believes a government programme rule may require some records to be retained. What is the best action?", options: ["Log and escalate the request to determine what can be erased and what must lawfully be retained", "Promise immediate deletion of every record without checking", "Refuse the request without recording it", "Share the records with another team so they cannot be erased"], correct: 0, explanation: "Erasure applies when consent is withdrawn or the purpose ends, unless retention is required by law. Frontline staff should record and escalate the request so the responsible team can assess the retention obligation." }
  ]
});

// Source: approved data-audit-checklist.md, DHIS2-Specific Checklist.
quizCatalog.push({
  number: 133,
  slug: "dhis2-assurance-evidence",
  shortTitle: "DHIS2 Assurance Evidence",
  pageTitle: "DPDP Quiz 133 - DHIS2 Assurance Evidence",
  eyebrow: "DPDP Quiz 133 | DHIS2 Assurance Evidence",
  heroTitle: "DHIS2 Assurance Evidence: Show the Safeguard Works",
  heroIntro: "Five advanced scenarios on turning DHIS2 security controls into clear, reviewable evidence using the approved platform audit checklist.",
  cardDescription: "Five advanced DHIS2 checks on role permissions, audit-log retention, API-token control, backup recovery evidence, and restricted exports.",
  audience: "DHIS2 platform owners, administrators, auditors, and programme data leads",
  focus: "RBAC, audit trails, token rotation, tested backups, and export controls",
  resultSummary: "This set reinforces that an assurance claim needs current, traceable evidence—not a policy statement alone.",
  topics: [{ label: "Platform", text: "DHIS2 programme data environment" }, { label: "Lifecycle stage", text: "Security assurance and audit review" }, { label: "Source", text: "Approved data-audit-checklist.md" }],
  questions: [
    { module: "RBAC review", topic: "Organisation-unit access", text: "During a DHIS2 access review, an administrator sees that a district user can open beneficiary records for districts outside her assigned programme area. What is the strongest corrective action?", options: ["Limit her role to the organisation units and data sets required for her work, then document the review", "Keep the access because district staff may need any record later", "Give every district user administrator access so permissions are consistent", "Remove the audit trail so the excess access is no longer visible"], correct: 0, explanation: "The DHIS2 checklist calls for an RBAC review of organisation-unit and data-set restrictions by role. Access should be limited to what the authorised person needs, with the review recorded." },
    { module: "Audit evidence", topic: "Retained logs", text: "A team says DHIS2 audit logging is enabled, but it cannot show any retained log exports from the previous year. For an assurance review, what is the key gap?", options: ["None; enabled logging alone proves the control permanently", "The team needs evidence that audit logs are exported and retained for at least one year", "Only beneficiary consent forms matter during an audit", "The logs should be deleted monthly to reduce storage"], correct: 1, explanation: "The approved DHIS2 checklist asks both whether the audit trail is enabled and whether audit logs are exported and retained for at least one year. A configuration claim without retained evidence is incomplete." },
    { module: "API security", topic: "Service-token handover", text: "A developer leaves a DHIS2 integration project, and the shared API token they used may still work. Which action best supports the checklist's API-access control?", options: ["Rotate or revoke the token, issue a controlled replacement if needed, and ensure API calls are logged", "Leave the token active because changing it could interrupt reports", "Email the token to every programme lead as a backup", "Convert the token into a public dashboard link"], correct: 0, explanation: "The checklist requires API keys or tokens to be rotated regularly and API calls to be logged. Departure or handover is a clear trigger to revoke or rotate a shared credential." },
    { module: "Backup readiness", topic: "Recovery proof", text: "A DHIS2 owner confirms that encrypted daily backups are running, but no one has attempted a restore. Which evidence would best close the remaining assurance gap?", options: ["A documented restore test showing the backup can be recovered successfully", "A larger backup storage quota", "A statement that backups have never failed before", "A copy of the production password in the backup folder"], correct: 0, explanation: "The general checklist asks whether backups are tested for restorability. A recorded restore test demonstrates that the team can recover data, rather than merely that backup jobs exist." },
    { module: "Export controls", topic: "CSV request", text: "A programme lead asks for a full beneficiary-level DHIS2 CSV to prepare a routine presentation. What should the platform owner check before allowing the export?", options: ["Whether the requester has an authorised role and whether an aggregated report can meet the stated need", "Whether the file can be sent through personal email quickly", "Whether all staff in the programme want a copy", "Whether the export contains more than one district"], correct: 0, explanation: "The checklist says data export to CSV or Excel should be restricted to authorised roles. It also supports minimising use of identifiable data, so an aggregated report should be preferred when it meets the purpose." }
  ]
});

// Source: approved consent-templates.md, role-guidance.md, and data-audit-checklist.md.
quizCatalog.push({
  number: 134,
  slug: "bihar-partner-sharing-gate",
  shortTitle: "Bihar Partner Sharing Gate",
  pageTitle: "DPDP Quiz 134 - Bihar Partner Sharing Gate",
  eyebrow: "DPDP Quiz 134 | Bihar Partner Sharing Gate",
  heroTitle: "Bihar Partner Sharing Gate: Check Purpose Before Sending",
  heroIntro: "Five field-to-partner scenarios on deciding whether a proposed data share is covered, minimal, authorised, and safely evidenced before it leaves the programme team.",
  cardDescription: "Five Bihar field-sharing scenarios on consent scope, minimum necessary data, authorised access, secure transfers, and recorded approvals.",
  audience: "Programme officers, field implementors, data leads, and partner managers",
  focus: "Purpose limitation, consent scope, data minimisation, authorised sharing, and evidence of review",
  resultSummary: "This set reinforces a simple sharing gate: confirm the purpose and authority, reduce the data, use an approved route, and retain evidence of the decision.",
  topics: [{ label: "Field setting", text: "Bihar programme-to-partner coordination" }, { label: "Lifecycle stage", text: "Sharing and disclosure decision" }, { label: "Source", text: "Approved consent templates, role guidance, and audit checklist" }],
  questions: [
    { module: "Consent scope", topic: "New partner request", text: "A Bihar programme team collected beneficiary contact details for follow-up visits. A new implementation partner asks for the full contact list to invite people to its separate training. What should the programme officer check first?", options: ["Whether the original notice or consent covers this partner and stated purpose", "Whether the partner can send invitations faster than the team", "Whether the file can be renamed before sharing", "Whether the list contains at least 100 names"], correct: 0, explanation: "The role guidance says teams should check whether the consent notice covered sharing with a partner. A new recipient or separate purpose should not be assumed to be covered simply because both activities are programme-related." },
    { module: "Data minimisation", topic: "Attendance coordination", text: "A partner only needs to confirm which villages will host a health session. Which share best follows the minimisation approach?", options: ["Village names and session dates, without beneficiary-level contact or health details", "Every beneficiary record so the partner can choose whom to contact", "A spreadsheet that includes Aadhaar numbers for convenience", "All historic survey responses from the district"], correct: 0, explanation: "The audit checklist asks whether systems collect only the minimum required fields. The same discipline supports sharing only what is necessary for the stated coordination task." },
    { module: "Authorised access", topic: "Shared-drive link", text: "A field coordinator proposes placing an identifiable beneficiary export in a public-link cloud folder so an approved partner can download it. What is the safer response?", options: ["Use an approved restricted-access sharing route and give access only to authorised recipients", "Keep the public link because the partner is trusted", "Post the file in a group chat so the link is easy to find", "Remove the folder name and leave the public permissions unchanged"], correct: 0, explanation: "The approved audit guidance requires access to be restricted to authorised staff and secure handling controls to be used. A public link is not a suitable substitute for controlled recipient access." },
    { module: "Decision record", topic: "Partner handoff", text: "Before a programme sends an approved, identifiable dataset to a processor for the agreed activity, what evidence should be retained?", options: ["The purpose, authorised recipient, approval or consent basis, fields shared, and secure transfer record", "Only a verbal assurance that the processor will be careful", "A copy of every unrelated programme file", "No record, because the processor is already a partner"], correct: 0, explanation: "The source materials emphasise accountable processing, processor controls, and auditable data handling. Recording the basis, scope, recipient, and transfer decision makes the sharing review traceable." },
    { module: "Purpose change", topic: "Donor story request", text: "After receiving a monitoring dataset for internal programme review, a partner asks to reuse identifiable case details in a donor newsletter. What is the best next step?", options: ["Pause the new use and obtain specific permission if the original notice did not cover donor-publication use", "Allow it because the partner already received the dataset", "Publish the story if the beneficiary's village is not named", "Treat internal monitoring and public communications as the same purpose"], correct: 0, explanation: "Consent templates distinguish stated purposes, and the role guidance requires checking whether sharing or a new use is within the original notice. Public donor communications are a separate purpose that needs a clear lawful basis and, where needed, specific consent." }
  ]
});

// Source: approved data-audit-checklist.md and bilingual assessment workbook data-handling seed themes.
quizCatalog.push({
  number: 135,
  slug: "data-inventory-baseline",
  shortTitle: "Data Inventory Baseline",
  pageTitle: "DPDP Quiz 135 - Data Inventory Baseline",
  eyebrow: "DPDP Quiz 135 | Data Inventory Baseline",
  heroTitle: "Data Inventory Baseline: Map Before You Manage",
  heroIntro: "Five practical start-of-project decisions for making a reliable map of personal data before a team reviews consent, security, sharing, and retention.",
  cardDescription: "Five data-inventory scenarios on field dictionaries, storage mapping, ownership, external sharing, and making the inventory usable for review.",
  audience: "Platform owners, programme data leads, implementors, and audit teams",
  focus: "Data dictionaries, storage locations, processing ownership, sharing visibility, and evidence-based audit preparation",
  resultSummary: "This set reinforces that useful compliance work begins with an accurate, maintained picture of what personal data exists, where it is held, and who uses it.",
  topics: [{ label: "Lifecycle stage", text: "Project discovery and data-inventory baseline" }, { label: "Obligation area", text: "Audit readiness and accountable data mapping" }, { label: "Source", text: "Approved data-audit-checklist.md and bilingual assessment workbook data-handling seed themes" }],
  questions: [
    { module: "Field inventory", topic: "Unexplained column", text: "During a programme-system review, a team finds a column called 'household_ref' but no one can say whether it can identify a beneficiary or why it is collected. What is the best next step?", options: ["Document what the field contains, whether it is personal data, its purpose, and the accountable owner", "Leave it undocumented because the name is technical", "Copy the column into more spreadsheets so staff can investigate later", "Delete only the column heading without reviewing the data"], correct: 0, explanation: "The general audit checklist asks teams to know exactly what personal data a platform stores and to maintain a data dictionary or schema for its fields. An unexplained field needs a documented review, not an assumption." },
    { module: "Storage map", topic: "Hidden export location", text: "A dashboard owner lists the production database in the inventory but later learns that weekly identifiable exports are saved in a separate cloud folder. What should be corrected?", options: ["Add the cloud folder and the export flow to the inventory of all personal-data storage locations", "List only the production database because it is the official system", "Move the folder to a personal drive so it is outside the platform review", "Treat exports as non-personal data once they are in a spreadsheet"], correct: 0, explanation: "The audit checklist asks whether the organisation knows where all personal data is stored, including tables, files, and cloud buckets. A storage map must include working copies and exports that contain personal data." },
    { module: "Processing purpose", topic: "Duplicate collection", text: "Two teams collect the same beneficiary phone number in separate forms, but neither can explain which follow-up workflow needs it. Which inventory finding should trigger action?", options: ["The teams should record the stated purpose for each collection and review whether both collections are necessary", "They should keep both collections because duplicate records improve accuracy", "They should ask staff to collect an additional phone number as a backup", "They should remove the notice from both forms to simplify enrolment"], correct: 0, explanation: "The checklist links inventory work to knowing what data is held and the purpose of processing. Recording the purpose exposes unnecessary duplication and supports a minimisation review." },
    { module: "External sharing", topic: "Undocumented processor feed", text: "An audit discovers that an external SMS provider receives a nightly file of participant phone numbers, but the platform inventory does not mention the provider. What information must the inventory capture?", options: ["That data is shared externally, with which recipient, for what purpose, and under what approved arrangement", "Only the number of messages sent each night", "The provider's marketing brochure", "Nothing, because the provider does not own the programme"], correct: 0, explanation: "The general checklist specifically asks whether platform data is shared with an external party and whether a Data Processing Agreement is in place. The inventory should make that processing relationship visible for review." },
    { module: "Inventory maintenance", topic: "New mobile feature", text: "Before a mobile app release adds location capture to an existing beneficiary workflow, how should the data inventory be used?", options: ["Update the inventory and data dictionary before release to record the new field, purpose, storage, access, and retention implications", "Wait until the next annual audit because the feature is small", "Add the location only to a developer note that programme teams cannot see", "Collect the location first and decide its purpose after testing"], correct: 0, explanation: "A data inventory is an operational control, not a one-time form. Updating it before a new collection feature helps the team assess what is collected, why, where it is stored, and who should have access." }
  ]
});

// Source: approved role-guidance.md and data-audit-checklist.md.
quizCatalog.push({
  number: 136,
  slug: "developer-release-assurance",
  shortTitle: "Developer Release Assurance",
  pageTitle: "DPDP Quiz 136 - Developer Release Assurance",
  eyebrow: "DPDP Quiz 136 | Developer Release Assurance",
  heroTitle: "Developer Release Assurance: Build Privacy Checks Into Go-Live",
  heroIntro: "Five release-stage decisions for developers who need to turn DPDP controls into observable safeguards before a beneficiary-data feature reaches production.",
  cardDescription: "Five developer release checks on unnecessary fields, encrypted connections, access design, vendor safeguards, and recovery evidence.",
  audience: "Developers, platform owners, QA leads, and product teams",
  focus: "Data minimisation, encryption in transit, RBAC, processor safeguards, and tested recovery",
  resultSummary: "This set reinforces that a privacy-first release needs evidence of the minimum data, protected access, secure suppliers, and recoverable operations.",
  topics: [{ label: "Role", text: "Developer and platform-owner release decisions" }, { label: "Lifecycle stage", text: "Pre-production design and go-live assurance" }, { label: "Source", text: "Approved role guidance and data-audit checklist" }],
  questions: [
    { module: "Data minimisation", topic: "Convenience identifier", text: "A developer adds a mandatory alternate-phone field to a beneficiary appointment feature because it might help a future campaign, but the current service has no use for it. What should the release review require?", options: ["Remove the field or document a defined current purpose before release", "Keep it mandatory because future usefulness is enough", "Hide the field from the notice until the campaign begins", "Ask each tester whether they personally like the field"], correct: 0, explanation: "The developer guidance requires the team to identify the minimum personal data a feature needs. A field without a defined operational purpose should not be collected merely because it may be useful later." },
    { module: "Encryption in transit", topic: "New intake endpoint", text: "A new web form sends beneficiary details to the platform through an unencrypted HTTP endpoint during testing. Which control must be in place before it goes live?", options: ["Protect the transmission with HTTPS/TLS", "Keep HTTP if the page has a long privacy notice", "Encrypt only the exported spreadsheet after submission", "Rely on staff not to inspect the network"], correct: 0, explanation: "The audit checklist asks whether data is encrypted in transit using HTTPS/TLS. A notice or staff instruction does not replace a technical safeguard for data moving to the platform." },
    { module: "RBAC", topic: "Support-dashboard role", text: "A support-dashboard feature will show named beneficiary records, but the proposed role gives every logged-in programme employee the same view. What is the strongest release decision?", options: ["Define role-based access so only authorised people with a work need can see the records", "Launch broadly and remove access only after a complaint", "Replace every name with initials while leaving full records open", "Give all users an administrator role to simplify support"], correct: 0, explanation: "Both the developer card and audit checklist require RBAC: access should be limited to authorised people who need the data for their role. Broad convenience access is not an adequate control." },
    { module: "Processor safeguards", topic: "Hosted notification service", text: "A product team plans to use a new vendor to send programme reminders containing personal data. Before enabling the integration, what must the developer confirm with the accountable team?", options: ["That the processor arrangement includes appropriate security safeguards and approved handling of the data", "That the vendor's interface uses the same brand colours", "That the vendor promises to delete emails from its marketing list", "That one engineer can access the vendor account without review"], correct: 0, explanation: "The approved materials require vendor or Data Processor arrangements to include equivalent security safeguards. A technical integration should not bypass the accountable review of the processor relationship." },
    { module: "Recovery readiness", topic: "Release evidence", text: "A release checklist confirms that backups are scheduled for a new beneficiary service, but the team has never restored one. What should be completed before treating recovery readiness as evidenced?", options: ["Run and document a restore test that demonstrates the backup can be recovered", "Increase the backup frequency without attempting recovery", "Store the production password with the backups", "Assume a cloud vendor's general reputation proves restorability"], correct: 0, explanation: "The general audit checklist asks whether backups are tested for restorability. A documented restore test provides evidence that recovery works, rather than simply showing that a backup job exists." }
  ]
});

// Source: approved consent-templates.md, learning-modules.md, and bilingual assessment workbook child-data seed themes.
quizCatalog.push({
  number: 137,
  slug: "child-media-consent-decisions",
  shortTitle: "Child Media Consent Decisions",
  pageTitle: "DPDP Quiz 137 - Child Media Consent Decisions",
  eyebrow: "DPDP Quiz 137 | Child Media Consent Decisions",
  heroTitle: "Child Media Consent Decisions: Separate Care From Communications",
  heroIntro: "Five practical choices for field teams handling children's information, photographs, audio, and follow-up records without treating programme participation as permission for every use.",
  cardDescription: "Five child-data scenarios on parent or guardian consent, purpose-specific media use, service without pressure, safe records, and removal requests.",
  audience: "Karuna Fellows, Gandhi Fellows, programme officers, and communications teams",
  focus: "Children's data, parent or guardian consent, purpose-specific media permissions, rights handling, and safe field practice",
  resultSummary: "This set reinforces a clear boundary: health or programme activity does not automatically authorise a child's image, voice, or story for communications.",
  topics: [{ label: "Obligation area", text: "Children's data and purpose-specific media consent" }, { label: "Field setting", text: "Health camps and community programme visits" }, { label: "Source", text: "Approved consent templates, learning modules, and bilingual quiz seed themes" }],
  questions: [
    { module: "Child media", topic: "Camp photograph", text: "At a child-health camp, a team has a parent's agreement for the child's care record. The communications unit asks to photograph the child for a website story. What should happen before the photograph is taken?", options: ["Obtain parent or guardian consent that specifically describes the proposed website use", "Take the photograph because care-record agreement covers all programme activity", "Photograph the child without consent if no name appears in the caption", "Ask another beneficiary to approve the photograph"], correct: 0, explanation: "The approved media template treats photography or video as a separate, purpose-specific decision. Consent for care records does not automatically cover website communications, and a child's parent or guardian must provide the required consent." },
    { module: "No-pressure choice", topic: "Refused interview", text: "A guardian agrees to a child's nutrition assessment but declines a video interview for a donor report. How should the field team respond?", options: ["Continue the assessment and record that media consent was declined", "Withhold the assessment until the guardian accepts the interview", "Treat the refusal as permission to record audio only", "Ask the child to override the guardian's decision"], correct: 0, explanation: "The media-consent template says a person may say no without affecting services or benefits. The team should respect the separate refusal while continuing the agreed programme service." },
    { module: "Purpose description", topic: "Vague release form", text: "A proposed child-photo form says only that images may be used 'for awareness.' Which improvement is most aligned with the approved template?", options: ["State the concrete use, such as an internal report, donor report, website, or training material", "Keep the wording broad so it can cover future uses", "Remove the form because a verbal assurance is enough", "Ask staff to decide the purpose after publication"], correct: 0, explanation: "The template requires the proposed photograph, video, or audio purpose to be described specifically. Broad language does not give a guardian a meaningful basis for the decision." },
    { module: "Media withdrawal", topic: "Removal request", text: "A guardian later asks for a consented child's photograph to be removed from materials. What response best matches the approved media notice?", options: ["Route the request through the named contact and act on it through the established removal process", "Ignore it because the original consent can never change", "Delete the child's health record even though the request concerns a photograph", "Post the request in a public group for a quick decision"], correct: 0, explanation: "The media template tells people they can ask for their photograph or recording to be removed by contacting the stated person. The request needs controlled handling, not dismissal or unnecessary exposure of records." },
    { module: "Safe documentation", topic: "Consent record", text: "After a guardian gives consent for an audio clip to be used in staff training, which record best supports accountable handling?", options: ["A dated consent record identifying the guardian, child, stated training use, and relevant form or record ID", "A colleague's memory that the guardian seemed comfortable", "A message saying the clip is probably fine to use anywhere", "No record because the audio is not written data"], correct: 0, explanation: "The consent templates require the decision and relevant details to be documented. Recording the specific approved use and the linked consent record helps prevent the clip being repurposed casually." }
  ]
});

// Source: approved act-and-rules-summary.md, consent-templates.md, and data-audit-checklist.md.
quizCatalog.push({
  number: 138,
  slug: "programme-intake-assurance",
  shortTitle: "Programme Intake Assurance",
  pageTitle: "DPDP Quiz 138 - Programme Intake Assurance",
  eyebrow: "DPDP Quiz 138 | Programme Intake Assurance",
  heroTitle: "Programme Intake Assurance: Make Each Field Earn Its Place",
  heroIntro: "Five intermediate decisions for teams preparing an enrolment workflow that is specific, understandable, and accountable before personal data starts to flow.",
  cardDescription: "Five enrolment-quality checks on itemised notices, defined purposes, relevant-language access, consent evidence, and controlled sharing.",
  audience: "Programme officers, field implementors, enrolment teams, and platform owners",
  focus: "Notice design, purpose limitation, minimum collection, consent records, and sharing boundaries",
  resultSummary: "This set reinforces that a reliable intake workflow starts with an understandable, purpose-led notice and only the data the programme actually needs.",
  topics: [{ label: "Lifecycle stage", text: "Programme enrolment and intake design" }, { label: "Obligation area", text: "Rule 3 notice and consent practice" }, { label: "Source", text: "Approved DPDP summary, consent templates, and audit checklist" }],
  questions: [
    { module: "Itemised notice", topic: "New livelihood form", text: "A livelihood programme's enrolment form says it collects 'all details needed for support' but does not list the fields. Before the team starts collecting data, what should it change?", options: ["Itemise the actual personal-data fields that will be collected", "Keep the wording broad so staff can add any useful field later", "Ask beneficiaries to guess which fields may be needed", "List only the programme name because fields are an internal matter"], correct: 0, explanation: "The approved Rule 3 guidance and audit checklist require the notice to itemise the specific data items collected. A broad catch-all phrase does not give a person a clear view of what is being collected." },
    { module: "Purpose limitation", topic: "Optional family detail", text: "An enrolment team proposes collecting every household member's Aadhaar number because it could be useful for a future project, although the current service only needs the applicant's contact details and village. What is the best design decision?", options: ["Collect only the information needed for the defined current programme purpose", "Collect every number now because future projects may need it", "Collect the extra data but do not mention it in the notice", "Ask the field worker to decide household by household without a standard"], correct: 0, explanation: "The approved materials emphasise data minimisation and a specific purpose. Data should not be gathered just because it may become useful in an undefined future activity." },
    { module: "Accessible notice", topic: "Local-language enrolment", text: "A team will enrol people in a district where many participants are more comfortable in Hindi than English. Which preparation best matches the approved notice guidance?", options: ["Provide the notice in a relevant Indian language and explain it in clear, plain language", "Use English only because the digital form is in English", "Give staff a short verbal summary but no notice", "Translate only the signature line"], correct: 0, explanation: "The summary requires a notice in clear, plain language and makes it available in English and relevant scheduled Indian languages. A participant needs a meaningful explanation before consent-based collection." },
    { module: "Consent evidence", topic: "Completed intake", text: "After an eligible beneficiary agrees to enrol, what record is most useful for showing that the consent process occurred as designed?", options: ["A record with the date and the signature or verbal-consent details linked to the form or record ID", "A supervisor's informal statement that the team usually explains the programme", "Only a count of how many people were enrolled that day", "A blank copy of the form kept at the district office"], correct: 0, explanation: "The audit checklist calls for documented consent, including the date, signature or verbal record, and form ID. This creates evidence connected to the individual intake rather than a general assertion." },
    { module: "Sharing boundary", topic: "Partner reporting", text: "A programme notice says that identifiable enrolment information may be shared with the named State partner for programme reporting. A staff member later suggests posting the same spreadsheet in a public community group for transparency. What should the team do?", options: ["Do not post it publicly; keep sharing within the stated purpose and approved recipient boundary", "Post it because the programme already named one partner", "Post it after removing only the telephone-number column", "Let each beneficiary decide whether to forward the spreadsheet"], correct: 0, explanation: "The approved enrolment template distinguishes stated partner reporting from public or commercial use. Sharing should remain aligned to the communicated purpose and controlled recipient context." }
  ]
});

// Source: approved data-audit-checklist.md, consent-templates.md, learning-modules.md, and bilingual assessment workbook readiness seed themes.
quizCatalog.push({
  number: 139,
  slug: "bihar-mobile-collection-safeguards",
  shortTitle: "Bihar Mobile Collection Safeguards",
  pageTitle: "DPDP Quiz 139 - Bihar Mobile Collection Safeguards",
  eyebrow: "DPDP Quiz 139 | Bihar Mobile Collection Safeguards",
  heroTitle: "Bihar Mobile Collection: Secure the Field Workflow",
  heroIntro: "Five practical field decisions on collecting beneficiary information on mobile devices while protecting purpose, access, transmission, and follow-up records.",
  cardDescription: "Five Bihar field-collection scenarios on minimum fields, device locks, offline records, secure sync, and accountable corrections.",
  audience: "Field implementors, programme officers, mobile-data collectors, and supervisors",
  focus: "Minimum collection, mobile-device safeguards, offline data, secure transmission, and correction handling",
  resultSummary: "This set reinforces that a safe mobile workflow is designed before collection: take only needed data, lock it down, synchronise securely, and route requests responsibly.",
  topics: [{ label: "Field setting", text: "Bihar mobile enrolment and follow-up visits" }, { label: "Lifecycle stage", text: "Collection, local storage, synchronisation, and correction" }, { label: "Source", text: "Approved audit checklist, consent templates, learning modules, and bilingual readiness seeds" }],
  questions: [
    { module: "Minimum collection", topic: "Household follow-up form", text: "A Bihar field team is configuring a mobile form for postnatal follow-up. The programme requires the mother's contact number and village, but a proposed field asks for every family member's occupation with no current use. What should the team do?", options: ["Remove the unrelated field unless a defined programme purpose requires it", "Keep it because extra information may help a future project", "Collect it but omit it from the notice", "Let each field worker decide whether to ask it"], correct: 0, explanation: "The approved guidance requires collection to be limited to the fields needed for the stated purpose. An undefined future use is not a reason to add personal data to a live form." },
    { module: "Mobile security", topic: "Shared collection phone", text: "A collector uses a shared Android phone for beneficiary visits and leaves the device unlocked between households. Which control best follows the approved field-data safeguards?", options: ["Use a strong device lock and restrict app access to authorised users", "Keep it unlocked so the next visit starts faster", "Write the beneficiary list on the phone case as a backup", "Share one account password with all village volunteers"], correct: 0, explanation: "The audit checklist calls for access controls and secure handling of personal data. A device lock and authorised-user access reduce exposure if a shared field device is misplaced or used by the wrong person." },
    { module: "Offline records", topic: "End-of-day sync", text: "A mobile form stores completed beneficiary records offline because network coverage is unavailable during visits. Once connectivity returns, what is the safest routine?", options: ["Synchronise through the approved secure system as soon as practical and avoid retaining unnecessary local copies", "Send screenshots of every record through a personal messaging app", "Leave the forms indefinitely on the phone because they may be useful", "Copy the records into a public spreadsheet before synchronising"], correct: 0, explanation: "The approved materials stress secure handling, authorised systems, and retention discipline. Offline collection should be followed by controlled synchronisation and review of local copies, not informal sharing or indefinite storage." },
    { module: "Secure transmission", topic: "Form sync endpoint", text: "During a test, a developer finds that the field app transmits enrolment responses through an unencrypted connection. What must be corrected before wider field use?", options: ["Configure HTTPS/TLS so personal data is encrypted in transit", "Rely on the device lock because transmission controls are separate", "Ask collectors to submit forms only during daylight", "Add a longer privacy notice while retaining the unencrypted connection"], correct: 0, explanation: "The approved audit checklist requires encryption in transit using HTTPS/TLS. Device controls and notices do not protect information while it travels between the mobile app and the platform." },
    { module: "Correction request", topic: "Wrong village entered", text: "At a follow-up visit, a beneficiary says the village entered in yesterday's mobile form is incorrect. What should the collector do?", options: ["Record the correction and route it through the approved verification and update process", "Edit a different household entry until the village looks correct", "Tell the beneficiary that submitted mobile forms can never be corrected", "Send the full form to a public group for confirmation"], correct: 0, explanation: "The learning modules direct frontline staff to record and escalate correction requests through the programme process. This supports the person's right to correction while keeping the record confidential and traceable." }
  ]
});

// Source: approved act-and-rules-summary.md, data-audit-checklist.md, and bilingual assessment workbook data-handling seed themes.
quizCatalog.push({
  number: 140,
  slug: "processor-assurance-review",
  shortTitle: "Processor Assurance Review",
  pageTitle: "DPDP Quiz 140 - Processor Assurance Review",
  eyebrow: "DPDP Quiz 140 | Processor Assurance Review",
  heroTitle: "Processor Assurance: Check the Relationship, Not Just the Tool",
  heroIntro: "Five advanced review decisions for teams using vendors or government platforms to process personal data on their behalf.",
  cardDescription: "Five processor-assurance scenarios on role clarity, written safeguards, authorised access, purpose limits, and audit evidence.",
  audience: "Programme leads, platform owners, procurement teams, and technical reviewers",
  focus: "Processor roles, security contracts, access controls, purpose limitation, and evidence",
  resultSummary: "This set reinforces that an external platform or vendor needs clear instructions, documented safeguards, limited access, and accountable review.",
  topics: [{ label: "Obligation area", text: "Data Processor accountability and Rule 6 safeguards" }, { label: "Project stage", text: "Vendor onboarding and periodic assurance review" }, { label: "Source", text: "Approved DPDP summary, audit checklist, and bilingual data-handling seeds" }],
  questions: [
    { module: "Role clarity", topic: "Government platform support", text: "A team supports a government health programme and processes Nikshay records only under the programme's instructions. What should it document first for a readiness review?", options: ["Its role as a Data Processor and the governing processing arrangement", "That every staff member can decide new uses of the records", "That the records become public because the programme is governmental", "That no written record is needed while access is technical"], correct: 0, explanation: "The approved checklist says Piramal Foundation is likely a Data Processor for Nikshay data and asks for its role and written processing agreement to be formally documented." },
    { module: "Processor contract", topic: "New MIS vendor", text: "Before a vendor begins hosting a beneficiary MIS, which contract feature is specifically required by the approved guidance?", options: ["Provisions requiring the Data Processor to maintain equivalent security safeguards", "Permission for the vendor to reuse records for unrelated product research", "A promise that security logs will be deleted every month", "A clause giving all vendor employees administrator access"], correct: 0, explanation: "The DPDP summary and audit checklist require contractual provisions with Data Processors that require equivalent security safeguards." },
    { module: "Authorised access", topic: "Vendor support account", text: "A vendor asks for a single permanent administrator account shared by its whole support team so tickets can be resolved quickly. What is the strongest response?", options: ["Use restricted, authorised access instead of a broadly shared permanent account", "Approve it because vendor staff are automatically authorised", "Share the account password in a project group", "Give the account to every programme employee as well"], correct: 0, explanation: "The approved controls require access to computer resources to be limited to authorised people who need it. Convenience does not justify broad shared access." },
    { module: "Purpose limitation", topic: "Secondary vendor analytics", text: "An outsourced analytics firm receives beneficiary records to produce the contracted programme dashboard, then proposes using named records to train its own commercial model. What should the programme owner do?", options: ["Refuse the unrelated use unless it has an appropriate separate authorised basis and arrangement", "Allow it because the firm already has the data", "Allow it if the firm removes only the programme logo", "Ask the firm to make the decision without documentation"], correct: 0, explanation: "A processor processes on behalf of the Data Fiduciary for the agreed purpose. Existing access for a programme dashboard is not permission for an unrelated commercial use." },
    { module: "Assurance evidence", topic: "Quarterly review", text: "During a quarterly review of a hosted MIS, which evidence best shows that processor safeguards are operating rather than merely promised?", options: ["Reviewed access logs, restricted roles, and documented contract security requirements", "A verbal assurance that the vendor takes privacy seriously", "A list of every future feature the vendor hopes to build", "A public link to the entire beneficiary export"], correct: 0, explanation: "The approved audit checklist calls for access controls, logs that are enabled and reviewed, and a processor contract requiring equivalent security. These are concrete assurance checks." }
  ]
});

// Source: approved role-guidance.md, data-audit-checklist.md, and bilingual assessment workbook access-control seed themes.
quizCatalog.push({
  number: 141,
  slug: "access-offboarding-controls",
  shortTitle: "Access Offboarding Controls",
  pageTitle: "DPDP Quiz 141 - Access Offboarding Controls",
  eyebrow: "DPDP Quiz 141 | Access Offboarding Controls",
  heroTitle: "Access Offboarding: Remove Access Before It Becomes Exposure",
  heroIntro: "Five practical access-lifecycle decisions for programme and platform teams managing accounts, role changes, shared devices, and evidence of review.",
  cardDescription: "Five access-lifecycle scenarios on minimum permissions, role changes, MFA, shared devices, and review evidence.",
  audience: "Platform owners, programme managers, IT teams, and supervisors",
  focus: "Authorised access, timely offboarding, MFA, device controls, and audit evidence",
  resultSummary: "This set reinforces that access is a lifecycle control: grant only what is needed, review changes quickly, and retain evidence that protections work.",
  topics: [{ label: "Lifecycle stage", text: "Account provisioning, role change, and offboarding" }, { label: "Obligation area", text: "Reasonable security safeguards and access control" }, { label: "Source", text: "Approved role guidance, audit checklist, and bilingual access-control seeds" }],
  questions: [
    { module: "Role-based access", topic: "New district coordinator", text: "A new district coordinator needs to view follow-up records for two assigned blocks. The platform owner proposes granting statewide administrator access so setup is quicker. What should be done?", options: ["Give access limited to the assigned blocks and work tasks", "Grant statewide administrator access because the coordinator is trusted", "Share a former coordinator's account until a new role is created", "Export all records to the coordinator's personal drive"], correct: 0, explanation: "The approved guidance requires access to be limited to authorised people who need it for their role. Faster setup does not justify permissions beyond the assigned work." },
    { module: "Offboarding", topic: "Transferred field worker", text: "A field worker moves to a different programme and no longer needs the mobile-data collection account used in her prior district. What is the right access action?", options: ["Promptly remove or change the old access and record the review", "Leave the account active in case she returns later", "Keep the account but change only its display name", "Share the account password with the replacement worker"], correct: 0, explanation: "The audit checklist asks whether access is removed quickly when someone leaves or changes role. Retiring or adjusting access promptly reduces unnecessary exposure and creates a review trail." },
    { module: "Authentication", topic: "Dashboard login", text: "A dashboard holds identifiable beneficiary details. A manager says a username and short password are enough because staff work from the office. Which additional control best matches the readiness checklist?", options: ["Use a second login factor such as an OTP or authenticator step", "Print the password beside each workstation", "Allow one shared login for the whole office", "Ask staff to change the dashboard title each month"], correct: 0, explanation: "The bilingual readiness assessment identifies MFA as a second login step such as an OTP. Office location does not remove the need for stronger protection of personal-data systems." },
    { module: "Shared device", topic: "Tablet handover", text: "A programme tablet is handed from one survey collector to another at the end of a shift. Which handover practice is safest?", options: ["Lock the device and use separate authorised accounts rather than sharing credentials", "Keep it unlocked so the next collector can continue quickly", "Send the device PIN to the whole team chat", "Copy all local records to a personal phone before handover"], correct: 0, explanation: "The field and audit guidance calls for locked devices and authorised access. Separate accounts make access accountable and avoid turning a shared tablet into a shared identity." },
    { module: "Review evidence", topic: "Quarterly permissions check", text: "During a quarterly review, a supervisor confirms that former staff no longer appear in the programme system. What should the team retain as evidence of the control?", options: ["A dated access-review record showing the accounts checked and actions taken", "Only a verbal statement that the review happened", "A public spreadsheet listing former staff details", "Nothing, because inactive accounts are not personal-data controls"], correct: 0, explanation: "The approved audit materials emphasise reviewable access controls and records. A dated review record demonstrates that permissions were checked and any changes were handled responsibly." }
  ]
});

// Source: approved data-audit-checklist.md and role-guidance.md.
quizCatalog.push({
  number: 147,
  slug: "dhis2-export-review",
  shortTitle: "DHIS2 Export Review",
  pageTitle: "DPDP Quiz 147 - DHIS2 Export Review",
  eyebrow: "DPDP Quiz 147 | DHIS2 Export Review",
  heroTitle: "DHIS2 Export Review: Release Only What the Task Needs",
  heroIntro: "Five practical decisions for DHIS2 teams deciding when beneficiary-level information may be viewed, exported, shared, retained, or replaced with a safer aggregate.",
  cardDescription: "Five DHIS2 export decisions on authorised roles, aggregate alternatives, export logs, secure destinations, and retention review.",
  audience: "DHIS2 administrators, programme data leads, BI analysts, and reviewers",
  focus: "Authorised access, data minimisation, export controls, audit evidence, and retention discipline",
  resultSummary: "This set reinforces a simple export rule: verify the purpose and role, reduce the data, use a controlled destination, and leave a reviewable record.",
  topics: [{ label: "Platform", text: "DHIS2 programme data environment" }, { label: "Lifecycle stage", text: "Viewing, export, sharing, and retention" }, { label: "Source", text: "Approved data-audit checklist and role guidance" }],
  questions: [
    { module: "Purpose check", topic: "Monthly review", text: "A district manager asks for a DHIS2 file containing names, phone numbers, and case details to review monthly service coverage. The dashboard can produce block-level totals that answer the stated question. What should the administrator provide?", options: ["The block-level aggregate report, because it meets the stated review need without beneficiary-level data", "The full identifiable file because the manager requested it", "A public link to the complete export so the manager can choose fields", "An export with names replaced by initials but all other identifiers retained"], correct: 0, explanation: "The audit checklist says standard reports should be aggregated before they reach analysts where possible, and exports should be limited to authorised roles. When totals meet the purpose, an identifiable export is unnecessary." },
    { module: "Role verification", topic: "New analyst", text: "A newly assigned analyst says she needs a beneficiary-level DHIS2 CSV for a task, but her account has only aggregate-report access. What should happen before any export permission is changed?", options: ["Confirm the task, required fields, and authorised role through the established access review", "Give temporary administrator rights because she may need them later", "Ask a colleague to download the file through their account", "Email her another analyst's password for one day"], correct: 0, explanation: "The platform checklist requires beneficiary-level views and exports to be restricted to authorised roles. Access changes should be tied to a work need and reviewed rather than bypassed through shared credentials or broad privileges." },
    { module: "Export evidence", topic: "Download audit", text: "During a readiness review, the team can see who has permission to export DHIS2 data but cannot tell which files were actually downloaded. Which control should be strengthened?", options: ["Maintain and review export logs showing who downloaded what and when", "Allow exports only from a larger monitor", "Delete old user accounts without recording the change", "Ask each analyst to remember their downloads"], correct: 0, explanation: "The developer guidance calls for export logs showing who downloaded what and when, while the audit checklist requires access logs to be enabled and reviewed. Permission lists alone do not show actual export activity." },
    { module: "Controlled destination", topic: "Urgent presentation", text: "An authorised user exports a small, identifiable DHIS2 file for an approved case review and wants to send it to a colleague's personal email because the office drive is slow. What is the safest next step?", options: ["Use the approved restricted-access storage or transfer route instead of personal email", "Send it to personal email if the subject line says confidential", "Upload it to an open link that expires after a week", "Print it and leave it at reception for collection"], correct: 0, explanation: "The approved materials require controlled access to personal data and security safeguards for computer resources. A valid business purpose does not make an uncontrolled personal-email transfer appropriate." },
    { module: "Retention review", topic: "Old working copy", text: "A BI analyst finds a year-old beneficiary-level DHIS2 export in a project folder after the analysis has finished. What should the team check before keeping it?", options: ["Whether a current purpose or legal retention need still justifies the copy; otherwise erase it through the approved process", "Keep it indefinitely because it was once exported by an authorised user", "Copy it into more folders so it is easier to find", "Rename it as archive so no retention review is needed"], correct: 0, explanation: "The approved summary requires personal data to be erased when its purpose is no longer served, unless retention is required by law. An old working export needs a documented purpose-and-retention review rather than automatic indefinite storage." }
  ]
});

function renderQuizHtml(quiz) {
  const preparedQuiz = prepareQuizForRendering(quiz);
  const previousQuiz = quiz.number > 1
    ? quizCatalog.find((item) => item.number === quiz.number - 1)
    : null;
  const previousHref = previousQuiz ? `../${folderNameFor(previousQuiz)}/` : "../";
  const previousLabel = previousQuiz ? `Open Quiz ${String(previousQuiz.number).padStart(2, "0")}` : "Go to quiz hub";
  const questionsJson = JSON.stringify(preparedQuiz.questions, null, 6);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Privacy-friendly analytics by Plausible -->
  <script async src="https://plausible.io/js/pa-kNfkKRdjscYYRVvZBL_67.js"></script>
  <script>
    window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
    plausible.init()
  </script>
  <title>${escapeHtml(preparedQuiz.pageTitle)}</title>
  <style>
    :root {
      --teal: #E4572E;
      --teal-dark: #7A2410;
      --teal-light: #FDE6DF;
      --red-light: #FCEBEB;
      --red-dark: #501313;
      --amber-light: #FFF1EC;
      --amber-dark: #8A3420;
      --ink: #1f1f1f;
      --muted: #5c5c5c;
      --line: #e5d7d2;
      --bg: #ffffff;
      --card: #ffffff;
      --hero-base: #ffffff;
      --hero-accent: #fff4f0;
      --surface-soft: #fff7f4;
      --toolbar-bg: rgba(255, 255, 255, 0.96);
      --toolbar-border: rgba(228, 87, 46, 0.18);
      --toolbar-shadow: 0 10px 24px rgba(54, 54, 54, 0.08);
      --hero-text: #1f1f1f;
      --hero-muted: #4f4f4f;
      --button-solid: #e4572e;
      --button-solid-hover: #c94520;
      --button-text: #ffffff;
      --answer-bg: #ffffff;
      --answer-text: #1f1f1f;
      --feedback-text: #2f2f2f;
      --badge-bg: #fff0ea;
      --badge-text: #9d3418;
      --success: #1f8f4e;
      --success-dark: #106438;
      --success-light: #e8f7ee;
      --zoom: 1;
      --space-scale: 1;
      --panel-padding: calc(24px * var(--space-scale));
      --hero-padding: calc(28px * var(--space-scale));
      --topic-padding-y: calc(14px * var(--space-scale));
      --topic-padding-x: calc(16px * var(--space-scale));
      --button-padding-y: calc(14px * var(--space-scale));
      --button-padding-x: calc(22px * var(--space-scale));
      --answer-padding-y: calc(14px * var(--space-scale));
      --answer-padding-x: calc(16px * var(--space-scale));
      --body-size: clamp(16px, calc(16px * var(--zoom)), 19px);
      --small-size: clamp(13px, calc(13px * var(--zoom)), 14px);
      --hero-copy-size: clamp(16px, calc(17px * var(--zoom)), 20px);
      --title-size: clamp(30px, calc(34px * var(--zoom)), 42px);
      --question-size: clamp(23px, calc(25px * var(--zoom)), 31px);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      color: var(--ink);
      background: var(--bg);
      font-size: var(--body-size);
      line-height: 1.55;
    }
    .shell {
      max-width: 860px;
      margin: 0 auto;
      padding: 36px 20px 48px;
    }
    .toolbar {
      position: sticky;
      top: 12px;
      z-index: 20;
      display: flex;
      justify-content: center;
      margin: 0 auto 18px;
    }
    .toolbar-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 999px;
      background: var(--toolbar-bg);
      border: 1px solid var(--toolbar-border);
      box-shadow: var(--toolbar-shadow);
      backdrop-filter: blur(12px);
    }
    .toolbar-label {
      color: var(--muted);
      font-size: var(--small-size);
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      padding: 0 6px 0 4px;
    }
    .tool-btn {
      border: 1px solid var(--toolbar-border);
      background: var(--card);
      color: var(--ink);
      border-radius: 999px;
      padding: 11px 15px;
      min-width: 44px;
      font-size: var(--small-size);
      font-weight: 700;
      cursor: pointer;
    }
    .zoom-readout {
      min-width: 56px;
      text-align: center;
      color: var(--muted);
      font-size: var(--small-size);
      font-weight: 700;
    }
    .hero {
      background:
        radial-gradient(circle at top right, rgba(228, 87, 46, 0.08), transparent 30%),
        linear-gradient(180deg, var(--hero-base) 0%, var(--hero-accent) 100%);
      color: var(--hero-text);
      border-radius: 20px;
      padding: var(--hero-padding);
      box-shadow: 0 10px 30px rgba(20, 20, 20, 0.08);
      position: relative;
      overflow: hidden;
      border: 1px solid var(--toolbar-border);
    }
    .hero::after {
      content: "";
      position: absolute;
      inset: auto -110px -120px auto;
      width: 260px;
      height: 260px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 68%);
      pointer-events: none;
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      margin-bottom: 18px;
      position: relative;
      z-index: 1;
    }
    .brand-mark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 16px;
      border-radius: 16px;
      background: #ffffff;
      box-shadow: inset 0 0 0 1px rgba(228, 87, 46, 0.14);
    }
    .brand-mark img {
      display: block;
      width: min(100%, 220px);
      max-width: 220px;
      height: auto;
    }
    .eyebrow {
      font-size: var(--small-size);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--hero-muted);
      margin-bottom: 10px;
    }
    h1 {
      margin: 0 0 10px;
      font-size: var(--title-size);
      line-height: 1.1;
    }
    .hero p {
      margin: 0;
      font-size: var(--hero-copy-size);
      line-height: 1.6;
      max-width: 680px;
      color: var(--hero-muted);
    }
    .panel {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 18px;
      margin-top: 20px;
      padding: var(--panel-padding);
      box-shadow: 0 10px 24px rgba(20, 20, 20, 0.06);
    }
    .topics {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      margin-top: 18px;
    }
    .topic {
      border: 1px solid var(--line);
      border-radius: 14px;
      padding: var(--topic-padding-y) var(--topic-padding-x);
      background: var(--surface-soft);
    }
    .topic strong {
      display: inline-block;
      margin-bottom: 6px;
      color: var(--teal);
      font-size: var(--small-size);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .start {
      margin-top: 22px;
      background: var(--button-solid);
      color: var(--button-text);
      border: 0;
      border-radius: 999px;
      font-size: var(--body-size);
      font-weight: 700;
      padding: var(--button-padding-y) var(--button-padding-x);
      cursor: pointer;
      box-shadow: 0 10px 18px rgba(28, 18, 5, 0.14);
    }
    .status {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      font-size: var(--body-size);
      color: var(--muted);
      margin-bottom: 14px;
    }
    .pill {
      background: var(--surface-soft);
      color: var(--teal-dark);
      border-radius: 999px;
      padding: 6px 10px;
      font-size: var(--small-size);
      font-weight: 700;
    }
    .bar {
      width: 100%;
      height: 8px;
      background: #f3e3de;
      border-radius: 999px;
      overflow: hidden;
      margin-bottom: 22px;
    }
    .bar > div {
      height: 100%;
      background: linear-gradient(90deg, #c94520 0%, #ff7a59 100%);
      width: 0%;
      transition: width 0.25s ease;
    }
    .question {
      font-size: var(--question-size);
      line-height: 1.35;
      margin: 0 0 20px;
    }
    .answers {
      display: grid;
      gap: 12px;
    }
    .answer {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      width: 100%;
      border: 1px solid var(--line);
      border-radius: 16px;
      background: var(--answer-bg);
      color: var(--answer-text);
      padding: var(--answer-padding-y) var(--answer-padding-x);
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }
    .answer:hover,
    .answer:focus-visible,
    .tool-btn:hover,
    .tool-btn:focus-visible,
    .start:hover,
    .start:focus-visible,
    .next:hover,
    .next:focus-visible,
    .restart:hover,
    .restart:focus-visible,
    .hub-link:hover,
    .hub-link:focus-visible {
      outline: none;
      border-color: var(--teal);
      box-shadow: 0 0 0 3px rgba(228, 87, 46, 0.14);
    }
    .answer.correct {
      border-color: rgba(31, 143, 78, 0.4);
      background: var(--success-light);
    }
    .answer.wrong {
      border-color: rgba(164, 46, 46, 0.28);
      background: var(--red-light);
    }
    .answer.faded {
      opacity: 0.72;
    }
    .answer:disabled {
      cursor: default;
    }
    .badge {
      flex: 0 0 auto;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--badge-bg);
      color: var(--badge-text);
      font-size: var(--small-size);
      font-weight: 700;
      border: 1px solid rgba(228, 87, 46, 0.18);
    }
    .answer.correct .badge {
      background: #dff4e6;
      color: var(--success-dark);
      border-color: rgba(31, 143, 78, 0.24);
    }
    .feedback {
      margin-top: 18px;
      border-radius: 16px;
      padding: 18px 18px 20px;
      background: var(--success-light);
      color: var(--feedback-text);
      border: 1px solid rgba(31, 143, 78, 0.16);
      line-height: 1.65;
    }
    .feedback.wrong {
      background: var(--red-light);
      border-color: rgba(164, 46, 46, 0.18);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 18px;
    }
    .next,
    .restart,
    .hub-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      padding: 14px 22px;
      font: inherit;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid transparent;
    }
    .next {
      background: var(--button-solid);
      color: var(--button-text);
    }
    .restart {
      background: transparent;
      color: var(--teal-dark);
      border-color: rgba(228, 87, 46, 0.24);
    }
    .hub-link {
      background: var(--surface-soft);
      color: var(--teal-dark);
      border-color: rgba(228, 87, 46, 0.16);
    }
    .result-box {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 20px;
      padding: 22px;
      border-radius: 20px;
    }
    .score-circle {
      width: 92px;
      height: 92px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      text-align: center;
      font-weight: 700;
    }
    @media (max-width: 720px) {
      .shell {
        padding: 22px 16px 40px;
      }
      .toolbar-inner {
        justify-content: center;
      }
      .status,
      .result-box {
        grid-template-columns: 1fr;
      }
      .result-box {
        justify-items: start;
      }
      .actions > * {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="toolbar" aria-label="Reading controls">
      <div class="toolbar-inner">
        <span class="toolbar-label">View</span>
        <button class="tool-btn" id="zoomOutBtn" type="button" aria-label="Zoom out">A-</button>
        <span class="zoom-readout" id="zoomReadout">100%</span>
        <button class="tool-btn" id="zoomInBtn" type="button" aria-label="Zoom in">A+</button>
      </div>
    </div>
    <div class="hero">
      <div class="brand-row">
        <div class="brand-mark">
          <img src="./PF_Logo.jpg" alt="Piramal Foundation logo">
        </div>
      </div>
      <p class="eyebrow">${escapeHtml(preparedQuiz.eyebrow)}</p>
      <h1>${escapeHtml(preparedQuiz.heroTitle)}</h1>
      <p>${escapeHtml(preparedQuiz.heroIntro)}</p>
      <div class="topics">
        ${preparedQuiz.topics.map((topic) => `<div class="topic"><strong>${escapeHtml(topic.label)}</strong>${escapeHtml(topic.text)}</div>`).join("")}
      </div>
      <button class="start" id="startBtn">Start quiz</button>
    </div>
    <div class="panel" id="app" hidden></div>
  </div>
  <script>
    const questions = ${questionsJson};
    const letters = ["A", "B", "C", "D"];
    const app = document.getElementById("app");
    const startBtn = document.getElementById("startBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomReadout = document.getElementById("zoomReadout");
    const ZOOM_KEY = "dpdpQuizZoom";
    const MIN_ZOOM = 0.96;
    const MAX_ZOOM = 1.18;
    const ZOOM_STEP = 0.06;

    const state = {
      started: false,
      current: 0,
      selected: null,
      answers: []
    };
    const quizTelemetryId = window.location.pathname.replace(/\\/+$/, "") || "/";

    const completionNav = {
      previousHref: "${previousHref}",
      previousLabel: "${previousLabel}",
      hubHref: "../"
    };

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function applyZoom(zoom) {
      const safeZoom = clamp(zoom, MIN_ZOOM, MAX_ZOOM);
      const root = document.documentElement;
      const spaceScale = safeZoom < 1 ? 0.9 + ((safeZoom - MIN_ZOOM) / (1 - MIN_ZOOM)) * 0.1 : 1 + ((safeZoom - 1) * 0.7);
      root.style.setProperty("--zoom", safeZoom.toFixed(2));
      root.style.setProperty("--space-scale", spaceScale.toFixed(2));
      zoomReadout.textContent = String(Math.round(safeZoom * 100)) + "%";
      localStorage.setItem(ZOOM_KEY, String(safeZoom));
    }

    function loadPreferences() {
      const savedZoom = Number(localStorage.getItem(ZOOM_KEY) || "1");
      applyZoom(Number.isFinite(savedZoom) ? savedZoom : 1);
    }

    function trackQuizCompleted(score) {
      if (typeof window.plausible !== "function") {
        return;
      }
      window.plausible("Quiz Completed", {
        props: {
          quiz: quizTelemetryId,
          score: String(score),
          total: String(questions.length)
        }
      });
    }

    function getResult(score) {
      if (score === 5) {
        return {
          label: "Perfect score",
          message: "You are reading the DPDP scenarios carefully and applying the guidance with confidence.",
          bg: "var(--teal-light)",
          color: "var(--teal-dark)",
          border: "var(--teal)"
        };
      }
      if (score >= 4) {
        return {
          label: "Excellent",
          message: "You have a strong grip on these DPDP choices. Another fresh set will help lock in the details.",
          bg: "var(--teal-light)",
          color: "var(--teal-dark)",
          border: "var(--teal)"
        };
      }
      if (score >= 3) {
        return {
          label: "Good progress",
          message: "The main ideas are there. One more round will sharpen the exact trigger points and exceptions.",
          bg: "#e7f0fb",
          color: "#123d6b",
          border: "#2d71c9"
        };
      }
      if (score >= 2) {
        return {
          label: "Keep going",
          message: "You are building momentum. Revisit the guidance and try another set to make the distinctions stick.",
          bg: "var(--amber-light)",
          color: "var(--amber-dark)",
          border: "#ba7517"
        };
      }
      return {
        label: "Just getting started",
        message: "A quick review of the DPDP learning notes will make the next attempt much easier.",
        bg: "var(--red-light)",
        color: "var(--red-dark)",
        border: "#cd4d4b"
      };
    }

    function escapeHtml(text) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function scrollWithToolbarOffset(targetTop) {
      const toolbarHeight = document.querySelector(".toolbar")?.offsetHeight || 0;
      const top = Math.max(0, targetTop - toolbarHeight - 16);
      window.scrollTo({ top, behavior: "smooth" });
    }

    function scrollElementToReadingPosition(element) {
      const rect = element.getBoundingClientRect();
      scrollWithToolbarOffset(window.scrollY + rect.top);
    }

    function renderIntro() {
      app.hidden = true;
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }

    function renderQuestion() {
      const q = questions[state.current];
      const answered = state.selected !== null;
      const progress = (state.current / questions.length) * 100;

      app.hidden = false;
      app.innerHTML = \`
        <div class="status">
          <div>Question \${state.current + 1} of \${questions.length}</div>
          <div class="pill">\${escapeHtml(q.module)} | \${escapeHtml(q.topic)}</div>
        </div>
        <div class="bar"><div style="width:\${progress}%"></div></div>
        <p class="question">\${escapeHtml(q.text)}</p>
        <div class="answers">
          \${q.options.map((option, i) => {
            let cls = "answer";
            if (answered) {
              if (i === q.correct) cls += " correct";
              else if (i === state.selected) cls += " wrong";
              else cls += " faded";
            }
            return \`<button class="\${cls}" data-option="\${i}" \${answered ? "disabled" : ""}>
              <span class="badge">\${letters[i]}</span>
              <span>\${escapeHtml(option)}</span>
            </button>\`;
          }).join("")}
        </div>
        \${answered ? \`
          <div class="feedback \${state.selected === q.correct ? "" : "wrong"}">
            <strong>\${state.selected === q.correct ? "Correct." : "Not quite."}</strong>
            \${escapeHtml(q.explanation)}
          </div>
          <div class="actions">
            <button class="next" id="nextBtn">\${state.current + 1 === questions.length ? "See results" : "Next question"}</button>
          </div>
        \` : ""}
      \`;

      app.querySelectorAll("[data-option]").forEach((btn) => {
        btn.addEventListener("click", () => selectAnswer(Number(btn.dataset.option)));
      });

      const nextBtn = document.getElementById("nextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (state.current + 1 === questions.length) renderResults();
          else {
            state.current += 1;
            state.selected = null;
            renderQuestion();
          }
        });

        requestAnimationFrame(() => {
          nextBtn.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }

      if (!answered) {
        requestAnimationFrame(() => {
          scrollElementToReadingPosition(app);
        });
      }
    }

    function selectAnswer(index) {
      const q = questions[state.current];
      if (state.selected !== null) return;
      state.selected = index;
      state.answers.push(index === q.correct);
      renderQuestion();
    }

    function renderResults() {
      const score = state.answers.filter(Boolean).length;
      const result = getResult(score);
      trackQuizCompleted(score);
      app.hidden = false;
      app.innerHTML = \`
        <div class="result-box" style="background:\${result.bg}; border:1px solid \${result.border}; color:\${result.color};">
          <div class="score-circle" style="background:white; border:2px solid \${result.border}; color:\${result.color};">
            <div style="font-size:30px;">\${score}</div>
            <div style="font-size:12px;">/ \${questions.length}</div>
          </div>
          <div>
            <div style="font-size:24px; font-weight:700; margin-bottom:6px;">\${result.label}</div>
            <div style="font-size:15px; line-height:1.6;">\${result.message}</div>
          </div>
        </div>
        <div style="font-size:var(--body-size); line-height:1.7; color:var(--ink); margin-top:18px;">
          ${escapeHtml(preparedQuiz.resultSummary)}
        </div>
        <div class="actions" style="justify-content:flex-start; margin-top:24px;">
          <a class="next" href="\${completionNav.previousHref}">\${completionNav.previousLabel}</a>
          <a class="hub-link" href="\${completionNav.hubHref}">Go to quiz hub</a>
          <button class="restart" id="restartBtn">Try again</button>
        </div>
      \`;
      document.getElementById("restartBtn").addEventListener("click", restart);
    }

    function restart() {
      state.started = false;
      state.current = 0;
      state.selected = null;
      state.answers = [];
      app.hidden = true;
    }

    startBtn.addEventListener("click", () => {
      state.started = true;
      state.current = 0;
      state.selected = null;
      state.answers = [];
      renderQuestion();
    });

    zoomOutBtn.addEventListener("click", () => {
      const currentZoom = Number(getComputedStyle(document.documentElement).getPropertyValue("--zoom")) || 1;
      applyZoom(currentZoom - ZOOM_STEP);
    });

    zoomInBtn.addEventListener("click", () => {
      const currentZoom = Number(getComputedStyle(document.documentElement).getPropertyValue("--zoom")) || 1;
      applyZoom(currentZoom + ZOOM_STEP);
    });

    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    loadPreferences();
    renderIntro();
  </script>
</body>
</html>`;
}

function withHrefPrefix(href, prefix = ".") {
  if (href.startsWith("./")) {
    return `${prefix}${href.slice(1)}`;
  }
  return href;
}

function renderCard(quiz, hrefPrefix = ".") {
  const folder = folderNameFor(quiz);
  return `      <article class="quiz-card">
        <div class="badge-row">
          <span class="badge">Daily Release</span>
          <span class="badge success">5 questions</span>
        </div>
        <h2>DPDP Quiz ${String(quiz.number).padStart(2, "0")} | ${escapeHtml(quiz.shortTitle)}</h2>
        <p>${escapeHtml(quiz.cardDescription)}</p>
        <div class="meta">
          <div>Audience: ${escapeHtml(quiz.audience)}</div>
          <div>Focus: ${escapeHtml(quiz.focus)}</div>
        </div>
        <a class="quiz-link" href="${withHrefPrefix(`./${folder}/`, hrefPrefix)}">Open Quiz ${String(quiz.number).padStart(2, "0")}</a>
      </article>`;
}

function replaceAll(text, replacements) {
  let next = text;
  for (const [from, to] of replacements) {
    next = next.replaceAll(from, to);
  }
  return next;
}

const ngoTextReplacements = [
  ["Piramal Foundation DPDP learning pack", "DPDP learning pack for NGOs in India"],
  ["all future Piramal Foundation uses of my data", "all future uses of my data by this organisation"],
  ["all future Piramal Foundation activity", "all future activity by this organisation"],
  ["Piramal Foundation website or social media", "organisation website or social media"],
  ["Piramal Foundation website", "organisation website"],
  ["Piramal Foundation uses", "uses by this organisation"],
  ["on Piramal Foundation's behalf", "on the organisation's behalf"],
  ["When any person in Piramal Foundation becomes aware of the breach", "When any person in the organisation becomes aware of the breach"],
  ["Piramal Foundation should", "the organisation should"],
  ["Piramal Foundation becomes", "the organisation becomes"],
  ["Piramal Foundation to stop", "the organisation to stop"],
  ["Piramal Foundation can map back", "the organisation can map back"],
  ["Piramal Foundation", "the organisation"],
  ["Karuna Fellows", "health outreach workers"],
  ["Karuna Fellow", "health outreach worker"],
  ["Gandhi Fellows", "field fellows"],
  ["Gandhi Fellow", "field fellow"],
  ["Program Officers", "programme officers"],
  ["Program Officer guidance", "programme officer guidance"],
  ["Program Officer", "programme officer"],
  ["Implementors", "implementors"],
  ["Implementor", "implementor"]
];

function genericizeValue(value) {
  if (typeof value === "string") {
    return replaceAll(value, ngoTextReplacements);
  }
  if (Array.isArray(value)) {
    return value.map(genericizeValue);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entryValue]) => [key, genericizeValue(entryValue)]));
  }
  return value;
}

function genericizeQuiz(quiz) {
  const prepared = genericizeValue(quiz);
  if (prepared.number === 1) {
    prepared.cardDescription = "Fresh field scenarios across health outreach workers, programme officers, developers, and BI analyst decisions, with Bihar and Jharkhand examples and no repeated wording from the earlier published quiz sets.";
    prepared.topics = prepared.topics.map((topic) => topic.label === "Role"
      ? { ...topic, text: "health outreach workers, programme officers, developers, and BI analyst decisions" }
      : topic);
  }
  return prepared;
}

function renderNgoQuizHtml(quiz) {
  const html = renderQuizHtml(genericizeQuiz(quiz));
  return html.replace(
    '<img src="./PF_Logo.jpg" alt="Piramal Foundation logo">',
    '<span style="font-weight:700; letter-spacing:0.08em; color:#7A2410; font-size:clamp(20px,2.4vw,28px);">DPDP Quiz</span>'
  );
}

function renderLegacyCard(card, hrefPrefix = ".") {
  return `      <article class="quiz-card">
        <div class="badge-row">
          <span class="badge">${escapeHtml(card.badge)}</span>
          <span class="badge success">${escapeHtml(card.count)}</span>
        </div>
        <h2>${escapeHtml(card.title)}</h2>
        <p>${escapeHtml(card.description)}</p>
        <div class="meta">
          <div>Audience: ${escapeHtml(card.audience)}</div>
          <div>Focus: ${escapeHtml(card.focus)}</div>
        </div>
        <a class="quiz-link" href="${withHrefPrefix(card.href, hrefPrefix)}">${escapeHtml(card.cta)}</a>
      </article>`;
}

function renderHubHtml(publishedDailyQuizzes) {
  const dailyCards = publishedDailyQuizzes
    .sort((a, b) => b.number - a.number)
    .map((quiz) => renderCard(quiz))
    .join("\n");
  const legacyCards = legacyQuizzes.map((card) => renderLegacyCard(card)).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Piramal Foundation DPDP Quiz Hub</title>
  <style>
    :root {
      --brand: #e4572e;
      --brand-dark: #8a3420;
      --brand-soft: #fff2ec;
      --brand-soft-2: #fde6df;
      --ink: #1f1f1f;
      --muted: #5b5b5b;
      --line: #ead4cc;
      --bg: #ffffff;
      --card: #ffffff;
      --success: #1f8f4e;
      --shadow: 0 18px 40px rgba(122, 36, 16, 0.09);
      --toolbar-shadow: 0 10px 24px rgba(54, 54, 54, 0.08);
      --zoom: 1;
      --body-size: clamp(16px, calc(16px * var(--zoom)), 19px);
      --small-size: clamp(13px, calc(13px * var(--zoom)), 15px);
      --title-size: clamp(2rem, calc(2.2rem * var(--zoom)), 3rem);
      --card-title: clamp(1.25rem, calc(1.35rem * var(--zoom)), 1.75rem);
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      color: var(--ink);
      background:
        radial-gradient(circle at top right, rgba(228, 87, 46, 0.08), transparent 24%),
        linear-gradient(180deg, #fffdfc 0%, #ffffff 20%, #ffffff 100%);
      font-size: var(--body-size);
      line-height: 1.6;
    }
    .shell {
      max-width: 980px;
      margin: 0 auto;
      padding: 88px 20px 56px;
    }
    .toolbar {
      position: sticky;
      top: 12px;
      z-index: 20;
      display: flex;
      justify-content: center;
      margin: 0 auto 18px;
    }
    .toolbar-inner {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.96);
      border: 1px solid rgba(228, 87, 46, 0.18);
      box-shadow: var(--toolbar-shadow);
      backdrop-filter: blur(12px);
    }
    .toolbar-label,
    .zoom-readout {
      color: var(--muted);
      font-size: var(--small-size);
      font-weight: 700;
    }
    .tool-btn {
      border: 1px solid rgba(228, 87, 46, 0.22);
      background: var(--card);
      color: var(--ink);
      border-radius: 999px;
      padding: 11px 16px;
      min-width: 46px;
      font-size: var(--small-size);
      font-weight: 700;
      cursor: pointer;
    }
    .tool-btn:hover,
    .tool-btn:focus-visible,
    .quiz-link:hover,
    .quiz-link:focus-visible {
      outline: none;
      border-color: var(--brand);
      box-shadow: 0 0 0 3px rgba(228, 87, 46, 0.14);
    }
    .zoom-readout {
      min-width: 58px;
      text-align: center;
    }
    .hero,
    .quiz-card {
      border: 1px solid var(--line);
      border-radius: 28px;
      background: linear-gradient(180deg, #ffffff 0%, #fffaf7 100%);
      box-shadow: var(--shadow);
    }
    .hero {
      padding: 30px;
      margin-bottom: 26px;
    }
    .logo-wrap {
      display: inline-flex;
      align-items: center;
      padding: 12px 16px;
      border-radius: 20px;
      border: 1px solid var(--line);
      background: #ffffff;
      margin-bottom: 22px;
    }
    .logo-wrap img {
      display: block;
      max-width: min(320px, 72vw);
      height: auto;
    }
    .eyebrow {
      margin: 0 0 8px;
      color: var(--brand-dark);
      font-size: var(--small-size);
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    h1 {
      margin: 0 0 14px;
      font-size: var(--title-size);
      line-height: 1.12;
    }
    .hero p {
      margin: 0;
      max-width: 760px;
      color: #353535;
    }
    .hero-note {
      margin-top: 16px;
      padding: 14px 16px;
      border-left: 4px solid var(--brand);
      border-radius: 16px;
      background: var(--brand-soft);
      color: #3f312c;
    }
    .section-title {
      margin: 0 0 16px;
      font-size: clamp(1.35rem, calc(1.45rem * var(--zoom)), 1.8rem);
    }
    .quiz-list {
      display: grid;
      gap: 18px;
      margin-bottom: 28px;
    }
    .quiz-card {
      padding: 24px;
    }
    .badge-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 14px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 7px 12px;
      border-radius: 999px;
      background: var(--brand-soft);
      color: var(--brand-dark);
      font-size: var(--small-size);
      font-weight: 700;
    }
    .badge.success {
      background: #e8f7ee;
      color: var(--success);
    }
    .quiz-card h2 {
      margin: 0 0 10px;
      font-size: var(--card-title);
      line-height: 1.2;
    }
    .quiz-card p {
      margin: 0 0 18px;
      color: #3c3c3c;
    }
    .meta {
      display: grid;
      gap: 10px;
      margin: 0 0 20px;
      color: var(--muted);
      font-size: var(--small-size);
    }
    .quiz-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 14px 22px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: var(--brand);
      color: #ffffff;
      font-weight: 700;
      text-decoration: none;
    }
    .footer {
      margin-top: 28px;
      color: var(--muted);
      font-size: var(--small-size);
      text-align: center;
    }
    @media (max-width: 640px) {
      .shell {
        padding: 84px 16px 42px;
      }
      .hero,
      .quiz-card {
        border-radius: 22px;
        padding: 20px;
      }
      .toolbar-inner {
        justify-content: center;
      }
      .quiz-link {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="toolbar" aria-label="Reading controls">
      <div class="toolbar-inner">
        <span class="toolbar-label">View</span>
        <button class="tool-btn" id="zoomOutBtn" type="button" aria-label="Zoom out">A-</button>
        <span class="zoom-readout" id="zoomReadout">100%</span>
        <button class="tool-btn" id="zoomInBtn" type="button" aria-label="Zoom in">A+</button>
      </div>
    </div>
    <section class="hero">
      <div class="logo-wrap">
        <img src="./PF_Logo.jpg" alt="Piramal Foundation logo">
      </div>
      <p class="eyebrow">Digital Personal Data Protection</p>
      <h1>DPDP Quiz Hub</h1>
      <p>Choose a quiz below based on the audience, theme, and depth you want. The numbered daily releases follow a queued publish pattern, while the earlier sets remain available for onboarding and workshop use.</p>
      <div class="hero-note">Tip: The latest daily release appears first. Use the older beginner and mid-level sets for longer workshops, then use the five-question daily releases for regular reinforcement.</div>
    </section>

    <h2 class="section-title">Daily Quiz Releases</h2>
    <section class="quiz-list" aria-label="Daily quiz list">
${dailyCards}
    </section>

    <h2 class="section-title">Earlier Quiz Sets</h2>
    <section class="quiz-list" aria-label="Earlier quiz list">
${legacyCards}
    </section>

    <p class="footer">Hosted on GitHub Pages for simple sharing across Teams, browser, and training workflows.</p>
  </div>

  <script>
    (function () {
      const root = document.documentElement;
      const zoomReadout = document.getElementById("zoomReadout");
      const zoomInBtn = document.getElementById("zoomInBtn");
      const zoomOutBtn = document.getElementById("zoomOutBtn");
      let zoom = 1;

      function applyZoom() {
        root.style.setProperty("--zoom", zoom.toFixed(2));
        zoomReadout.textContent = Math.round(zoom * 100) + "%";
        zoomOutBtn.disabled = zoom <= 0.9;
        zoomInBtn.disabled = zoom >= 1.2;
      }

      zoomOutBtn.addEventListener("click", function () {
        zoom = Math.max(0.9, Math.round((zoom - 0.05) * 100) / 100);
        applyZoom();
      });

      zoomInBtn.addEventListener("click", function () {
        zoom = Math.min(1.2, Math.round((zoom + 0.05) * 100) / 100);
        applyZoom();
      });

      applyZoom();
    }());
  </script>
</body>
</html>`;
}

function renderNgoHubHtml(publishedDailyQuizzes) {
  const dailyCards = publishedDailyQuizzes
    .map(genericizeQuiz)
    .sort((a, b) => b.number - a.number)
    .map((quiz) => renderCard(quiz, ".."))
    .join("\n");
  const legacyCards = ngoLegacyQuizzes.map((card) => renderLegacyCard(card, "..")).join("\n");

  return renderHubHtml([])
    .replace("<title>Piramal Foundation DPDP Quiz Hub</title>", "<title>DPDP Quiz Hub for Indian NGOs</title>")
    .replace(
      '<img src="./PF_Logo.jpg" alt="Piramal Foundation logo">',
      '<span style="font-weight:700; letter-spacing:0.08em; color:#7A2410; font-size:clamp(20px,2.4vw,28px);">DPDP Quiz</span>'
    )
    .replace(
      '<p>Choose a quiz below based on the audience, theme, and depth you want. The numbered daily releases follow a queued publish pattern, while the earlier sets remain available for onboarding and workshop use.</p>',
      '<p>Choose a quiz below based on the audience, theme, and depth you want. The numbered daily releases follow a queued publish pattern, while the earlier sets remain available for onboarding and workshop use.</p>'
    )
    .replace(
      '<div class="hero-note">Tip: The latest daily release appears first. Use the older beginner and mid-level sets for longer workshops, then use the five-question daily releases for regular reinforcement.</div>',
      '<div class="hero-note">Tip: The latest daily release appears first. Use the older beginner and mid-level sets for longer workshops, then use the five-question daily releases for regular reinforcement.</div>'
    )
    .replace(/<section class="quiz-list" aria-label="Daily quiz list">[\s\S]*?<\/section>/, `<section class="quiz-list" aria-label="Daily quiz list">\n${dailyCards}\n    </section>`)
    .replace(/<section class="quiz-list" aria-label="Earlier quiz list">[\s\S]*?<\/section>/, `<section class="quiz-list" aria-label="Earlier quiz list">\n${legacyCards}\n    </section>`)
    .replace(
      '<h1>DPDP Quiz Hub</h1>',
      '<h1>NGO Quiz Hub</h1>'
    );
}

const ngoSectionCatalog = [
  {
    key: "quizzes",
    title: "Quizzes",
    href: "./quizzes/",
    badge: "Live now",
    description: "Browse the published NGO quizzes, including the daily release stream and the earlier workshop-ready sets.",
    note: "This section is updated by the existing quiz publish pipeline."
  },
  {
    key: "roles",
    title: "Roles",
    href: "./roles/",
    badge: "Foundation ready",
    description: "Role-specific DPDP guidance for field teams, programme leaders, developers, analysts, and NGO operations leads.",
    note: "This will become the quickest route for role-based onboarding."
  },
  {
    key: "scenarios",
    title: "Scenarios",
    href: "./scenarios/",
    badge: "Foundation ready",
    description: "Scenario labs for realistic NGO situations like consent refusal, child photos, lost devices, rights requests, and safe sharing.",
    note: "These pages will be built to guide judgment, not just test recall."
  },
  {
    key: "tools",
    title: "Tools",
    href: "./tools/",
    badge: "Foundation ready",
    description: "Decision trees, checklists, and self-assessments that teams can use during implementation and review.",
    note: "This section will house practical, repeatable digital aids."
  },
  {
    key: "about",
    title: "About",
    href: "./about/",
    badge: "Live now",
    description: "Understand the scope of this NGO DPDP learning site, how to use each section, and how it stays separate from PF-only surfaces.",
    note: "This page also sets expectations for future additions."
  }
];

const ngoRolePages = [
  {
    slug: "field-staff-fellows",
    title: "Field Staff and Fellows",
    summary: "A practical guide for people collecting information directly from community members during surveys, visits, events, and enrolment workflows.",
    audience: "Field staff, outreach workers, enumerators, mobilisation teams, and community fellows",
    keyFocus: "Plain-language notice, consent quality, photography and recording boundaries, and respectful rights handling",
    whatYouHandle: [
      "Household visits, beneficiary enrolment, mobilisation activities, field surveys, event registration, and informal data collection in villages or community settings.",
      "Personal data such as names, phone numbers, household details, health-related responses, and photographs or voice recordings."
    ],
    responsibilities: [
      "Explain what data you are collecting and why before you start.",
      "Allow people to refuse a question or the full interaction without pressure.",
      "Use the approved notice and consent flow rather than improvised explanations.",
      "Treat photos, videos, and voice recordings as personal data that need a clear purpose and consent.",
      "Log access, correction, deletion, or grievance requests instead of handling them casually."
    ],
    redFlags: [
      "A person says they do not want to share one field but staff continue anyway.",
      "A beneficiary is photographed because the moment feels useful for reporting.",
      "Field notes or lists are shared in WhatsApp groups for convenience.",
      "A rights request is brushed off with a verbal assurance instead of being recorded."
    ],
    safeDefaults: [
      "Use short, direct language: what is being collected, why, and how the person can ask questions later.",
      "If someone declines a question, continue only with the agreed parts.",
      "Ask separately before taking any photo, video, or audio.",
      "If unsure whether a use was covered, pause and escalate instead of guessing."
    ],
    escalateWhen: [
      "A beneficiary asks to access, correct, delete, or formally complain about their data.",
      "A device containing forms or lists is lost, stolen, or shared with the wrong person.",
      "A partner or government official asks for individual-level data outside the normal workflow.",
      "The interaction involves a child, distress, or sensitive health information and the purpose is not clearly direct care."
    ],
    practiceNext: [
      { label: "Use a scenario", href: "../../scenarios/beneficiary-refuses-one-field/" },
      { label: "Open a tool", href: "../../tools/can-we-collect-this-data/" }
    ]
  },
  {
    slug: "programme-officer",
    title: "Programme Officer",
    summary: "Guidance for the people who oversee enrolment, reporting, partner sharing, and the first escalation path for beneficiary data issues.",
    audience: "Programme officers, implementation leads, district coordinators, and NGO team supervisors",
    keyFocus: "Consent coverage, purpose limitation, partner sharing checks, rights workflow ownership, and calm escalation",
    whatYouHandle: [
      "Programme delivery decisions, MIS supervision, field-team guidance, donor or partner reporting, and operational escalation.",
      "The point where field activity, data collection, and formal accountability meet."
    ],
    responsibilities: [
      "Confirm the data being collected matches a defined programme purpose.",
      "Make sure notices and consent records are actually documented and not only assumed.",
      "Check whether partner or government sharing is within the original scope or supported by a lawful basis.",
      "Keep a named process for rights requests and grievances that can be resolved within 90 days.",
      "Escalate incidents early when a breach, complaint, or unusual sharing request appears."
    ],
    redFlags: [
      "A programme form keeps growing because teams want 'all useful details'.",
      "A donor or evaluator asks for row-level data and the team starts preparing it before checking coverage and agreements.",
      "No one can clearly say who handles correction or deletion requests.",
      "A beneficiary complaint is treated as a communication issue rather than a rights issue."
    ],
    safeDefaults: [
      "Ask whether the current purpose really needs each field being collected.",
      "Use aggregated or anonymised reporting whenever that still serves the need.",
      "Require a documented route for rights and grievance handling rather than informal follow-up.",
      "If sharing is not obviously covered, stop and check legal basis, contract, and notice scope first."
    ],
    escalateWhen: [
      "A rights request cannot be resolved from the normal workflow.",
      "A partner asks for individual-level data without a clear agreement or basis.",
      "A breach may have occurred, even if the exact impact is still unknown.",
      "A child-related, health-related, or cross-border sharing issue falls outside the routine programme process."
    ],
    practiceNext: [
      { label: "Use a scenario", href: "../../scenarios/child-photo-donor-deck/" },
      { label: "Open a tool", href: "../../tools/consent-notice-review-checklist/" }
    ]
  },
  {
    slug: "developer-product-builder",
    title: "Developer or Product Builder",
    summary: "A guide for system owners and builders who shape how personal data is stored, accessed, exported, and secured inside digital platforms.",
    audience: "Developers, product builders, platform owners, and technical administrators",
    keyFocus: "Data inventory, RBAC, logs, exports, backups, API tokens, and processor-aligned safeguards",
    whatYouHandle: [
      "Features, forms, APIs, dashboards, integrations, exports, backups, and admin access inside systems that process personal data.",
      "Technical controls that decide whether privacy commitments can actually be enforced."
    ],
    responsibilities: [
      "Know what personal data the system stores and where it lives.",
      "Restrict access and export rights to the minimum set of authorised roles.",
      "Retain logs for a minimum of one year and make them reviewable.",
      "Protect data in transit and at rest, including backups and offline devices.",
      "Ensure vendors or processors are contractually held to equivalent safeguards."
    ],
    redFlags: [
      "Everyone with a login can export beneficiary-level CSV files.",
      "Inactive accounts stay enabled because no one owns quarterly review.",
      "A shared token runs integrations for years without rotation or logging.",
      "Backups exist but are broadly accessible and not clearly protected."
    ],
    safeDefaults: [
      "Start reviews with a data dictionary, access map, and export map.",
      "Prefer aggregated or masked views for analysis unless row-level access is justified.",
      "Treat logs, backups, and API credentials as first-class controls, not afterthoughts.",
      "When a new integration or export is proposed, ask what personal data moves and who really needs it."
    ],
    escalateWhen: [
      "There is evidence of unusual access, data exfiltration, or credential compromise.",
      "A system change affects children's data, health data, or a sensitive government-linked workflow.",
      "A vendor-hosted platform lacks clear contractual security obligations.",
      "A feature requires broader access than the current role model supports safely."
    ],
    practiceNext: [
      { label: "Use a scenario", href: "../../scenarios/lost-phone-offline-forms/" },
      { label: "Open a tool", href: "../../tools/is-this-a-breach/" }
    ]
  }
];

const ngoToolPages = [
  {
    slug: "can-we-collect-this-data",
    title: "Decision Tree: Can We Collect This Data?",
    summary: "A quick decision aid for deciding whether a team should collect a specific data point in the first place.",
    audience: "Field teams, programme leads, and form designers",
    keyFocus: "Purpose limitation, minimisation, notice readiness, and special caution for children and sensitive contexts",
    whenToUse: "Use this before adding a new field to a form, asking for a document, taking a photo, or starting a new data-collection step.",
    steps: [
      "Step 1: Can you clearly state the specific programme purpose for this data point? If no, do not collect it yet.",
      "Step 2: Is this the minimum data needed for that purpose? If no, reduce the field list first.",
      "Step 3: Can the person be told in plain language what is being collected and why? If no, fix the notice before collecting.",
      "Step 4: Is the use covered by valid consent or a clearly applicable legitimate-use basis? If no, pause and resolve the legal basis.",
      "Step 5: If the data involves a child, health information, recordings, or identifiable photos, have you checked the added safeguards and boundaries? If no, escalate."
    ],
    outcomes: [
      "Proceed only when the purpose, minimum data set, notice, and legal basis are all clear.",
      "Use a safer alternative such as an aggregated answer, a narrower field, or no collection at all when the exact data point is not essential."
    ],
    relatedLinks: [
      { label: "Role guide", href: "../../roles/field-staff-fellows/" },
      { label: "Scenario", href: "../../scenarios/beneficiary-refuses-one-field/" }
    ]
  },
  {
    slug: "is-this-a-breach",
    title: "Decision Tree: Is This a Breach?",
    summary: "A fast triage tool for deciding whether an incident should be treated as a personal data breach and escalated immediately.",
    audience: "All NGO staff, especially field teams, programme officers, and technical owners",
    keyFocus: "Unauthorised access, wrong sharing, loss of devices, accidental disclosure, and early escalation",
    whenToUse: "Use this the moment a device is lost, a file is sent wrongly, a system account looks compromised, or personal data may have been seen by someone who should not have it.",
    steps: [
      "Step 1: Did personal data become unavailable, exposed, shared, changed, or accessed without authorisation? If yes, treat it as a breach candidate.",
      "Step 2: Was a device, spreadsheet, account, chat message, or printed list involved? If yes, assume evidence must be preserved and escalate.",
      "Step 3: Can you confirm the data stayed fully within authorised access and no confidentiality, integrity, or availability issue occurred? If no, keep treating it as a breach candidate.",
      "Step 4: Would delay make containment harder, such as remote wipe, access revocation, or wrong-recipient follow-up? If yes, act immediately and investigate in parallel."
    ],
    outcomes: [
      "If there is unauthorised access, wrong disclosure, loss, destruction, or unavailability affecting personal data, escalate as a breach immediately.",
      "When unsure, treat it as a breach first and refine the facts after containment starts."
    ],
    relatedLinks: [
      { label: "Checklist", href: "../../tools/breach-first-response-checklist/" },
      { label: "Scenario", href: "../../scenarios/lost-phone-offline-forms/" }
    ]
  },
  {
    slug: "breach-first-response-checklist",
    title: "Checklist: Breach First Response",
    summary: "A practical first-response checklist for the first hour and first six hours after discovering a likely breach.",
    audience: "Programme leads, IT or platform teams, and first discoverers of incidents",
    keyFocus: "Containment, evidence preservation, affected-data scoping, and fast escalation",
    whenToUse: "Use this as soon as a likely breach is discovered, especially for lost devices, wrong sharing, unauthorised system access, or compromised accounts.",
    steps: [
      "Immediate containment: preserve evidence, stop further spread, and trigger remote wipe, credential revocation, or wrong-recipient follow-up as relevant.",
      "Scope quickly: identify what categories of personal data were involved, how many people may be affected, and whether the incident is still active.",
      "Notify internally without delay: bring in the responsible technical and programme escalation path immediately rather than waiting for a finished investigation.",
      "Prepare beneficiary and regulator communication in parallel: initial reporting should not wait for perfect information."
    ],
    outcomes: [
      "The first goal is to contain and document, not to hide or quietly fix the incident.",
      "A timely, incomplete report is better than a late report after the evidence has already shifted."
    ],
    relatedLinks: [
      { label: "Decision tree", href: "../../tools/is-this-a-breach/" },
      { label: "Role guide", href: "../../roles/programme-officer/" }
    ]
  },
  {
    slug: "consent-notice-review-checklist",
    title: "Checklist: Consent Notice Review",
    summary: "A short review aid for checking whether a notice and consent flow are understandable, itemised, and specific enough before use.",
    audience: "Programme officers, field leads, and anyone preparing enrolment or media-consent materials",
    keyFocus: "Standalone notice, itemised fields, specific purpose, withdrawal path, and documentation quality",
    whenToUse: "Use this before approving a beneficiary form, verbal-consent process, photo consent sheet, or translated notice.",
    steps: [
      "Check that the notice stands on its own and is not buried inside a long agreement.",
      "Check that the exact fields being collected are itemised rather than hidden behind broad wording.",
      "Check that the purpose is specific and understandable, not 'all future uses'.",
      "Check that the withdrawal route and contact point are clearly explained.",
      "Check that the documentation route fits the setting, including witness-backed verbal consent where needed."
    ],
    outcomes: [
      "A notice is ready only when a person can understand it independently and decide meaningfully whether to agree.",
      "If one part is vague, expand it before use rather than relying on verbal explanation later."
    ],
    relatedLinks: [
      { label: "Role guide", href: "../../roles/programme-officer/" },
      { label: "Scenario", href: "../../scenarios/child-photo-donor-deck/" }
    ]
  }
];

const ngoScenarioPages = [
  {
    slug: "beneficiary-refuses-one-field",
    title: "Scenario: Beneficiary Refuses One Field",
    summary: "A field enrolment case about partial refusal and whether a team can keep collecting the rest of the form.",
    audience: "Field staff, outreach workers, and programme supervisors",
    setting: "A field worker is enrolling a beneficiary for a programme form that includes name, phone number, village, household size, and income range.",
    situation: "The beneficiary agrees to most questions but says they do not want to share income information.",
    bestResponse: "Respect the refusal on that field, continue only with the agreed questions if the programme can still proceed, and avoid inventing or forcing an answer.",
    whyBest: [
      "Consent should remain free and specific, which means a person can decline part of a data request.",
      "The field team should not convert refusal into pressure just because the form was originally designed with that field."
    ],
    riskyOptions: [
      "Recording a guessed or zero value to make the form complete.",
      "Telling the person the whole service or conversation cannot continue unless every field is answered, unless that is genuinely required and clearly explained beforehand.",
      "Promising that the field 'does not matter' and collecting it anyway."
    ],
    escalateNote: "Escalate if the programme cannot operate without that field, or if the field was not truly necessary and the form needs redesign.",
    relatedLinks: [
      { label: "Role guide", href: "../../roles/field-staff-fellows/" },
      { label: "Tool", href: "../../tools/can-we-collect-this-data/" }
    ]
  },
  {
    slug: "child-photo-donor-deck",
    title: "Scenario: Child Photo for Donor Deck",
    summary: "A common reporting case about whether a useful programme photograph can be reused for donor communication.",
    audience: "Programme officers, communications leads, and field teams",
    setting: "At a community activity, a team member has a strong photo of a child with staff during service delivery.",
    situation: "The photo would work well in a donor deck, but the original interaction focused on service delivery rather than media use.",
    bestResponse: "Treat donor-use photography as a separate purpose and obtain clear parental or guardian consent before using the child’s image for reports or external communication.",
    whyBest: [
      "Direct care or programme interaction does not automatically cover donor or storytelling reuse.",
      "Children’s data requires additional caution, and identifiable images are personal data."
    ],
    riskyOptions: [
      "Assuming the photo is fine because the child’s name will not be shown.",
      "Relying on the fact that the programme visit itself was legitimate to justify a different media purpose.",
      "Using the image internally first and deciding on external use later."
    ],
    escalateNote: "Escalate if no clear parental permission exists, if the image might reveal sensitive context, or if the team is unsure how broadly it will be circulated.",
    relatedLinks: [
      { label: "Role guide", href: "../../roles/programme-officer/" },
      { label: "Tool", href: "../../tools/consent-notice-review-checklist/" }
    ]
  },
  {
    slug: "lost-phone-offline-forms",
    title: "Scenario: Lost Phone with Offline Forms",
    summary: "A device-loss case focused on the first response when personal data may be sitting offline on a field phone.",
    audience: "Field implementors, programme leads, and technical support teams",
    setting: "A field phone used for offline form collection is lost while returning from programme work.",
    situation: "The device may contain unsynced forms with beneficiary details, and the staff member is unsure whether to wait until the phone turns up.",
    bestResponse: "Treat the loss as a likely breach, report it immediately, preserve the timeline, and start containment actions such as remote wipe or account review without waiting for certainty.",
    whyBest: [
      "A lost device with personal data is a breach candidate even before actual misuse is proven.",
      "Delay makes containment and documentation harder, especially when remote actions or log checks are time-sensitive."
    ],
    riskyOptions: [
      "Waiting to see if the phone is recovered before telling anyone.",
      "Deleting central records quietly without preserving incident evidence.",
      "Assuming there is no issue because the device belonged to an internal team member."
    ],
    escalateNote: "Escalate to the designated technical and programme response path immediately and document what data the device likely held.",
    relatedLinks: [
      { label: "Role guide", href: "../../roles/developer-product-builder/" },
      { label: "Tool", href: "../../tools/is-this-a-breach/" }
    ]
  }
];

function renderNgoSitePage({
  title,
  eyebrow,
  heroTitle,
  intro,
  note,
  currentKey = "home",
  basePath = "./",
  bodyHtml,
  footer = "Hosted on GitHub Pages as a lightweight NGO DPDP learning site."
}) {
  const navItems = [
    { key: "home", label: "Home", href: `${basePath}` },
    { key: "quizzes", label: "Quizzes", href: `${basePath}quizzes/` },
    { key: "roles", label: "Roles", href: `${basePath}roles/` },
    { key: "scenarios", label: "Scenarios", href: `${basePath}scenarios/` },
    { key: "tools", label: "Tools", href: `${basePath}tools/` },
    { key: "about", label: "About", href: `${basePath}about/` }
  ];

  const navHtml = navItems.map((item) => {
    const activeClass = item.key === currentKey ? " nav-link active" : " nav-link";
    const ariaCurrent = item.key === currentKey ? ' aria-current="page"' : "";
    return `          <a class="${activeClass.trim()}" href="${item.href}"${ariaCurrent}>${item.label}</a>`;
  }).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <style>
    :root {
      --brand: #e4572e;
      --brand-dark: #8a3420;
      --brand-soft: #fff2ec;
      --brand-soft-2: #fde6df;
      --ink: #1f1f1f;
      --muted: #5b5b5b;
      --line: #ead4cc;
      --bg: #ffffff;
      --card: #ffffff;
      --success: #1f8f4e;
      --shadow: 0 18px 40px rgba(122, 36, 16, 0.09);
      --toolbar-shadow: 0 10px 24px rgba(54, 54, 54, 0.08);
      --zoom: 1;
      --body-size: clamp(16px, calc(16px * var(--zoom)), 19px);
      --small-size: clamp(13px, calc(13px * var(--zoom)), 15px);
      --title-size: clamp(2rem, calc(2.2rem * var(--zoom)), 3rem);
      --card-title: clamp(1.2rem, calc(1.25rem * var(--zoom)), 1.6rem);
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      color: var(--ink);
      background:
        radial-gradient(circle at top right, rgba(228, 87, 46, 0.08), transparent 24%),
        linear-gradient(180deg, #fffdfc 0%, #ffffff 20%, #ffffff 100%);
      font-size: var(--body-size);
      line-height: 1.6;
    }
    .shell {
      max-width: 1080px;
      margin: 0 auto;
      padding: 88px 20px 56px;
    }
    .toolbar {
      position: sticky;
      top: 12px;
      z-index: 20;
      display: flex;
      justify-content: center;
      margin: 0 auto 18px;
    }
    .toolbar-inner {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.96);
      border: 1px solid rgba(228, 87, 46, 0.18);
      box-shadow: var(--toolbar-shadow);
      backdrop-filter: blur(12px);
    }
    .toolbar-label,
    .zoom-readout {
      color: var(--muted);
      font-size: var(--small-size);
      font-weight: 700;
    }
    .tool-btn {
      border: 1px solid rgba(228, 87, 46, 0.22);
      background: var(--card);
      color: var(--ink);
      border-radius: 999px;
      padding: 11px 16px;
      min-width: 46px;
      font-size: var(--small-size);
      font-weight: 700;
      cursor: pointer;
    }
    .tool-btn:hover,
    .tool-btn:focus-visible,
    .nav-link:hover,
    .nav-link:focus-visible,
    .cta-link:hover,
    .cta-link:focus-visible {
      outline: none;
      border-color: var(--brand);
      box-shadow: 0 0 0 3px rgba(228, 87, 46, 0.14);
    }
    .zoom-readout {
      min-width: 58px;
      text-align: center;
    }
    .hero,
    .nav-wrap,
    .panel,
    .resource-card,
    .spotlight {
      border: 1px solid var(--line);
      border-radius: 28px;
      background: linear-gradient(180deg, #ffffff 0%, #fffaf7 100%);
      box-shadow: var(--shadow);
    }
    .hero,
    .panel,
    .spotlight {
      padding: 30px;
    }
    .hero {
      margin-bottom: 20px;
    }
    .nav-wrap {
      padding: 14px;
      margin-bottom: 24px;
    }
    .nav-list {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .nav-link,
    .cta-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 18px;
      border-radius: 999px;
      border: 1px solid rgba(228, 87, 46, 0.2);
      color: var(--ink);
      text-decoration: none;
      background: #fff;
      font-size: var(--small-size);
      font-weight: 700;
    }
    .nav-link.active,
    .cta-link.primary {
      background: var(--brand);
      color: #fff;
      border-color: transparent;
    }
    .eyebrow {
      margin: 0 0 8px;
      color: var(--brand-dark);
      font-size: var(--small-size);
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    h1, h2, h3 {
      margin-top: 0;
    }
    h1 {
      margin-bottom: 14px;
      font-size: var(--title-size);
      line-height: 1.12;
    }
    .hero p,
    .panel p,
    .resource-card p,
    .spotlight p {
      margin: 0;
      color: #353535;
    }
    .hero-note {
      margin-top: 16px;
      padding: 14px 16px;
      border-left: 4px solid var(--brand);
      border-radius: 16px;
      background: var(--brand-soft);
      color: #3f312c;
    }
    .section-title {
      margin: 0 0 16px;
      font-size: clamp(1.35rem, calc(1.45rem * var(--zoom)), 1.8rem);
    }
    .grid {
      display: grid;
      gap: 18px;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    }
    .resource-card {
      padding: 24px;
    }
    .badge-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 14px;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 7px 12px;
      border-radius: 999px;
      background: var(--brand-soft);
      color: var(--brand-dark);
      font-size: var(--small-size);
      font-weight: 700;
    }
    .badge.success {
      background: #e8f7ee;
      color: var(--success);
    }
    .resource-card h3,
    .spotlight h2,
    .panel h2 {
      margin-bottom: 10px;
      font-size: var(--card-title);
      line-height: 1.2;
    }
    .resource-card p {
      margin-bottom: 14px;
    }
    .meta-list,
    .bullet-list {
      display: grid;
      gap: 10px;
      color: var(--muted);
      font-size: var(--small-size);
      margin: 14px 0 20px;
    }
    .content-stack {
      display: grid;
      gap: 24px;
    }
    .footer {
      margin-top: 28px;
      color: var(--muted);
      font-size: var(--small-size);
      text-align: center;
    }
    @media (max-width: 640px) {
      .shell {
        padding: 84px 16px 42px;
      }
      .hero,
      .panel,
      .spotlight,
      .resource-card {
        border-radius: 22px;
        padding: 20px;
      }
      .toolbar-inner,
      .nav-list {
        justify-content: center;
      }
      .cta-link,
      .nav-link {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="toolbar" aria-label="Reading controls">
      <div class="toolbar-inner">
        <span class="toolbar-label">View</span>
        <button class="tool-btn" id="zoomOutBtn" type="button" aria-label="Zoom out">A-</button>
        <span class="zoom-readout" id="zoomReadout">100%</span>
        <button class="tool-btn" id="zoomInBtn" type="button" aria-label="Zoom in">A+</button>
      </div>
    </div>
    <section class="hero">
      <p class="eyebrow">${escapeHtml(eyebrow)}</p>
      <h1>${escapeHtml(heroTitle)}</h1>
      <p>${escapeHtml(intro)}</p>
      <div class="hero-note">${escapeHtml(note)}</div>
    </section>
    <nav class="nav-wrap" aria-label="NGO learning navigation">
      <div class="nav-list">
${navHtml}
      </div>
    </nav>
    <div class="content-stack">
${bodyHtml}
    </div>
    <p class="footer">${escapeHtml(footer)}</p>
  </div>
  <script>
    (function () {
      const root = document.documentElement;
      const zoomReadout = document.getElementById("zoomReadout");
      const zoomInBtn = document.getElementById("zoomInBtn");
      const zoomOutBtn = document.getElementById("zoomOutBtn");
      let zoom = 1;

      function applyZoom() {
        root.style.setProperty("--zoom", zoom.toFixed(2));
        zoomReadout.textContent = Math.round(zoom * 100) + "%";
        zoomOutBtn.disabled = zoom <= 0.9;
        zoomInBtn.disabled = zoom >= 1.2;
      }

      zoomOutBtn.addEventListener("click", function () {
        zoom = Math.max(0.9, Math.round((zoom - 0.05) * 100) / 100);
        applyZoom();
      });

      zoomInBtn.addEventListener("click", function () {
        zoom = Math.min(1.2, Math.round((zoom + 0.05) * 100) / 100);
        applyZoom();
      });

      applyZoom();
    }());
  </script>
</body>
</html>`;
}

function renderNgoSectionCard(section, hrefPrefix = ".") {
  return `        <article class="resource-card">
          <div class="badge-row">
            <span class="badge">${escapeHtml(section.badge)}</span>
          </div>
          <h3>${escapeHtml(section.title)}</h3>
          <p>${escapeHtml(section.description)}</p>
          <div class="meta-list">
            <div>${escapeHtml(section.note)}</div>
          </div>
          <a class="cta-link primary" href="${withHrefPrefix(section.href, hrefPrefix)}">Open ${escapeHtml(section.title)}</a>
        </article>`;
}

function renderNgoHubResourceCard(item) {
  const focusLine = item.keyFocus ?? item.whenToUse ?? item.setting ?? "Practical DPDP guidance for NGO teams.";
  return `        <article class="resource-card">
          <div class="badge-row">
            <span class="badge success">Live now</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          <div class="meta-list">
            <div>Audience: ${escapeHtml(item.audience)}</div>
            <div>Focus: ${escapeHtml(focusLine)}</div>
          </div>
          <a class="cta-link primary" href="./${escapeHtml(item.slug)}/">Open page</a>
        </article>`;
}

function renderBulletList(items) {
  return items.map((item) => `          <div>${escapeHtml(item)}</div>`).join("\n");
}

function renderNgoActionLinks(links) {
  return links.map((link) => `          <a class="cta-link" href="${link.href}">${escapeHtml(link.label)}</a>`).join("\n");
}

function renderRoleDetailHtml(page) {
  return renderNgoSitePage({
    title: page.title,
    eyebrow: "Role guide",
    heroTitle: page.title,
    intro: page.summary,
    note: "This page is designed for quick practical use. It focuses on safe defaults and escalation points rather than legal jargon.",
    currentKey: "roles",
    basePath: "../../",
    bodyHtml: `      <section class="panel">
        <h2 class="section-title">What this role usually handles</h2>
        <div class="bullet-list">
${renderBulletList(page.whatYouHandle)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Key DPDP responsibilities</h2>
        <div class="bullet-list">
${renderBulletList(page.responsibilities)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Red flags</h2>
        <div class="bullet-list">
${renderBulletList(page.redFlags)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Safe default actions</h2>
        <div class="bullet-list">
${renderBulletList(page.safeDefaults)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Escalate when</h2>
        <div class="bullet-list">
${renderBulletList(page.escalateWhen)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Practice next</h2>
        <div class="nav-list">
${renderNgoActionLinks(page.practiceNext)}
        </div>
      </section>`
  });
}

function renderToolDetailHtml(page) {
  return renderNgoSitePage({
    title: page.title,
    eyebrow: "Decision aid",
    heroTitle: page.title,
    intro: page.summary,
    note: page.whenToUse,
    currentKey: "tools",
    basePath: "../../",
    bodyHtml: `      <section class="panel">
        <h2 class="section-title">When to use this tool</h2>
        <div class="bullet-list">
          <div>${escapeHtml(page.whenToUse)}</div>
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Steps</h2>
        <div class="bullet-list">
${renderBulletList(page.steps)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">What good output looks like</h2>
        <div class="bullet-list">
${renderBulletList(page.outcomes)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Use with</h2>
        <div class="nav-list">
${renderNgoActionLinks(page.relatedLinks)}
        </div>
      </section>`
  });
}

function renderScenarioDetailHtml(page) {
  return renderNgoSitePage({
    title: page.title,
    eyebrow: "Scenario lab",
    heroTitle: page.title,
    intro: page.summary,
    note: "Read the situation first, decide what should happen next, and then compare your instinct with the guided answer.",
    currentKey: "scenarios",
    basePath: "../../",
    bodyHtml: `      <section class="panel">
        <h2 class="section-title">Setting</h2>
        <div class="bullet-list">
          <div>${escapeHtml(page.setting)}</div>
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Situation</h2>
        <div class="bullet-list">
          <div>${escapeHtml(page.situation)}</div>
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Best response</h2>
        <div class="bullet-list">
          <div>${escapeHtml(page.bestResponse)}</div>
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Why this is the safest choice</h2>
        <div class="bullet-list">
${renderBulletList(page.whyBest)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Risky options to avoid</h2>
        <div class="bullet-list">
${renderBulletList(page.riskyOptions)}
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Escalation note</h2>
        <div class="bullet-list">
          <div>${escapeHtml(page.escalateNote)}</div>
        </div>
      </section>
      <section class="panel">
        <h2 class="section-title">Related pages</h2>
        <div class="nav-list">
${renderNgoActionLinks(page.relatedLinks)}
        </div>
      </section>`
  });
}

function renderNgoLandingHtml(latestQuiz) {
  const latestCard = latestQuiz ? `      <section class="spotlight">
        <div class="badge-row">
          <span class="badge success">Latest quiz live</span>
          <span class="badge">Quiz ${String(latestQuiz.number).padStart(2, "0")}</span>
        </div>
        <h2>Latest release: DPDP Quiz ${String(latestQuiz.number).padStart(2, "0")} | ${escapeHtml(genericizeQuiz(latestQuiz).shortTitle)}</h2>
        <p>${escapeHtml(genericizeQuiz(latestQuiz).cardDescription)}</p>
        <div class="meta-list">
          <div>Audience: ${escapeHtml(genericizeQuiz(latestQuiz).audience)}</div>
          <div>Focus: ${escapeHtml(genericizeQuiz(latestQuiz).focus)}</div>
        </div>
        <div class="nav-list">
          <a class="cta-link primary" href="./${folderNameFor(latestQuiz)}/">Open latest quiz</a>
          <a class="cta-link" href="./quizzes/">Browse all quizzes</a>
        </div>
      </section>` : "";

  const sectionCards = ngoSectionCatalog.map((section) => renderNgoSectionCard(section)).join("\n");
  return renderNgoSitePage({
    title: "DPDP Learning Hub for Indian NGOs",
    eyebrow: "Digital Personal Data Protection",
    heroTitle: "DPDP Learning Hub for Indian NGOs",
    intro: "This NGO learning site now has a dedicated landing page, a separate quiz hub, and section hubs for the next digital capacity-building formats we will release online.",
    note: "The quiz pipeline stays intact. New sections are being staged in the same GitHub Pages site so future capacity-building formats can grow without disturbing the daily quiz stream.",
    currentKey: "home",
    basePath: "./",
    bodyHtml: `${latestCard}
      <section class="panel">
        <h2 class="section-title">Choose a learning path</h2>
        <div class="grid">
${sectionCards}
        </div>
      </section>`
  });
}

function renderNgoSectionHubHtml(sectionKey) {
  const pageMap = {
    roles: {
      title: "NGO Roles Hub",
      eyebrow: "Role-based guidance",
      heroTitle: "Role-based DPDP guidance for NGO teams",
      intro: "This section now includes the first role guides for NGO teams that collect, supervise, or technically manage personal data.",
      note: "Use these pages for onboarding, refresher practice, and clear escalation defaults."
    },
    scenarios: {
      title: "NGO Scenario Hub",
      eyebrow: "Scenario labs",
      heroTitle: "Scenario labs for practical DPDP judgment",
      intro: "This section now includes realistic NGO situations where users can test their judgment and compare it with guided reasoning.",
      note: "Scenario labs are designed to complement quizzes by focusing on applied judgment rather than only right or wrong recall."
    },
    tools: {
      title: "NGO Tools Hub",
      eyebrow: "Decision aids",
      heroTitle: "Digital DPDP tools for NGO implementation",
      intro: "This section now includes practical decision trees and checklists that teams can use during actual field, programme, and platform work.",
      note: "The aim is to make recurring compliance decisions faster, clearer, and easier to repeat across teams."
    },
    about: {
      title: "About This NGO Site",
      eyebrow: "Scope and use",
      heroTitle: "How to use this NGO DPDP learning site",
      intro: "This section explains what is already live, what is being added next, and how the NGO site stays separate from the Piramal Foundation surfaces.",
      note: "The NGO site is built as a generic, practical learning surface for Indian NGOs and related teams working on DPDP readiness."
    }
  };

  const page = pageMap[sectionKey];
  const libraryMap = {
    roles: ngoRolePages,
    scenarios: ngoScenarioPages,
    tools: ngoToolPages
  };
  const bodyHtml = sectionKey === "about"
    ? `      <section class="panel">
        <h2 class="section-title">Current site status</h2>
        <div class="bullet-list">
          <div>The quiz stream is live and continues to publish from the existing queue.</div>
          <div>The root NGO page is now a landing page, while quizzes have a dedicated section at <code>/ngo/quizzes/</code>.</div>
          <div>Roles, Scenarios, and Tools now have stable hubs so we can add content without changing the route structure again.</div>
          <div>PF-specific and NGO-specific surfaces remain separate in wording and navigation.</div>
        </div>
      </section>`
    : `      <section class="panel">
        <h2 class="section-title">Live pages in this section</h2>
        <div class="grid">
${(libraryMap[sectionKey] ?? []).map(renderNgoHubResourceCard).join("\n")}
        </div>
      </section>`;

  return renderNgoSitePage({
    title: page.title,
    eyebrow: page.eyebrow,
    heroTitle: page.heroTitle,
    intro: page.intro,
    note: page.note,
    currentKey: sectionKey,
    basePath: "../",
    bodyHtml
  });
}

function writeNgoContentPages() {
  for (const page of ngoRolePages) {
    const dir = path.join(ngoDir, "roles", page.slug);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, "index.html"), renderRoleDetailHtml(page), "utf8");
  }

  for (const page of ngoToolPages) {
    const dir = path.join(ngoDir, "tools", page.slug);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, "index.html"), renderToolDetailHtml(page), "utf8");
  }

  for (const page of ngoScenarioPages) {
    const dir = path.join(ngoDir, "scenarios", page.slug);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, "index.html"), renderScenarioDetailHtml(page), "utf8");
  }
}

function listQuizDirs(baseDir) {
  if (!fs.existsSync(baseDir)) return [];
  return fs.readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isDirectory() || !/^quiz-\d+/.test(entry.name)) {
        return false;
      }
      return fs.existsSync(path.join(baseDir, entry.name, "index.html"));
    })
    .map((entry) => entry.name)
    .sort((a, b) => extractQuizNumber(a) - extractQuizNumber(b) || a.localeCompare(b));
}

function extractQuizNumber(folderName) {
  const match = folderName.match(/^quiz-(\d+)/);
  return match ? Number(match[1]) : Number.POSITIVE_INFINITY;
}

function copyDirectoryRecursive(sourceDir, targetDir) {
  ensureDir(targetDir);
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(sourcePath, targetPath);
    } else {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

function extractQuestionTexts(html) {
  const matches = [...html.matchAll(/text:\s*"([^"]+)"/g), ...html.matchAll(/"text":\s*"([^"]+)"/g)];
  return matches.map((match) => match[1]);
}

function assertNoExactRepeats() {
  const publishedDirs = listQuizDirs(docsDir);
  const queuedDirs = listQuizDirs(queueDir);
  const generatedFolders = new Set(quizCatalog.map(folderNameFor));
  const baselineFolder = folderNameFor(quizCatalog[0]);
  const existingQuestions = new Set();

  for (const folder of publishedDirs) {
    if (generatedFolders.has(folder) && folder !== baselineFolder) continue;
    const file = path.join(docsDir, folder, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    for (const text of extractQuestionTexts(html)) {
      existingQuestions.add(text);
    }
  }

  for (const folder of queuedDirs) {
    if (generatedFolders.has(folder)) continue;
    const file = path.join(queueDir, folder, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    for (const text of extractQuestionTexts(html)) {
      existingQuestions.add(text);
    }
  }

  for (const quiz of quizCatalog.filter((item) => item.number >= 2).sort((a, b) => a.number - b.number)) {
    let repeatCount = 0;
    for (const question of quiz.questions) {
      if (existingQuestions.has(question.text)) {
        repeatCount += 1;
      }
    }
    const allowedRepeats = quiz.number <= 10 ? 0 : 1;
    if (repeatCount > allowedRepeats) {
      throw new Error(`Exact question repeat limit exceeded for quiz ${quiz.number}: ${repeatCount} repeats`);
    }
    for (const question of quiz.questions) {
      existingQuestions.add(question.text);
    }
  }
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function loadManifest() {
  if (!fs.existsSync(manifestPath)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
}

function getTodayLocalDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Calcutta"
  }).format(new Date());
}

function reconcilePublishedAndQueuedCopies() {
  const published = new Set(listQuizDirs(docsDir));
  for (const folder of listQuizDirs(queueDir)) {
    if (published.has(folder)) {
      fs.rmSync(path.join(queueDir, folder), { recursive: true, force: true });
    }
  }
}

function writeQueueBatch(overwriteExisting = false) {
  ensureDir(queueDir);
  if (!fs.existsSync(queueReadme)) {
    fs.writeFileSync(queueReadme, "# Release queue\n", "utf8");
  }

  for (const quiz of quizCatalog.filter((item) => item.number >= 2)) {
    const folder = folderNameFor(quiz);
    const docsPath = path.join(docsDir, folder);
    const queuePath = path.join(queueDir, folder);

    if (fs.existsSync(docsPath)) {
      continue;
    }

    ensureDir(queuePath);
    fs.copyFileSync(logoSource, path.join(queuePath, "PF_Logo.jpg"));
    if (overwriteExisting || !fs.existsSync(path.join(queuePath, "index.html"))) {
      fs.writeFileSync(path.join(queuePath, "index.html"), renderQuizHtml(quiz), "utf8");
    }
  }
}

function writePublishedGeneratedPages(overwriteExisting = false) {
  for (const quiz of quizCatalog.filter((item) => item.number >= 2)) {
    const docsPath = path.join(docsDir, folderNameFor(quiz));
    if (!fs.existsSync(docsPath)) {
      continue;
    }
    if (!fs.existsSync(path.join(docsPath, "PF_Logo.jpg"))) {
      fs.copyFileSync(logoSource, path.join(docsPath, "PF_Logo.jpg"));
    }
    if (overwriteExisting || !fs.existsSync(path.join(docsPath, "index.html"))) {
      fs.writeFileSync(path.join(docsPath, "index.html"), renderQuizHtml(quiz), "utf8");
    }
  }
}

function writeNgoPublishedPages(overwriteExisting = false) {
  ensureDir(ngoDir);
  for (const quiz of quizCatalog.filter((item) => item.number >= 1)) {
    const docsPath = path.join(docsDir, folderNameFor(quiz));
    if (!fs.existsSync(docsPath)) {
      continue;
    }
    const ngoPath = path.join(ngoDir, folderNameFor(quiz));
    ensureDir(ngoPath);
    if (overwriteExisting || !fs.existsSync(path.join(ngoPath, "index.html"))) {
      fs.writeFileSync(path.join(ngoPath, "index.html"), renderNgoQuizHtml(quiz), "utf8");
    }
  }
}

function publishNextQueuedQuiz() {
  const queuedFolders = listQuizDirs(queueDir);
  if (queuedFolders.length === 0) {
    return null;
  }

  const nextFolder = queuedFolders[0];
  const fromPath = path.join(queueDir, nextFolder);
  const toPath = path.join(docsDir, nextFolder);

  if (!fs.existsSync(toPath)) {
    try {
      fs.renameSync(fromPath, toPath);
    } catch {
      copyDirectoryRecursive(fromPath, toPath);
      fs.rmSync(fromPath, { recursive: true, force: true });
    }
  }

  return nextFolder;
}

function writeManifest(publishedFolder) {
  const queueFolders = listQuizDirs(queueDir);
  const existingManifest = loadManifest();
  const publishedAt = publishedFolder ? new Date().toISOString() : existingManifest?.lastPublishedAt ?? null;
  const publishedOnLocalDate = publishedFolder ? getTodayLocalDate() : existingManifest?.lastPublishedOnLocalDate ?? null;
  const payload = {
    updatedAt: new Date().toISOString(),
    publishedThisRun: publishedFolder ?? existingManifest?.publishedThisRun ?? null,
    latestPublishedFolder: publishedFolder ?? existingManifest?.latestPublishedFolder ?? null,
    lastPublishedAt: publishedAt,
    lastPublishedOnLocalDate: publishedOnLocalDate,
    lastNotificationSentFor: existingManifest?.lastNotificationSentFor ?? null,
    queuedFolders: queueFolders,
    queuedCount: queueFolders.length
  };
  fs.writeFileSync(manifestPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
}

function writeHub() {
  const publishedDaily = listQuizDirs(docsDir)
    .map((folder) => quizCatalog.find((quiz) => folderNameFor(quiz) === folder))
    .filter(Boolean);
  fs.writeFileSync(path.join(docsDir, "index.html"), renderHubHtml(publishedDaily), "utf8");
}

function writeNgoHub() {
  ensureDir(ngoDir);
  ensureDir(ngoQuizHubDir);
  ensureDir(path.join(ngoDir, "roles"));
  ensureDir(path.join(ngoDir, "scenarios"));
  ensureDir(path.join(ngoDir, "tools"));
  ensureDir(path.join(ngoDir, "about"));
  writeNgoContentPages();
  const publishedDaily = listQuizDirs(docsDir)
    .map((folder) => quizCatalog.find((quiz) => folderNameFor(quiz) === folder))
    .filter(Boolean);
  fs.writeFileSync(path.join(ngoDir, "index.html"), renderNgoLandingHtml(publishedDaily.sort((a, b) => a.number - b.number).at(-1) ?? null), "utf8");
  fs.writeFileSync(path.join(ngoQuizHubDir, "index.html"), renderNgoHubHtml(publishedDaily), "utf8");
  fs.writeFileSync(path.join(ngoDir, "roles", "index.html"), renderNgoSectionHubHtml("roles"), "utf8");
  fs.writeFileSync(path.join(ngoDir, "scenarios", "index.html"), renderNgoSectionHubHtml("scenarios"), "utf8");
  fs.writeFileSync(path.join(ngoDir, "tools", "index.html"), renderNgoSectionHubHtml("tools"), "utf8");
  fs.writeFileSync(path.join(ngoDir, "about", "index.html"), renderNgoSectionHubHtml("about"), "utf8");
}

function latestPublishedQuiz() {
  return listQuizDirs(docsDir)
    .map((folder) => quizCatalog.find((quiz) => folderNameFor(quiz) === folder))
    .filter(Boolean)
    .sort((a, b) => a.number - b.number)
    .at(-1) ?? null;
}

function renderWhatsAppMessage(quiz) {
  const folder = folderNameFor(quiz);
  return [
    `${quiz.eyebrow}`,
    "",
    quiz.cardDescription,
    "",
    `https://abeezith.github.io/dpdp-knowledge/${folder}/`,
    "",
    "Note: with minimal and anonymous usage stats enabled. No. of visits and completion of quiz are captured"
  ].join("\n");
}

function writeLatestWhatsAppMessage() {
  const latestQuiz = latestPublishedQuiz();
  if (!latestQuiz) {
    return;
  }

  const nextContent = renderWhatsAppMessage(latestQuiz);
  const currentContent = fs.existsSync(latestWhatsAppMessagePath)
    ? fs.readFileSync(latestWhatsAppMessagePath, "utf8").trim()
    : null;

  if (currentContent !== nextContent) {
    fs.writeFileSync(latestWhatsAppMessagePath, `${nextContent}\n`, "utf8");
  }
}

function main() {
  const shouldPublishRequested = process.argv.includes("--publish");
  const shouldWriteHub = process.argv.includes("--write-hub");
  const shouldRefreshExisting = process.argv.includes("--refresh-existing");
  const shouldRefreshQueue = process.argv.includes("--refresh-queue");
  const existingManifest = loadManifest();
  const todayLocalDate = getTodayLocalDate();
  const alreadyPublishedToday = existingManifest?.lastPublishedOnLocalDate === todayLocalDate;

  reconcilePublishedAndQueuedCopies();
  assertNoExactRepeats();
  writeQueueBatch(shouldRefreshExisting || shouldRefreshQueue);
  reconcilePublishedAndQueuedCopies();
  if (shouldRefreshExisting) {
    writePublishedGeneratedPages(true);
  }
  const shouldPublish = shouldPublishRequested && !alreadyPublishedToday;
  const publishedFolder = shouldPublish ? publishNextQueuedQuiz() : null;
  if (shouldWriteHub) {
    writeHub();
    writeNgoHub();
  }
  writeNgoPublishedPages(shouldRefreshExisting || shouldWriteHub);
  writeManifest(publishedFolder);
  writeLatestWhatsAppMessage();

  const queuedCount = listQuizDirs(queueDir).length;
  const publishedDailyCount = listQuizDirs(docsDir).length;
  console.log(JSON.stringify({
    alreadyPublishedToday,
    publishedFolder,
    queuedCount,
    publishedDailyCount,
    todayLocalDate
  }, null, 2));
}

main();
