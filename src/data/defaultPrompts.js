export const DEFAULT_PROMPTS = [
  {
    "id": 1,
    "title": "1. Curriculum-aligned lesson plan",
    "category": "Lesson & Unit Planning",
    "useWhen": "Preparing a lesson using official curriculum materials.",
    "trainerTip": "Demonstrate by attaching a real, non-confidential teacher-guide extract and checking the output against it.",
    "corePrompt": "Act as an experienced Sri Lankan [grade] [subject] teacher.Prepare a [duration]-minute lesson on [topic] for [language] medium learners.Use the attached syllabus, teacher guide and textbook extract as the main references.Include: lesson objectives, measurable learning outcomes, prior knowledge, introduction,teacher activities, student activities, resources, assessment and homework.Present the lesson as a timed table. Identify any requested curriculum detail that is notsupported by the supplied sources. Do not invent syllabus requirements.",
    "variables": [
      "grade",
      "subject",
      "duration",
      "topic",
      "language"
    ]
  },
  {
    "id": 2,
    "title": "2. Break a syllabus competency into lesson outcomes",
    "category": "Lesson & Unit Planning",
    "useWhen": "Turning a broad competency into observable outcomes.",
    "trainerTip": "",
    "corePrompt": "Act as a curriculum specialist for Sri Lankan [grade] [subject].Using the supplied competency and syllabus extract, break [competency] into 3–5measurable lesson outcomes. Use observable verbs and make each outcome assessable.For each outcome, suggest one learning activity and one way to check achievement.Keep the language suitable for [grade] learners and flag any interpretation that needsconfirmation from the official guide.",
    "variables": [
      "grade",
      "subject",
      "competency"
    ]
  },
  {
    "id": 3,
    "title": "3. Unit plan for a term",
    "category": "Lesson & Unit Planning",
    "useWhen": "Planning a sequence of lessons over several weeks.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced [subject] teacher and curriculum planner.Create a [number]-week unit plan for Grade [grade] on [unit/topic], using the attachedcurriculum documents. Include lesson sequence, outcomes, estimated time, key concepts,resources, formative assessment and revision opportunities. Show prerequisite learningand links between lessons. Do not add content outside the supplied curriculum.",
    "variables": [
      "subject",
      "number",
      "grade",
      "unit/topic"
    ]
  },
  {
    "id": 4,
    "title": "4. Prior knowledge diagnostic",
    "category": "Lesson & Unit Planning",
    "useWhen": "Finding out what learners already know before a topic.",
    "trainerTip": "",
    "corePrompt": "Act as a teacher specialising in diagnostic assessment.For Grade [grade] [subject], prepare a short prior-knowledge check for [topic].Create [number] questions using a mix of oral, written and practical formats.Provide expected answers, what each question diagnoses, and suggestions for respondingto common misconceptions. Keep it low-stakes and suitable for the learners' age.",
    "variables": [
      "grade",
      "subject",
      "topic",
      "number"
    ]
  },
  {
    "id": 5,
    "title": "5. Lesson differentiation",
    "category": "Lesson & Unit Planning",
    "useWhen": "Adapting one lesson for different learning needs.",
    "trainerTip": "",
    "corePrompt": "Act as an inclusive education specialist.For a Grade [grade] lesson on [topic], design three levels of support:A: learners who need additional scaffolding;B: learners working at the expected level;C: learners ready for extension.Keep the core learning objective consistent. Provide adapted instructions, resources,task examples and assessment evidence for each group. Avoid labelling learners ormaking assumptions about individual students.",
    "variables": [
      "grade",
      "topic"
    ]
  },
  {
    "id": 6,
    "title": "6. Inquiry-based lesson",
    "category": "Lesson & Unit Planning",
    "useWhen": "Designing a learner-centred investigation.",
    "trainerTip": "",
    "corePrompt": "Act as an inquiry-based learning specialist.Design a [duration]-minute inquiry lesson for Grade [grade] [subject] on [topic].Include a driving question, prediction, investigation steps, materials, safety notes,student recording sheet, discussion questions and reflection. Use materials that arerealistic for a Sri Lankan school with [available resources].",
    "variables": [
      "duration",
      "grade",
      "subject",
      "topic",
      "available resources"
    ]
  },
  {
    "id": 7,
    "title": "7. Project-based learning plan",
    "category": "Lesson & Unit Planning",
    "useWhen": "Creating a multi-lesson project.",
    "trainerTip": "",
    "corePrompt": "Act as a project-based learning designer.Create a [number]-week project for Grade [grade] [subject/theme] based on [topic].Include the real-world challenge, driving question, learning outcomes, milestones,student roles, resources, teacher checkpoints, final product and assessment rubric.Offer low-cost alternatives for schools with limited technology or materials.",
    "variables": [
      "number",
      "grade",
      "subject/theme",
      "topic"
    ]
  },
  {
    "id": 8,
    "title": "8. Lesson reflection and improvement",
    "category": "Lesson & Unit Planning",
    "useWhen": "Reflecting on a lesson after teaching.",
    "trainerTip": "",
    "corePrompt": "Act as a supportive instructional coach.I taught a lesson on [topic] to Grade [grade]. Here are my anonymised notes:[insert reflection, what learners did, and evidence of learning].Help me identify what worked, where learners struggled, possible reasons supportedby the evidence, and three practical changes for the next lesson. Ask questions ifimportant context is missing. Do not judge learners or the teacher.\n\nPART B – Notes, explanations and learning resources",
    "variables": [
      "topic",
      "grade",
      "insert reflection, what learners did, and evidence of learning"
    ]
  },
  {
    "id": 9,
    "title": "9. Student-friendly lesson notes",
    "category": "Content, Explanation & Media",
    "useWhen": "Preparing clear notes for learners.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced [grade] [subject] teacher.Prepare student-friendly notes on [topic] using the attached curriculum source.Language: [Sinhala/Tamil/English]. Reading level: suitable for Grade [grade].Include key terms, short explanations, worked examples where relevant, a simple summaryand 5 self-check questions with answers. Distinguish facts from examples and do not addunsupported syllabus content.",
    "variables": [
      "grade",
      "subject",
      "topic",
      "Sinhala/Tamil/English"
    ]
  },
  {
    "id": 10,
    "title": "10. Explain a difficult concept in simple language",
    "category": "Content, Explanation & Media",
    "useWhen": "Making a challenging concept easier to understand.",
    "trainerTip": "",
    "corePrompt": "Act as an expert teacher who explains difficult ideas clearly.Explain [concept] to a Grade [grade] learner in [language].Start with a familiar everyday example from Sri Lankan life, then explain the conceptstep by step. Include a simple analogy, one worked example, two common misconceptionsand a short check-for-understanding question. Avoid oversimplifying in a way that makesthe explanation inaccurate.",
    "variables": [
      "concept",
      "grade",
      "language"
    ]
  },
  {
    "id": 11,
    "title": "11. Create examples from local context",
    "category": "Content, Explanation & Media",
    "useWhen": "Making learning relevant to learners' surroundings.",
    "trainerTip": "",
    "corePrompt": "Act as a culturally responsive Sri Lankan [subject] teacher.Create [number] examples that teach [concept] to Grade [grade] learners using familiar,inclusive contexts from everyday Sri Lankan life. Avoid stereotypes and assumptionsabout income, religion, ethnicity or family circumstances. For each example, explainthe connection to the concept and provide the correct answer.",
    "variables": [
      "subject",
      "number",
      "concept",
      "grade"
    ]
  },
  {
    "id": 12,
    "title": "12. Glossary of subject vocabulary",
    "category": "Content, Explanation & Media",
    "useWhen": "Supporting academic language development.",
    "trainerTip": "",
    "corePrompt": "Create a glossary for Grade [grade] [subject] on [topic] in [language].Include [number] essential terms, learner-friendly definitions, pronunciation guidancewhere useful, and one example sentence per term. If a Sinhala/Tamil/English equivalentis included, flag translations that may require subject-specialist review.",
    "variables": [
      "grade",
      "subject",
      "topic",
      "language",
      "number"
    ]
  },
  {
    "id": 13,
    "title": "13. Translate and adapt a learning resource",
    "category": "Content, Explanation & Media",
    "useWhen": "Translating without losing subject meaning.",
    "trainerTip": "",
    "corePrompt": "Translate the supplied [subject] learning resource from [source language] into[target language] for Grade [grade]. Preserve meaning, headings, numbering, tables,symbols, units and technical terms. Do not summarise or omit content.After translating, provide a separate list of technical terms that need review by aqualified subject-language teacher. Do not silently guess unclear words.",
    "variables": [
      "subject",
      "source language",
      "target language",
      "grade"
    ]
  },
  {
    "id": 14,
    "title": "14. Create a classroom story or scenario",
    "category": "Content, Explanation & Media",
    "useWhen": "Introducing a topic through a short narrative.",
    "trainerTip": "",
    "corePrompt": "Act as a creative [subject] teacher.Write a short, age-appropriate classroom story in [language] that introduces[topic] to Grade [grade]. Use inclusive characters and a familiar school or communitysetting. End with 4 discussion questions that lead learners to discover the key idea.Keep the scientific/mathematical facts correct.",
    "variables": [
      "subject",
      "language",
      "topic",
      "grade"
    ]
  },
  {
    "id": 15,
    "title": "15. Prepare a revision summary",
    "category": "Content, Explanation & Media",
    "useWhen": "Helping learners revise before an assessment.",
    "trainerTip": "",
    "corePrompt": "Create a revision sheet for Grade [grade] [subject] covering [topics].Use the attached learning materials. Include key facts, definitions, formulas or rules,one worked example per major concept, common mistakes and 10 quick revision questions.Provide a separate answer key. Highlight any topic not covered in the supplied sources.\n\nPART C – Assessment, feedback and evaluation",
    "variables": [
      "grade",
      "subject",
      "topics"
    ]
  },
  {
    "id": 16,
    "title": "16. Multiple-choice question bank",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Generating MCQs with reliable distractors.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced assessment designer for Sri Lankan Grade [grade] [subject].Using only the supplied learning outcomes and source material, create [number] MCQson [topic]. Each question must have four options and one unambiguously correct answer.Include the answer, explanation, learning outcome assessed and difficulty level.Avoid trick wording, overlapping options and clues to the answer. Check every answer.",
    "variables": [
      "grade",
      "subject",
      "number",
      "topic"
    ]
  },
  {
    "id": 17,
    "title": "17. Structured examination paper",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Creating a structured test paper.",
    "trainerTip": "",
    "corePrompt": "Act as a professional [grade] [subject] examination paper setter.Prepare a [term/test type] paper on [topics] using the attached syllabus and sourcematerials. Include [sections/question types], total marks [marks], suggested duration[time], clear instructions and balanced difficulty. Provide a separate answer key andmarking scheme. Map each question to a learning outcome and flag uncertain alignment.",
    "variables": [
      "grade",
      "subject",
      "term/test type",
      "topics",
      "sections/question types",
      "marks",
      "time"
    ]
  },
  {
    "id": 18,
    "title": "18. Marking scheme and rubric",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Making assessment criteria transparent.",
    "trainerTip": "",
    "corePrompt": "Act as an assessment specialist.Create a marking scheme for the attached [task/question] for Grade [grade] [subject].Total: [marks]. Provide expected answer points, mark allocation, acceptable alternatives,partial-credit guidance and common errors. For open-ended work, create a rubric withclear performance descriptors. Ensure criteria are fair and understandable.",
    "variables": [
      "task/question",
      "grade",
      "subject",
      "marks"
    ]
  },
  {
    "id": 19,
    "title": "19. Formative assessment and exit ticket",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Checking learning during or at the end of a lesson.",
    "trainerTip": "",
    "corePrompt": "Design a 5–10 minute formative assessment for Grade [grade] on [lesson topic].Include 3 diagnostic questions, one application question and one learner reflection.Provide expected answers and explain what each response may reveal about understanding.Suggest what the teacher can do next for learners who have not yet understood.",
    "variables": [
      "grade",
      "lesson topic"
    ]
  },
  {
    "id": 20,
    "title": "20. Analyse common misconceptions",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Planning instruction around likely errors.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced [subject] educator.For Grade [grade] topic [topic], identify common misconceptions that learners may have.For each, provide: the misconception, a diagnostic question, why it may occur,a clear corrective explanation and a short activity to address it.Separate well-established subject knowledge from hypotheses that should be checkedagainst actual learner responses.",
    "variables": [
      "subject",
      "grade",
      "topic"
    ]
  },
  {
    "id": 21,
    "title": "21. Construct a differentiated test",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Providing accessible assessment pathways.",
    "trainerTip": "",
    "corePrompt": "Create three versions of a short assessment for Grade [grade] [subject] on [topic].Version A: additional scaffolding; Version B: expected level; Version C: extension.Keep the same core learning outcomes and comparable assessment purpose.Include instructions, marks, answer key and a note explaining the accessibility changes.Avoid lowering expectations through irrelevant assumptions about learners.",
    "variables": [
      "grade",
      "subject",
      "topic"
    ]
  },
  {
    "id": 22,
    "title": "22. Feedback on anonymised student work",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Giving constructive feedback.",
    "trainerTip": "",
    "corePrompt": "Act as a supportive [subject] teacher.Review this anonymised student response against the supplied success criteria:[insert work with identifying details removed].Identify strengths, one or two priority improvements, and a next-step practice task.Use encouraging, age-appropriate language. Do not infer the learner's ability,motivation or personal circumstances from one piece of work.",
    "variables": [
      "subject",
      "insert work with identifying details removed"
    ]
  },
  {
    "id": 23,
    "title": "23. Item analysis from test results",
    "category": "Assessment, Rubrics & Feedback",
    "useWhen": "Reviewing test quality and learning patterns.",
    "trainerTip": "",
    "corePrompt": "Act as an educational assessment analyst.Using this anonymised question-level dataset [describe columns or attach sample],summarise response patterns, missing data and questions with unexpectedly low or highsuccess rates. Explain possible interpretations without assuming causes.Show formulas and sample calculations. Identify data limitations and recommend whichitems a teacher should inspect manually before changing instruction or marks.\n\nPART D – Inclusion, engagement and classroom practice",
    "variables": [
      "describe columns or attach sample"
    ]
  },
  {
    "id": 24,
    "title": "24. Support multilingual learners",
    "category": "Inclusion, Differentiation & Multilingual",
    "useWhen": "Making language accessible while preserving subject meaning.",
    "trainerTip": "",
    "corePrompt": "Act as a multilingual learning support specialist.Adapt this [subject] explanation for Grade [grade] learners whose strongest languagemay be [language]. Keep key subject terms accurate. Provide a plain-language explanation,a small bilingual vocabulary list, examples and questions that check understanding.Do not assume all learners have the same language proficiency.",
    "variables": [
      "subject",
      "grade",
      "language"
    ]
  },
  {
    "id": 25,
    "title": "25. Universal Design for Learning activity",
    "category": "Inclusion, Differentiation & Multilingual",
    "useWhen": "Offering multiple ways to engage and demonstrate learning.",
    "trainerTip": "",
    "corePrompt": "Act as a Universal Design for Learning (UDL) specialist.For a Grade [grade] lesson on [topic], propose ways learners can access information,engage with the content and demonstrate understanding through different options.Include low-tech and technology-supported alternatives. Keep the learning outcomesconsistent and avoid asking learners to disclose personal or sensitive information.",
    "variables": [
      "grade",
      "topic"
    ]
  },
  {
    "id": 26,
    "title": "26. Low-resource classroom adaptation",
    "category": "Inclusion, Differentiation & Multilingual",
    "useWhen": "Designing activities where equipment is limited.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced teacher in a school with limited resources.Design a practical lesson activity for Grade [grade] [subject] on [topic].Available resources: [list]. Class size: [number]. Duration: [time].Prioritise locally available, low-cost materials. Include safety precautions,group management, alternatives if materials are unavailable and a simple assessment.",
    "variables": [
      "grade",
      "subject",
      "topic",
      "list",
      "number",
      "time"
    ]
  },
  {
    "id": 27,
    "title": "27. Smart Board interactive activity",
    "category": "Inclusion, Differentiation & Multilingual",
    "useWhen": "Planning a touch-enabled classroom activity.",
    "trainerTip": "",
    "corePrompt": "Act as a Smart Board instructional designer.Create a [duration]-minute interactive activity for Grade [grade] [subject] on [topic].Specify what appears on the board, what the teacher does, what learners touch, drag,sort, annotate or solve, and how learning is checked. Include a no-internet fallbackand instructions that can be adapted to the interactive board software available.",
    "variables": [
      "duration",
      "grade",
      "subject",
      "topic"
    ]
  },
  {
    "id": 28,
    "title": "28. Classroom discussion questions",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Encouraging reasoning and dialogue.",
    "trainerTip": "",
    "corePrompt": "Act as a discussion-based learning facilitator.Create 8 open-ended questions for Grade [grade] [subject] on [topic].Sequence them from recall to explanation, application, analysis and evaluation.Provide possible lines of reasoning rather than one rigid answer, plus follow-upquestions that encourage learners to justify their thinking respectfully.",
    "variables": [
      "grade",
      "subject",
      "topic"
    ]
  },
  {
    "id": 29,
    "title": "29. Project and group-work roles",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Making collaborative learning manageable.",
    "trainerTip": "",
    "corePrompt": "Design a group-learning activity for Grade [grade] on [topic] with groups of[number] learners. Assign rotating roles such as facilitator, recorder, resourcemanager and reporter. Provide task steps, time limits, participation checks,individual accountability and a simple group reflection rubric. Make roles inclusive.\n\nPART E – Teacher professional and administrative work",
    "variables": [
      "grade",
      "topic",
      "number"
    ]
  },
  {
    "id": 30,
    "title": "30. Professional email or letter",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Drafting a clear professional communication.",
    "trainerTip": "",
    "corePrompt": "Act as a professional school administration assistant.Draft a [letter/email] to [recipient/role] about [purpose].Context: [confirmed details]. Required action: [action]. Deadline: [date if confirmed].Use a respectful, formal tone suitable for a Sri Lankan school.Do not invent names, reference numbers, dates or policy requirements.Mark missing information as [TO BE CONFIRMED].",
    "variables": [
      "letter/email",
      "recipient/role",
      "purpose",
      "confirmed details",
      "action",
      "date if confirmed",
      "TO BE CONFIRMED"
    ]
  },
  {
    "id": 31,
    "title": "31. Meeting agenda and minutes",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Preparing structured meeting documentation.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced school administrative secretary.Prepare a meeting agenda for [meeting purpose] with [duration].Then, using the supplied notes, draft minutes with attendance only where provided,agenda items, key discussion points, confirmed decisions, action owners and deadlines.Separate decisions from suggestions and list unclear details for confirmation.",
    "variables": [
      "meeting purpose",
      "duration"
    ]
  },
  {
    "id": 32,
    "title": "32. Weekly teaching plan",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Organising weekly preparation and follow-up.",
    "trainerTip": "",
    "corePrompt": "Act as a teaching and learning coach.Create a weekly work plan for a teacher handling [grades/classes/subjects].Include lesson preparation, teaching, marking, learner support, parent communication,record keeping and professional learning. Use the available timetable and deadlinesI provide. Keep the workload realistic and identify tasks that can be batched.",
    "variables": [
      "grades/classes/subjects"
    ]
  },
  {
    "id": 33,
    "title": "33. Parent message",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Writing clear and respectful parent communication.",
    "trainerTip": "",
    "corePrompt": "Draft a respectful message to parents/guardians of Grade [grade] about [topic].Include only these confirmed details: [details].Required parent action: [action and deadline if known].Use clear [language] and a courteous tone. Avoid blame, sensitive student informationor assumptions about family circumstances. Provide a concise version suitable for[WhatsApp/printed notice/email].",
    "variables": [
      "grade",
      "topic",
      "details",
      "action and deadline if known",
      "language",
      "WhatsApp/printed notice/email"
    ]
  },
  {
    "id": 34,
    "title": "34. Teacher self-reflection",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Reflecting on professional practice.",
    "trainerTip": "",
    "corePrompt": "Act as a supportive professional learning mentor.Help me reflect on my recent teaching practice using these notes: [notes].Ask up to five focused questions if needed. Then organise the reflection under:what went well, evidence, challenge, possible explanation, next action and support needed.Use a constructive, non-judgemental tone.",
    "variables": [
      "notes"
    ]
  },
  {
    "id": 35,
    "title": "35. Professional development plan",
    "category": "Classroom Engagement & Activities",
    "useWhen": "Setting a practical teacher learning goal.",
    "trainerTip": "",
    "corePrompt": "Act as a teacher professional development coach.Help me create a [term/annual] development plan focused on [skill/area].Include a measurable goal, baseline, learning activities, resources, practice opportunity,evidence of progress, timeline and reflection points. Make the plan realistic for myteaching workload and identify free or accessible learning options where possible.",
    "variables": [
      "term/annual",
      "skill/area"
    ]
  },
  {
    "id": 36,
    "title": "36. School event plan",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Organising an educational event.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced school event coordinator.Prepare an action plan for [event] on [date if confirmed] at [venue].Include objectives, programme sequence, roles, equipment, communication, accessibility,safety, contingency arrangements and post-event evaluation. Mark all unconfirmed detailsclearly. Do not assume permissions have been granted.\n\nPART F – Research, multimedia and AI-assisted creativity",
    "variables": [
      "event",
      "date if confirmed",
      "venue"
    ]
  },
  {
    "id": 37,
    "title": "37. Analyse a teacher guide or circular",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Extracting actionable information from a source document.",
    "trainerTip": "",
    "corePrompt": "Act as an education document analysis assistant.Analyse the attached official [teacher guide/circular/policy].Summarise its purpose, scope, key requirements, responsible roles, deadlines and actions.For each important point, identify the page or section in the source.Separate direct statements from your interpretation. If the document does not statesomething, say so. Do not create new policy instructions.",
    "variables": [
      "teacher guide/circular/policy"
    ]
  },
  {
    "id": 38,
    "title": "38. NotebookLM source-grounded study guide",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Building a study guide from uploaded references.\n\nUsing only the sources in this notebook, create a study guide for teachers on [topic].Organise it into key ideas, important definitions, practical implications, examples,questions for reflection and a short knowledge check. Link claims to the relevantsource material where possible. Clearly state when the sources do not provide an answer.",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 39,
    "title": "39. Presentation outline",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Planning a teacher-facing presentation.",
    "trainerTip": "",
    "corePrompt": "Act as an instructional presentation designer.Create a [number]-slide presentation outline for [audience] on [topic].For each slide provide: title, one key message, concise slide text, suggested visual,speaker explanation and a question or activity. Use a clear learning progression.Avoid overcrowded slides and unsupported statistics.",
    "variables": [
      "number",
      "audience",
      "topic"
    ]
  },
  {
    "id": 40,
    "title": "40. Educational poster or infographic brief",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Preparing a visual communication brief.",
    "trainerTip": "",
    "corePrompt": "Act as an educational graphic design director.Write a design brief for a poster/infographic about [topic] for [audience].Include headline, short verified messages, visual hierarchy, suggested imagery,colour direction, language requirements and a clear call to action.Ensure all wording is accurate, readable and appropriate for a Sri Lankan school context.Do not fabricate logos, official endorsements or contact details.",
    "variables": [
      "topic",
      "audience"
    ]
  },
  {
    "id": 41,
    "title": "41. Short educational video storyboard",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Planning a short concept video.",
    "trainerTip": "",
    "corePrompt": "Act as an educational video scriptwriter.Create a [duration]-second video storyboard explaining [concept] to Grade [grade]learners in [language]. Provide scene-by-scene visuals, narration, on-screen text,sound direction and a final comprehension question. Keep scientific or mathematicalcontent correct. Use visuals that can be created with available tools and resources.",
    "variables": [
      "duration",
      "concept",
      "grade",
      "language"
    ]
  },
  {
    "id": 42,
    "title": "42. Audio lesson or podcast script",
    "category": "Teaching Materials & Media Production",
    "useWhen": "Creating a short audio learning resource.",
    "trainerTip": "",
    "corePrompt": "Write a [duration]-minute audio lesson for Grade [grade] [subject] on [topic]in [language]. Include a welcoming introduction, clear explanation, local example,short pause-and-think questions, recap and a reminder of the key learning.Use spoken language, explain technical terms and avoid relying on visuals.",
    "variables": [
      "duration",
      "grade",
      "subject",
      "topic",
      "language"
    ]
  },
  {
    "id": 43,
    "title": "43. Research question and literature review plan",
    "category": "Professional Development & Research",
    "useWhen": "Planning a small educational inquiry.",
    "trainerTip": "",
    "corePrompt": "Act as an educational research mentor.Help me refine this classroom or school improvement topic: [topic].Suggest a focused research question, purpose, sub-questions, ethical considerations,possible data sources and a literature search strategy. Do not invent publicationsor citations. Distinguish suggestions from established evidence and remind me toobtain required permissions and protect participant privacy.",
    "variables": [
      "topic"
    ]
  },
  {
    "id": 44,
    "title": "44. Verify AI-generated content",
    "category": "Professional Development & Research",
    "useWhen": "Quality-checking an AI-generated resource.",
    "trainerTip": "",
    "corePrompt": "Act as a curriculum and subject quality reviewer.Review the following AI-generated [resource] for Grade [grade] [subject]:[paste resource].Check factual accuracy, curriculum alignment against the supplied source, calculations,language, age appropriateness, inclusion, bias, copyright/source attribution and clarity.List issues with proposed corrections. Do not approve any claim you cannot verify.Finish with a human-review checklist.\n\nPART G – Activities for training the teachers\n\nActivity 1: Improve a weak prompt\n\nGive participants this weak prompt: “Make a worksheet about plants.”\n\nAsk them to improve it by adding role, grade, subject, language, curriculum context, task, format and constraints.\n\nSuggested improved prompt:\n\nAct as an experienced Sri Lankan Grade 6 Science teacher.Using the attached syllabus extract, prepare a one-page worksheet on parts of a plantfor Tamil-medium learners. Include a labelled diagram task, matching activity, fiveshort questions and an answer key. Use age-appropriate Tamil. Do not include factsoutside the supplied material. Keep the worksheet printable in black and white.\n\nActivity 2: Same task, different roles\n\nAsk participants to use the same topic but change the AI role:\n\nAs a classroom teacher: create a lesson activity.\n\nAs an assessment specialist: create questions and a marking guide.\n\nAs an inclusive education specialist: adapt the activity for varied learning needs.\n\nAs a school leader: identify resources and implementation considerations.\n\nActivity 3: Prompt–review–refine challenge\n\nChoose a genuine, non-confidential task from daily teaching.\n\nWrite a prompt using the five-part formula.\n\nGenerate the first response using an available AI assistant.\n\nCheck at least three things: accuracy, usefulness and safety.\n\nWrite a second prompt that improves a specific weakness.\n\nShare the before-and-after output and explain the human edits.\n\nParticipant prompt design worksheet\n\nROLE  The AI should act as…\n\n________________________________________________________________________________\n\nCONTEXT  My grade, subject, learner profile, curriculum and language are…\n\n________________________________________________________________________________\n\nTASK  I want the AI to…\n\n________________________________________________________________________________\n\nFORMAT  The output should be presented as…\n\n________________________________________________________________________________\n\nCONSTRAINTS  It must include / avoid / verify…\n\n________________________________________________________________________________\n\nREVIEW  I will check the output for…\n\n________________________________________________________________________________\n\nResponsible-use checklist for every prompt\n\n☐  I have not entered identifiable student or confidential staff information into an unapproved service.\n\n☐  I have supplied an authoritative source where curriculum or policy accuracy matters.\n\n☐  I have checked facts, calculations, dates, references and translations.\n\n☐  I have checked the resource for bias, accessibility and age appropriateness.\n\n☐  I have reviewed copyright, permissions and attribution requirements.\n\n☐  A responsible human has edited and approved the final material.\n\nClosing message for participants\n\nThe purpose of prompt training is not to memorise 50 instructions. It is to learn how to describe a task clearly, give AI the right context, evaluate its response and improve it. A skilled educator does not accept an AI answer blindly. The educator uses professional knowledge to question, adapt and approve the result.\n\nEmpowering Teachers. Transforming Classrooms. Shaping the Future.\n\nPART H – PROMPTS THAT BUILD REAL INTERACTIVE ACTIVITIES AND AI-CREATED LESSONS\n\nImportant distinction: A prompt that says “design an activity” may produce a written lesson plan. If you want a working resource, explicitly ask the AI to BUILD and RETURN the finished artifact (for example, a complete offline HTML file, a playable quiz, an editable slide deck, or a platform-ready activity). Name the required output, interactions, feedback, accessibility needs and testing requirements.\n\nBefore using these prompts: Replace the bracketed fields. Attach the relevant Sri Lankan syllabus, teacher guide or textbook pages when needed. If the AI tool cannot create or attach the requested file, ask it to state that limitation and provide the complete source in clearly labelled sections rather than pretending the resource has been built.",
    "variables": [
      "resource",
      "grade",
      "subject",
      "paste resource"
    ]
  },
  {
    "id": 51,
    "title": "51. Build a complete interactive Smart Board activity (offline HTML)",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Creating a touch-friendly activity that learners can use directly on an interactive flat panel.",
    "trainerTip": "Demonstrate the difference between an activity plan and a working learner-facing application. Ask the AI to attach the HTML file and test it before the workshop.",
    "corePrompt": "Act as an expert educational game developer and Sri Lankan [GRADE] [SUBJECT] teacher. BUILD a complete, working, self-contained interactive activity for [TOPIC] for [DURATION] minutes. Do not give me a lesson plan, instructions, a storyboard or a description only.OUTPUT: Create and provide one complete downloadable HTML file containing all HTML, CSS and JavaScript in the same file. It must run by opening the file in a modern browser, work without internet, external libraries, accounts or APIs, and fit a 16:9 interactive display.LEARNING: Use these learning outcomes: [OUTCOMES]. Use the attached curriculum/teacher-guide extract as the source of truth.INTERACTIONS: Include at least three meaningful learner actions such as tap-to-select, drag-and-drop, sorting, matching, sequencing, drawing/annotating, moving objects or entering an answer. Include clear instructions, a Check Answer button, immediate explanatory feedback, score/progress, Try Again, Reset and Next Challenge.DESIGN: Large readable text, high contrast, large touch targets, no hover-only controls, minimal typing, clear Sinhala/Tamil/English font support as required, and no tiny controls. Include teacher facilitation notes in a collapsible panel.QUALITY: Test every button and interaction, check the answers and calculations, prevent accidental page scrolling during touch dragging, and ensure the activity works offline. If any requested feature cannot be implemented, explain it honestly. Return the actual file, not merely code fragments.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "DURATION",
      "OUTCOMES"
    ]
  },
  {
    "id": 52,
    "title": "52. Create a drag-and-drop sorting game",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Teaching classification, grouping, categorising or identifying correct relationships.",
    "trainerTip": "",
    "corePrompt": "Build a playable drag-and-drop learning game for [GRADE] [SUBJECT], topic [TOPIC]. Learners must drag [ITEMS] into the correct [CATEGORIES/AREAS]. Generate [NUMBER] rounds with age-appropriate examples.Return a complete downloadable, offline HTML file with embedded CSS and JavaScript—not a written guide. Make it work with both finger touch and mouse. Include large draggable cards, clearly labelled drop zones, visual indication of a valid drop, automatic checking, explanation for each answer, score, progress, reset and a final result screen. Add a tap-to-select-then-tap-a-category alternative for devices where dragging is difficult. Use [LANGUAGE]. Check all category-answer mappings and test all interactions before delivering.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "ITEMS",
      "CATEGORIES/AREAS",
      "NUMBER",
      "LANGUAGE"
    ]
  },
  {
    "id": 53,
    "title": "53. Create an interactive quiz game with levels",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Turning a topic revision lesson into a playable classroom quiz.",
    "trainerTip": "",
    "corePrompt": "Create a complete playable quiz game for [GRADE], [SUBJECT], [TOPIC], in [LANGUAGE], based on the attached source. Build [NUMBER] questions across easy, medium and challenging levels. Include multiple-choice, true/false and short-answer or matching questions where suitable.Do not return only questions or a lesson plan. Deliver a working, self-contained offline HTML game file. Include a start screen, learner/team name field (optional), level selection, one question at a time, answer selection, Check/Submit, instant feedback with a short explanation, score, progress indicator, timer that can be turned off, review of incorrect answers and restart. Make it touchscreen friendly and usable on a projector or Smart Board. Do not reveal answers before submission. Verify every answer against the supplied source and test the game.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "LANGUAGE",
      "NUMBER"
    ]
  },
  {
    "id": 54,
    "title": "54. Build an interactive mathematics manipulative or simulation",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Helping learners explore mathematical ideas by moving or changing visual objects.",
    "trainerTip": "",
    "corePrompt": "Act as a mathematics learning-technology designer. Build an interactive [GRADE] mathematics simulation for [TOPIC] using visual manipulatives. Learners should be able to [MOVE/CHANGE/COMPARE] objects and immediately see how the mathematical result changes.Include a guided discovery challenge, at least three learner-controlled variables or actions, a visible working area, numerical feedback, a Check Understanding question and a reset option. Explain the mathematical rule only after learners have had a chance to explore. Use accurate calculations and age-appropriate notation.Deliver a complete downloadable single-file HTML/CSS/JavaScript application that works offline, with large touch controls and no external dependencies. Do not provide only instructions. Test the calculations, controls and feedback.",
    "variables": [
      "GRADE",
      "TOPIC",
      "MOVE/CHANGE/COMPARE"
    ]
  },
  {
    "id": 55,
    "title": "55. Create a virtual science experiment",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Allowing learners to explore a safe scientific process when physical equipment is limited.",
    "trainerTip": "",
    "corePrompt": "Build a browser-based virtual experiment for [GRADE] Science, topic [TOPIC]. The learner must be able to change [VARIABLES], observe [OUTCOMES], record observations in a simple results table and answer prediction and conclusion questions.Use scientifically accurate relationships and clearly distinguish a simplified simulation from a real laboratory experiment. Include safety notes where relevant, a reset experiment button, guided and free-exploration modes, instant feedback and a teacher discussion prompt.Return a complete offline HTML file with embedded CSS and JavaScript that can be opened directly on a Smart Board. Include touch-friendly controls, accessible labels and a no-internet design. Do not return a lesson plan alone. Test the simulation and all displayed values.",
    "variables": [
      "GRADE",
      "TOPIC",
      "VARIABLES",
      "OUTCOMES"
    ]
  },
  {
    "id": 56,
    "title": "56. Create an interactive lesson with teaching, practice and assessment",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Building a complete digital lesson learners can work through, not merely a teacher's lesson outline.",
    "trainerTip": "",
    "corePrompt": "Create a complete interactive digital lesson for [GRADE] [SUBJECT], topic [TOPIC], in [LANGUAGE], using the attached curriculum sources. The lesson must include: (1) an engaging starter question, (2) a concise explanation with visual examples, (3) a worked example, (4) learner-controlled practice, (5) a challenge task, and (6) a short assessment with feedback.OUTPUT REQUIREMENT: Build the actual learner-facing lesson as a self-contained downloadable HTML file, not a written lesson plan. Add Previous/Next navigation, progress, large touch controls, answer checking, hints, explanations and a final score or completion summary. Include teacher notes and suggested timing in a separate panel. It must work offline and contain no external dependencies. Check curriculum accuracy, language and every interaction before delivery.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "LANGUAGE"
    ]
  },
  {
    "id": 57,
    "title": "57. Create an interactive lesson slide deck",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Preparing a lesson presentation with learner participation built into the slides.",
    "trainerTip": "",
    "corePrompt": "Create an editable [NUMBER]-slide lesson presentation for [GRADE] [SUBJECT], [TOPIC], [LANGUAGE]. Use the attached syllabus and teacher guide. This must be a teaching resource, not a presentation about how to teach.Include a hook, learning outcomes, concept explanation, diagrams or worked examples, at least three learner participation moments, formative checks, a short recap and an exit ticket. Add speaker notes with teacher instructions and expected answers. Use clear large text suitable for a Smart Board.Return an editable PowerPoint (.pptx) file. Where actual click-based interactions are supported, include them; otherwise clearly label the learner response moments and provide a separate interactive HTML companion. Do not claim that static slides are fully interactive. Verify content and answer keys.",
    "variables": [
      "NUMBER",
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "LANGUAGE"
    ]
  },
  {
    "id": 58,
    "title": "58. Create a matching-pairs activity",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Practising vocabulary, symbols, definitions, concepts, dates, examples or translations.",
    "trainerTip": "",
    "corePrompt": "Build a matching-pairs activity for [GRADE] [SUBJECT], topic [TOPIC]. Match [TERM/IMAGE/SYMBOL/QUESTION] with [DEFINITION/MEANING/ANSWER/EXAMPLE]. Create [NUMBER] pairs and [NUMBER] rounds, using [LANGUAGE].Deliver a complete playable offline HTML file, not a written activity description. Learners must tap one item in the first column and its matching item in the second column. Show selected states, confirm correct matches, explain incorrect attempts, prevent duplicate matches, display progress and score, and include Reset and Play Again. Make it touch-friendly, visually clear and keyboard accessible. Verify every pair and test all interactions.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "TERM/IMAGE/SYMBOL/QUESTION",
      "DEFINITION/MEANING/ANSWER/EXAMPLE",
      "NUMBER",
      "LANGUAGE"
    ]
  },
  {
    "id": 59,
    "title": "59. Create a sequencing and process-order activity",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Teaching procedures, historical events, life cycles, algorithms or stages of a process.",
    "trainerTip": "",
    "corePrompt": "Build an interactive sequencing activity for [GRADE] [SUBJECT], topic [TOPIC]. Provide [NUMBER] steps or events in mixed order. Learners must arrange them into the correct sequence using drag-and-drop or tap-to-move controls.Include a clear task instruction, numbered sequence slots, Check Sequence, instant feedback, explanation of the correct order, hints, score and reset. Include at least [NUMBER] rounds with increasing challenge. Return a complete single-file offline HTML application. Ensure the activity works with touch and mouse and provide a tap-based alternative to dragging. Do not provide only a plan. Validate the sequence against the supplied source.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "NUMBER"
    ]
  },
  {
    "id": 60,
    "title": "60. Create an interactive diagram labelling activity",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Teaching parts of a system, map, structure, equipment or scientific diagram.",
    "trainerTip": "",
    "corePrompt": "Create a learner-facing interactive labelling activity for [GRADE] [SUBJECT], topic [TOPIC]. Use a clear original diagram or schematic of [DIAGRAM SUBJECT] and provide [NUMBER] labels. Learners should place labels on the correct locations or choose a location and then its label.Build a complete offline HTML file with a large diagram, draggable or tap-to-place labels, Check Answers, clear feedback, hints, score and reset. If a precise scientific or geographic diagram cannot be drawn reliably, use a clean schematic and state that it is schematic. Include accessible text descriptions. Verify label positions and terminology. Do not return only teacher instructions.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "DIAGRAM SUBJECT",
      "NUMBER"
    ]
  },
  {
    "id": 61,
    "title": "61. Create a branching scenario or decision-making activity",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Developing critical thinking, problem-solving, citizenship, health or real-life decision skills.",
    "trainerTip": "",
    "corePrompt": "Build an interactive branching scenario for [GRADE] [SUBJECT/LEARNING AREA], topic [TOPIC]. Present a realistic age-appropriate situation and let learners choose between [NUMBER] options at each decision point. Each choice must lead to a relevant consequence, explanation or next decision.Deliver a complete playable offline HTML file with a start screen, scenario text, large choice buttons, branching paths, feedback explaining the reasoning, a progress indicator, and a final reflection question. Avoid shaming learners; show that choices can have different consequences. Include teacher discussion prompts. Test every branch and ensure no dead ends. Do not provide only a story outline.",
    "variables": [
      "GRADE",
      "SUBJECT/LEARNING AREA",
      "TOPIC",
      "NUMBER"
    ]
  },
  {
    "id": 62,
    "title": "62. Create an interactive language learning activity",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Practising vocabulary, grammar, reading comprehension, sentence building or language use.",
    "trainerTip": "",
    "corePrompt": "Build an interactive [SINHALA/TAMIL/ENGLISH/OTHER LANGUAGE] activity for [GRADE] learners on [TOPIC/SKILL]. Include [ACTIVITY TYPES: sentence ordering, word matching, vocabulary sorting, comprehension questions, spelling or grammar correction]. Use natural, age-appropriate language and correct script rendering.Return a complete offline HTML file with embedded CSS and JavaScript. Include large text, suitable fonts and line spacing, touch-friendly actions, hints, answer checking, explanations, progress, score and retry. Do not transliterate unless requested. If the language uses a complex script, check that conjuncts, vowel signs and punctuation render correctly. Include teacher notes and verify every answer. Do not return a lesson plan alone.",
    "variables": [
      "SINHALA/TAMIL/ENGLISH/OTHER LANGUAGE",
      "GRADE",
      "TOPIC/SKILL",
      "ACTIVITY TYPES: sentence ordering, word matching, vocabulary sorting, comprehension questions, spelling or grammar correction"
    ]
  },
  {
    "id": 63,
    "title": "63. Create an interactive map, timeline or data explorer",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Helping learners explore geography, history, social studies or data patterns.",
    "trainerTip": "",
    "corePrompt": "Build an interactive [MAP/TIMELINE/CHART/DATA EXPLORER] for [GRADE] [SUBJECT], topic [TOPIC], in [LANGUAGE]. Use only the supplied or verified facts. Learners should be able to select locations/events/data points and reveal concise information, answer questions and compare at least [NUMBER] items.Deliver a complete offline HTML file. If accurate map boundaries or geographic data are not available, use a clearly labelled schematic rather than inventing geography. Include a legend, navigation, touch-friendly controls, questions, feedback and reset. Explain data sources in a small teacher reference panel. Do not return only an outline. Verify dates, labels, units and values.",
    "variables": [
      "MAP/TIMELINE/CHART/DATA EXPLORER",
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "LANGUAGE",
      "NUMBER"
    ]
  },
  {
    "id": 64,
    "title": "64. Turn a textbook page into an interactive learning resource",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Transforming a supplied textbook extract into an active learner resource.\n\nRead the attached textbook pages for [GRADE] [SUBJECT], [TOPIC]. Extract the key concepts, vocabulary, examples and diagrams without copying long passages unnecessarily. Build a new interactive learning resource that teaches and checks the same learning objectives.Create: a short explanation in your own words, [NUMBER] interactive tasks using suitable formats (matching, sorting, multiple choice, sequencing, annotation or simulation), hints, instant feedback and a final knowledge check. Keep all facts aligned with the supplied textbook and flag any unclear text or image.Return a complete downloadable offline HTML file, not just a summary or worksheet. Include page references in teacher notes so the teacher can verify the source. Test all interactions and answers.",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 65,
    "title": "65. Create an adaptive practice activity with differentiated levels",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Supporting learners who need different levels of challenge in the same classroom.",
    "trainerTip": "",
    "corePrompt": "Build an interactive practice application for [GRADE] [SUBJECT], topic [TOPIC], aligned with the attached curriculum source. Include three pathways: Foundation, Core and Challenge. Start with a short diagnostic question and recommend a pathway based on the response, while allowing the learner or teacher to choose another level.Each pathway must include [NUMBER] tasks, hints, immediate feedback, explanations and a completion check. Use the same core learning outcome but vary scaffolding and complexity. Do not label learners negatively or permanently assign ability.Deliver a complete offline HTML file with large touch controls, progress, score by pathway and reset. Include teacher guidance for using results to plan support. Check answer accuracy and test every pathway.",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "NUMBER"
    ]
  },
  {
    "id": 66,
    "title": "66. Create a complete teacher-ready lesson package plus interactive companion",
    "category": "Interactive Activities & AI Games (Build Prompts)",
    "useWhen": "Producing both the instructional plan and a usable digital resource for one lesson.",
    "trainerTip": "",
    "corePrompt": "Act as an experienced Sri Lankan [GRADE] [SUBJECT] teacher and learning-technology developer. Using the attached syllabus, teacher guide and textbook extract, prepare a complete lesson on [TOPIC] for [DURATION] minutes in [LANGUAGE].DELIVER TWO DISTINCT OUTPUTS:A. A teacher-ready lesson plan: learning outcomes, prior knowledge, resources, lesson stages with timings, teacher actions, learner actions, assessment evidence, differentiation and homework.B. A real learner-facing interactive companion: build a complete self-contained offline HTML file with at least three meaningful interactions, answer checking, feedback, progress, reset and teacher notes.Do not substitute a description of the digital resource for the actual working file. Ensure the lesson plan and application use the same examples, vocabulary and learning outcomes. Check curriculum alignment, calculations, translations and all interactive functions. State any limitations honestly.\n\nQUICK GUIDE – HOW TO GET A REAL INTERACTIVE RESOURCE FROM AI",
    "variables": [
      "GRADE",
      "SUBJECT",
      "TOPIC",
      "DURATION",
      "LANGUAGE"
    ]
  },
  {
    "id": 1,
    "title": "1. Use build language – Say “BUILD the working activity and return the file”, not only “design an activity” or “give me ideas”.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 2,
    "title": "2. Specify the deliverable – Name the required output: downloadable HTML, editable PPTX, Google Forms quiz, platform-ready quiz, or another supported format.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 3,
    "title": "3. Describe learner actions – State exactly what learners will tap, drag, sort, match, move, annotate, calculate, choose or create.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 4,
    "title": "4. Require feedback – Ask for Check Answer, immediate feedback, explanations, hints, score, progress, retry and reset.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 5,
    "title": "5. Plan for the classroom – Specify grade, subject, topic, language, duration, class size, Smart Board/touch use, internet availability and accessibility.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 6,
    "title": "6. Ground it in trusted sources – Attach the Sri Lankan syllabus, teacher guide and textbook pages. Ask the AI to flag missing or unclear information.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 7,
    "title": "7. Ask for testing – Require the AI to test buttons, touch interactions, answer keys, calculations, navigation and offline operation.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "",
    "variables": []
  },
  {
    "id": 8,
    "title": "8. Verify the result yourself – Open the delivered file on the actual classroom device, test it, review content and make teacher-led corrections before use.",
    "category": "Lesson & Unit Planning",
    "useWhen": "",
    "trainerTip": "",
    "corePrompt": "A reusable final instruction to append to any activity prompt\n\nIMPORTANT: I need the actual finished learner-facing resource, not a guide explaining how I could make it. Build the requested activity in the specified output format and provide the complete file. Do not use pseudocode, placeholders or non-functional buttons. Test the resource and report any limitations.\n\nTrainer demonstration: the same request, two different outcomes\n\nPlanning-only request: “Design a 15-minute interactive activity for Grade 8 Mathematics on Number Patterns.”\n\nBuild request: “Build and deliver a working offline HTML activity for Grade 8 Number Patterns with tap-to-answer, drag-to-sort, rule discovery, automatic feedback, score and reset. Return the complete tested file, not a lesson plan.”\n\nM. M. Sameem | Teacher Digital Transformation Trainer",
    "variables": []
  },
  {
    "id": 101,
    "title": "Code Debugger & Refactor",
    "category": "Coding & Technical",
    "useWhen": "When you have a bug or want to improve code quality, performance, and readability.",
    "trainerTip": "Provide both the error message and the code block for highest accuracy.",
    "corePrompt": "Act as a Senior [programming language] engineer and code reviewer.\nReview and debug the following code:\n`[programming language]\n[code to review]\n`\nContext / Expected behavior: [expected behavior]\nObserved issue / error: [error message or bug description]\n\nPlease provide:\n1. Root cause explanation of the issue.\n2. Clean, optimized and bug-free refactored version with inline comments.\n3. Best practices to prevent this issue in the future.",
    "variables": [
      "programming language",
      "code to review",
      "expected behavior",
      "error message or bug description"
    ]
  },
  {
    "id": 102,
    "title": "Engaging Social Media / Announcement Post",
    "category": "Communication & Social Media",
    "useWhen": "Creating compelling announcements, newsletter sections, or LinkedIn/Facebook updates.",
    "trainerTip": "Specify the target audience clearly to get the right tone of voice.",
    "corePrompt": "Act as a master digital content strategist.\nDraft an engaging [platform: e.g. LinkedIn, Facebook, Newsletter] post about [announcement or topic].\nTarget Audience: [target audience]\nTone of Voice: [tone: e.g. inspiring, professional, friendly, energetic]\nKey takeaways / Call to action: [call to action or link]\nLanguage: [language]\n\nInclude:\n- Hook in the first 2 lines\n- Clear bullet points for readability\n- 3-5 relevant hashtags\n- Compelling concluding question to spark comments.",
    "variables": [
      "platform: e.g. LinkedIn, Facebook, Newsletter",
      "announcement or topic",
      "target audience",
      "tone: e.g. inspiring, professional, friendly, energetic",
      "call to action or link",
      "language"
    ]
  },
  {
    "id": 103,
    "title": "Executive Summary & Action Items",
    "category": "Professional Development & Research",
    "useWhen": "Synthesizing meeting notes, reports, or long articles into high-impact executive summaries.",
    "trainerTip": "Paste the raw text directly in the document extract field.",
    "corePrompt": "Act as an executive chief of staff.\nSummarize the following document/transcript into a crisp 1-page executive briefing:\n\n[document or transcript text]\n\nFocus on:\n1. Core objective & key findings (3-5 bullet points)\n2. Immediate decisions required\n3. Action items table with [Owner / Task / Priority]\n4. Potential risks and mitigation recommendations.",
    "variables": [
      "document or transcript text"
    ]
  },
  {
    "id": 104,
    "title": "Concept Explainer Video Script & Scene Storyboard",
    "category": "Educational Video & Multimedia Creation",
    "useWhen": "Creating a complete educational video script with narration, scene descriptions, on-screen text, and B-roll cues for InVideo, Canva, or YouTube.",
    "trainerTip": "Recommend teachers paste the generated narration directly into InVideo AI or Canva Video editor.",
    "corePrompt": "Act as an expert educational video producer and instructional designer.\nCreate a complete, timed educational video script and visual storyboard for a [duration]-minute video on [topic] designed for [grade] [subject] students in [language] medium.\n\nVisual Style: [visual style: e.g. Whiteboard animation, Real-world documentary, Dynamic motion graphics]\nNarrator Voice: [narrator tone: e.g. Enthusiastic teacher, Calm mentor, Curious peer]\nCore Learning Takeaway: [core takeaway or concept to master]\n\nDeliver the response in this exact structured format ready for video editing or an AI video generator:\n\n1. Video Overview:\n- Title: Catchy curiosity-driven title\n- Hook (first 5 seconds): Surprising real-world question or visual problem\n- Core takeaway: The one principle learners must remember\n\n2. Scene-by-Scene Storyboard Table:\n- Scene # & Timecode (e.g. 0:00 - 0:25)\n- Visual & B-Roll Description (what appears on screen, camera movement, diagrams)\n- On-Screen Text & Keywords (pop-up labels, equations, vocabulary callouts)\n- Spoken Narration Script (word-for-word voiceover script at an easy-to-follow pace)\n- Sound Effects & Background Music mood\n\n3. Review & Pause-Point Check (final 30 seconds):\n- 2 quick pause-and-think check questions for students\n- Call to action (prompt to take notes or do an activity)\n\n4. One-Paragraph Prompt for InVideo AI / HeyGen:\nA condensed single-paragraph prompt summarizing scenes, visual tone, and voice style ready to copy-paste directly into InVideo AI.",
    "variables": [
      "duration",
      "topic",
      "grade",
      "subject",
      "language",
      "visual style: e.g. Whiteboard animation, Real-world documentary, Dynamic motion graphics",
      "narrator tone: e.g. Enthusiastic teacher, Calm mentor, Curious peer",
      "core takeaway or concept to master"
    ]
  },
  {
    "id": 105,
    "title": "InVideo AI Direct Educational Prompt (60-Sec Micro-Lesson)",
    "category": "Educational Video & Multimedia Creation",
    "useWhen": "Generating an automated video in InVideo AI with synchronized voiceover, stock footage, and kinetic subtitles.",
    "trainerTip": "Copy the output directly into ai.invideo.io to generate a full video with automated B-roll.",
    "corePrompt": "Act as an AI video prompt engineer specializing in educational micro-learning.\nGenerate an optimized, direct InVideo AI prompt to create an engaging [duration]-second educational video about [topic] for [grade] [subject] learners in [language] medium.\n\nVisual Theme: [visual theme: e.g. High-energy science documentary, Clean minimalist graphic, Classroom animation]\nVoiceover Style: [voiceover style: e.g. Warm British female teacher, Energetic American male educator, Clear bilingual narrator]\nKey Lesson Focus: [key concept to explain]\n\nOutput format:\nProvide a single, comprehensive prompt paragraph crafted specifically for InVideo AI's prompt box:\n- Directive: \"Create a [duration]-second educational video explaining [topic]...\"\n- Visual pacing, B-roll stock footage instructions, and transitions\n- Voiceover gender, accent, tone, and pacing (e.g. 130 words per minute)\n- On-screen caption styling and keyword highlighting\n- Background music genre and volume level (subtle, uplifting)\n\nFollowed by 3 suggested YouTube Shorts/TikTok titles and 5 curriculum hashtags.",
    "variables": [
      "duration",
      "topic",
      "grade",
      "subject",
      "language",
      "visual theme: e.g. High-energy science documentary, Clean minimalist graphic, Classroom animation",
      "voiceover style: e.g. Warm British female teacher, Energetic American male educator, Clear bilingual narrator",
      "key concept to explain"
    ]
  },
  {
    "id": 106,
    "title": "AI Teacher Avatar Micro-Lecture Script (HeyGen / Synthesia)",
    "category": "Educational Video & Multimedia Creation",
    "useWhen": "Generating a talking-head AI teacher video lecture with natural gesture markers, clear pacing, and concept checks.",
    "trainerTip": "Paste into HeyGen or Synthesia. The bracketed cues indicate gestures for the digital avatar.",
    "corePrompt": "Act as an instructional designer creating a script for a digital AI Teacher Avatar in HeyGen or Synthesia.\nWrite a natural, conversational video lecture script for a [duration]-minute lesson on [topic] designed for [grade] [subject] in [language] medium.\n\nTeacher Persona: [teacher persona: e.g. Encouraging, highly knowledgeable, relatable]\nKey Misconception to Clarify: [common student mistake or misconception]\nLesson Objective: [lesson objective]\n\nScript Structure:\n1. Hook & Warm Welcome (0:00 - 0:30): Greet the class, ask a thought-provoking challenge question. [smile warmly, gesture to camera]\n2. Concept Breakdown with Everyday Analogy (0:30 - 2:00): Explain the core idea using an everyday analogy familiar to learners. [gesture with hands, pause for emphasis]\n3. Step-by-Step Worked Example (2:00 - 3:30): Walk through a problem or case study with clear step-by-step reasoning. [point to screen graphic]\n4. Common Trap to Avoid (3:30 - 4:15): Highlight what learners typically get wrong and how to check work.\n5. Summary & Action Challenge (4:15 - 5:00): Summarize the key rule and give an immediate notebook task.\n\nInclude explicit avatar gesture notes in brackets like [smiles], [pauses 1 second], [points to diagram on right].",
    "variables": [
      "duration",
      "topic",
      "grade",
      "subject",
      "language",
      "teacher persona: e.g. Encouraging, highly knowledgeable, relatable",
      "common student mistake or misconception",
      "lesson objective"
    ]
  },
  {
    "id": 107,
    "title": "NotebookLM Source Document & Audio Overview Brief",
    "category": "Educational Video & Multimedia Creation",
    "useWhen": "Formatting lesson content or textbook extracts into Google NotebookLM to generate conversational Audio Overviews (podcasts) and interactive study guides.",
    "trainerTip": "Upload the resulting formatted text into NotebookLM and click 'Generate Audio Overview' to create a 2-host podcast discussion.",
    "corePrompt": "Act as an expert curriculum curator preparing source text for Google NotebookLM.\nFormat and enrich the following notes on [topic] for [grade] [subject] into an optimized primary source document to generate a high-yield Audio Overview (conversational podcast) and study guide.\n\nRaw Lesson Notes / Syllabus Extract:\n[syllabus extract or notes]\n\nTarget Discussion Tone: [podcast tone: e.g. Dynamic intellectual debate between two teachers, Engaging science podcast, High-school exam revision]\nLanguage Medium: [language]\nCore Questions to Address: [key questions the AI podcast hosts should debate]\n\nProvide the output in 3 clean markdown sections ready to copy-paste into NotebookLM:\n1. Executive Context & Study Guide Brief: Overview of grade level, curriculum competencies, and target learning outcomes.\n2. Deep-Dive Curriculum Content: Explicit definitions, historical/scientific context, step-by-step mechanisms, and real-world Sri Lankan or global applications.\n3. Provocative Discussion Prompts: 5 deep-dive questions, counter-intuitive facts, and debate angles that will prompt the NotebookLM AI hosts to have a rich, natural conversation.",
    "variables": [
      "topic",
      "grade",
      "subject",
      "syllabus extract or notes",
      "podcast tone: e.g. Dynamic intellectual debate between two teachers, Engaging science podcast, High-school exam revision",
      "language",
      "key questions the AI podcast hosts should debate"
    ]
  },
  {
    "id": 108,
    "title": "Flipped Classroom 5-Minute Video with Interactive Checks",
    "category": "Educational Video & Multimedia Creation",
    "useWhen": "Creating a pre-class video for students to watch before class with embedded pause-and-solve check questions.",
    "trainerTip": "Use in Edpuzzle or YouTube with embedded multiple-choice checkpoint questions.",
    "corePrompt": "Act as a flipped classroom pioneer.\nDevelop an engaging [duration]-minute pre-lesson video script on [topic] for [grade] [subject] learners in [language] medium.\n\nPrerequisite Knowledge: [what students already know]\nNew Core Concept: [new skill or concept to introduce]\nNext Day Classroom Workshop Activity: [tomorrow's in-class active workshop]\n\nStructure:\n1. The \"Why This Matters\" Teaser (1 Minute): Connect the concept to a real-world scenario or mystery.\n2. Core Concept in 3 Simple Steps (2.5 Minutes): Clear visuals, key vocabulary highlighted, and step-by-step explanation.\n3. Embedded Video Pause-Point (30 Seconds): \"Pause the video right now. Take out your notebook and solve this challenge before continuing.\"\n4. Solution Reveal & Common Mistake Analysis (45 Seconds): Show how to solve it and address common pitfalls.\n5. Tomorrow's Classroom Mission (15 Seconds): Tell students what notes to bring for tomorrow's interactive team activity.",
    "variables": [
      "duration",
      "topic",
      "grade",
      "subject",
      "language",
      "what students already know",
      "new skill or concept to introduce",
      "tomorrow's in-class active workshop"
    ]
  }
];
