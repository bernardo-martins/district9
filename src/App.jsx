import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BookOpen, Bot, BrainCircuit, Check, CircleDollarSign, Database, FileText, Menu, MessageSquareText, Search, ShieldCheck, X, Zap, Workflow, UserRound, GraduationCap, Camera, ScanLine, PackageCheck, RefreshCw, BarChart3, Send } from 'lucide-react'

const LanguageContext = createContext(null)

const languageCopy = {
  en: {
    language: 'Language', tagline: "AI for real-world problems", navServices: 'What we do', navSectors: 'Sectors', navAbout: 'About Bernardo', blogTitle: 'Blog', blogEmpty: 'No posts yet.', blogDescription: 'Notes on the projects and research behind District9.', talk: "Book a meeting", openNavigation: 'Open navigation', closeNavigation: 'Close navigation', siteTitle: 'District9 | We put AI to work in your business', siteDescription: "District9 helps teams connect AI to their existing tools, automate repetitive work, and build custom software for real operational needs.",
    heroEyebrow: 'AI & AUTOMATION STUDIO · LISBON + VIENNA', heroTitle: 'We put AI to work', heroEmphasis: 'in your business.', heroLead: 'We help teams connect AI to the tools they already use, simplify everyday tasks, and build tailored software when existing tools are not enough.', heroContact: "Book a meeting", heroServices: 'Explore our services',
    servicesKicker: 'WHAT WE DO', servicesTitle: 'AI. Automation. Solutions.', servicesLead: 'Every project starts with a real need. We listen to your team, find out where we can help, and work out a practical way forward.',
    engagements: [
      { title: 'Integrate AI', text: 'Add useful AI capabilities to the systems and tools your organization already uses.', points: ['AI assistants', 'Knowledge search and Q&A', 'Existing software integration', 'Private and local AI options'] },
      { title: 'Automate work', text: 'Take repetitive steps out of everyday work, giving your team more time for the things that need their attention.', points: ['Document processing', 'Reporting automation', 'Administrative workflows', 'Data movement and validation'] },
      { title: 'Solve problems', text: 'Build simple, focused software when the tools already available do not quite solve the problem.', points: ['Understand the problem and workflow', 'Build a useful first version', 'Try it with the people who will use it', 'See what is working and what is not'] },
    ],
    sectorsKicker: 'FOCUS SECTORS', sectorsTitle: 'Technology in context.', sectorsLead: "We focus on areas where better access to information and smoother workflows can make a practical difference.",
    sectors: [
      { name: 'Finance & Insurance', text: "Set a follow-up window for unanswered client emails and review the cases flagged after Gmail syncs." },
      { name: 'Education', text: "Explore how an offline lesson on volcanic mountains becomes a guided conversation grounded in the course material." },
      { name: 'Robotics R&D', text: "Watch a simulated mobile robot pick up a ball and search for its matching bin." },
      { name: 'Quantitative Finance R&D', text: "Explore a Nasdaq-100 futures strategy and a separate S&P 500 value study." },
    ],
    insuranceSectorAria: 'View the insurance project', educationSectorAria: 'View the KAWA education project', roboticsSectorAria: 'View the robotics research and development project', quantSectorAria: 'View the quantitative finance research projects',
    quantBack: 'Back to District9', quantEyebrow: 'DISTRICT9 · QUANTITATIVE FINANCE', quantMetaTitle: 'Quantitative Finance Research | District9', quantTitle: 'Quantitative finance.', quantEmphasis: 'Research before conclusions.', quantLead: 'Explore systematic market ideas through transparent backtests, clear cost assumptions, and careful evaluation. These are exploratory research projects, not promises of investment returns.', quantCta: 'Discuss a project', quantNoteTitle: 'Research, not a return forecast.', quantNoteText: 'Historical and simulated results do not predict future performance. The projects shown here do not place live trades.', valueCurve: "Both series start at 100 in January 2022. By January 2026 the strategy reached 130.49 after modeled costs, compared with 143.01 for SPY. Each point marks an annual rebalance date. This run held six stocks and 40% cash.", quantCurve: "Daily cumulative net P&L for one Nasdaq-100 futures contract. The July 2024–July 2026 backtest gained $233,152.50 after assumed costs, with a maximum drawdown of $62,055. A later six-session paper test lost $18,792.50. Each contract bought or sold costs $7.50 in the simulation: a $2.50 fee plus 0.25 points of slippage at $20 per point. The historical run traded 2,735 contract sides, deducting $20,512.50 from gross P&L of $253,665.", quantProjects: [
      { label: 'NQ FUTURES · STRATEGY RESEARCH', title: "Nasdaq-100 futures on five-minute bars", text: "The strategy looks for reversals on a five-minute chart. It waits 40 minutes to confirm a recent high or low. The first break sets the direction. It only enters a trade when the price later breaks far enough in the opposite direction.", points: ["The entry threshold adjusts to volatility using the 14-bar ATR.", "Example: after a downward break, suppose the last confirmed high is 20,000 and ATR is 20 points. A close at 20,020 does not qualify. A close at 20,021 triggers a long signal.", "The simulation takes exposure from the next bar and holds until a close more than one ATR below the last confirmed low signals a reversal to short."] },
      { label: 'S&P 500 · VALUE BACKTEST', title: 'A multi-factor value strategy', text: 'An exploratory backtest ranks S&P 500 companies using four valuation measures, builds an equal-weight portfolio, and compares it with SPY over the same periods.', points: ['Combines P/E, P/B, EV/EBITDA, and EV/gross profit', 'Supports yearly, quarterly, and monthly rebalancing', 'Uses current index membership, so historical results have survivorship bias'] },
    ],
    projectKicker: 'DISTRICT9 · ROBOTICS R&D', projectMetaTitle: 'Robotics R&D Project | District9', projectBack: 'Back to District9', projectBadge: 'RESEARCH & DEVELOPMENT · SIMULATION', projectTitle: "Robotics R&D.", projectEmphasis: "Perception. Navigation. Sorting.", projectLead: "In six simulated layouts with moving balls, the robot sorted all 21 balls in five runs. In the remaining run it placed one ball before stopping.", projectDemoKicker: 'MOBILE ROBOT · SIMULATION', projectDemoTitle: "Multi-ball colour sorting.", projectDemoLead: "In this recorded simulation, the robot can grasp a ball before it sees the matching bin. It then carries the ball while searching for the bin from new camera angles.", reachTitle: 'Target reaching', reachText: 'A simulated arm learns to reach different positions within a set work area.', pickPlaceTitle: 'Computer vision for pick and place', pickPlaceText: 'A camera recognizes an object by its color. The arm uses its position in the image to move it towards a chosen target.', visionAlt: 'Animated simulation dashboard showing a mobile robot searching for colored balls and sorting them into matching bins', reachAlt: 'Simulated three-joint robotic arm reaching a target position', applicationsKicker: 'POTENTIAL DIRECTIONS FOR RESEARCH', applicationsTitle: 'What this R&D could lead to.', applicationsLead: 'These examples point to possible areas for future investigation. The current work is a simulation prototype and has not been deployed on industrial equipment.', applications: [{ title: 'Repetitive component placement', text: 'Adapt pick-and-place motions for placing parts into trays, fixtures, or assembly positions.' }, { title: 'Sorting and transfer', text: 'Use a vision system to locate known objects and transfer them between defined stations.' }, { title: 'Machine loading and unloading', text: 'Explore repeatable loading and unloading around a machine, with appropriate safety measures and testing on real equipment.' }], projectLimitTitle: 'Scope of the R&D prototype', projectLimitText: "The simulation now includes a two-finger gripper, camera-guided search, and visual placement checks. Object contact and transport remain simplified in simulation; performance on physical hardware has not been tested.", projectContact: "Book a meeting",
    insuranceBack: 'Back to District9', insuranceEyebrow: 'DISTRICT9 PROJECT · INSURANCE', partnership: 'BUILT IN PARTNERSHIP WITH', insuranceTitle: 'Stay on top of your portfolio.', insuranceEmphasis: 'Stay close to your clients.', insuranceLead: 'Developed with UNA, this workspace helps brokers see which clients need a reply, check overdue receipts and review reminders before sending them.', talkProject: "Book a meeting", getInTouch: "Book a meeting",
    insuranceCapabilitiesKicker: 'WHAT IT CAN DO', insuranceCapabilitiesTitle: "From the first call to the next follow-up", insuranceCapabilitiesLead: "See who needs a reply, check payment status and review the follow-ups your routines prepare.",
    insuranceCapabilities: [
      { title: "See who is still waiting for a reply", text: "Choose a reply deadline, such as three working days. When a client’s Gmail request reaches that deadline with no reply recorded in the app, the routine flags it and prepares a response for you to review." },
      { title: "Ask where clients stand on payments", text: "“Which clients in Porto have overdue receipts?” Follow with “How much does each client owe?” The chat uses the same group of clients to answer the next question." },
      { title: "Approve requests for missing documents", text: "When a client returns a PDF with a missing signature, the routine flags it and drafts an email asking for the signed copy. Check the document, edit the email if needed, and approve it before sending." },
      { title: "Follow up automatically on expiring policies", text: "Choose how far ahead to act, for example 30 days. The active routine identifies policies entering that window and prepares a renewal email for each client. You review it before it goes out." },
    ],
    approachKicker: 'BUILT AROUND THE BROKER', approachTitle: "Answers you can trace back to their sources.", approachLead: "Bring portfolio data together with relevant client documents and approved emails. Answers cite their sources, and payment reminders are prepared for broker review before sending.", contactSimilar: "Book a meeting",
    educationTitle: "Learning that keeps going.", educationLead: "Delivered to KAWA in Uganda, this learning assistant is designed for places with limited internet access. Once installed with its AI models on a school computer, it runs entirely locally. It breaks chosen topics into smaller concepts, creates and assesses questions, explains difficult ideas in simpler language, and adapts what comes next to the learner’s progress—all based on lesson content.", educationMetaTitle: "KAWA Offline Learning Project | District9", educationEyebrow: 'DISTRICT9 PROJECT · EDUCATION', educationBack: 'Back to District9', educationTitleSecond: "Even without internet access.", educationDiagramTitle: "A learning loop that responds to the learner", educationDiagramLead: "A topic is broken into manageable steps—for example, fractions → equivalent fractions → ratios.", educationScopeKicker: "LEARNING, STEP BY STEP", educationScopeTitle: "A learning loop built around the student.", educationScopeLead: "The assistant makes complex topics easier to approach, checks understanding through practice, and adapts its guidance to the learner’s answers.", educationFeatureOneTitle: "Upload learning content", educationFeatureOneText: "Upload lessons in HTML or PDF, or add video lessons that can be transcribed and searched. The assistant uses these materials to answer questions and show its sources.", educationFeatureTwoTitle: "Break down complex ideas", educationFeatureTwoText: "Divide a chosen topic into smaller, more manageable concepts—especially useful when a subject such as mathematics depends on earlier ideas.", educationFeatureThreeTitle: "Create questions and check answers", educationFeatureThreeText: "Give learners a chance to practise, then assess their answers to see which parts they understand and which need another explanation.", educationFeatureFourTitle: "Adapt what comes next", educationFeatureFourText: "Use the learner’s answers to choose a better-matched follow-up question or explain the idea another way.", educationFutureKicker: "LOCAL, OFFLINE-READY LEARNING", educationFutureTitle: "Designed for places with limited connectivity.", educationFutureText: "Once the app and AI models are installed on a school computer, learners can use it without internet access. Lessons, questions, feedback, and explanations remain available locally.", educationAria: "A student chooses a topic, which is broken into simpler ideas. The assistant asks questions, evaluates the student’s progress over time, and adapts later questions or explanations to their understanding. It runs locally after setup and can be used without internet access.", educationSourceNote: "In the sample lesson on volcanic mountains, answers draw on the relevant sections of the lesson stored on the school computer.",

    aboutKicker: 'A LITTLE ABOUT ME', aboutTitle: 'Technology starts with people.', aboutP1: "I’m Bernardo, and I run District9. I look for everyday problems where technology can make work simpler, then build practical ways to solve them.", aboutP2: "I work across AI, automation, and custom software. I stay involved from the first conversation through delivery, so the result fits the team’s real needs.", aboutContact: "Book a meeting",
    contactKicker: "BOOK A MEETING", contactTitle: "Let’s talk.", contactLead: "Choose an available time in my calendar.", bookingInvite: "Let’s discuss solutions tailored to your needs.", calendlyTitle: 'Choose a time for a meeting with Bernardo', location: 'Lisbon, Portugal · Vienna, Austria',
    brandAria: 'District9 home', aboutImageAlt: 'Bernardo Martins, founder of District9', particleAlt: 'Scattered information points organize into related clusters as you move through them', particleHint: 'Move through the field to reveal structure',
    insuranceMetaTitle: 'Insurance Broker Workspace | District9',

    insuranceDiagramTitle: "How it works",
    brokerHub: "Broker workspace", brokerMapLead: "One customer file connects the records, conversations and work in progress.", outlookStatus: "Outlook connection unavailable",
    brokerComponents: [{"title": "Portfolio", "text": "Find clients, policies and receipts together. See which cover and payments belong to each client."}, {"title": "Documents", "text": "Open the supporting documents directly from the client’s file."}, {"title": "Inbox and messaging", "text": "Consult connected conversations and review outgoing messages before sending."}, {"title": "Chat and search", "text": "Ask questions across your portfolio and check the sources behind an answer."}, {"title": "Attention", "text": "See the cases that need review and the reason each one was flagged."}, {"title": "Routines and workflows", "text": "Set up recurring checks and follow each client’s work through review and approval."}],
    educationDelivered: "DELIVERED TO KAWA IN UGANDA", educationStepTopic: "Choose a topic to learn", educationStepConcepts: "Break it into simpler ideas", educationStepQuestion: "Answer a practice question", educationStepProgress: "Track progress over time", educationStepNext: "Adapt the next question or explanation", educationCycleFeedback: "Each answer helps shape the next step",
    roboticsDiagramTitle: 'An R&D scenario: component sorting', roboticsDiagramLead: 'The simulation illustrates how computer vision could locate a component and guide a robotic arm towards a target tray. This is a research example, not a deployed industrial system.', roboticsDiagramBadge: 'ILLUSTRATIVE R&D EXAMPLE · SIMULATION', roboticsCamera: 'Camera captures a component', roboticsDetect: 'Computer vision locates it', roboticsArm: 'Simulated arm moves the component', roboticsTray: 'Place it in the target tray', roboticsDiagramAria: 'Illustrative R&D component-sorting scenario: a camera captures a component, computer vision locates it, and a simulated arm moves it towards a target tray.',
  },
  de: {
    language: 'Sprache', tagline: 'KI für Herausforderungen aus der Praxis', navServices: 'Leistungen', navSectors: 'Branchen', navAbout: 'Über Bernardo', blogTitle: 'Blog', blogEmpty: 'Noch keine Beiträge.', blogDescription: 'Einblicke in die Projekte und Forschung von District9.', talk: "Gespräch vereinbaren", openNavigation: 'Navigation öffnen', closeNavigation: 'Navigation schließen', siteTitle: 'District9 | KI für Ihr Unternehmen', siteDescription: 'District9 integriert KI in bestehende Systeme, vereinfacht wiederkehrende Aufgaben und entwickelt Software für praktische betriebliche Herausforderungen.',
    heroEyebrow: 'KI & AUTOMATISIERUNG · LISSABON + WIEN', heroTitle: 'Wir bringen KI', heroEmphasis: 'in Ihr Unternehmen.', heroLead: 'Wir verbinden KI mit den Tools, die Ihr Team bereits nutzt, vereinfachen alltägliche Aufgaben und entwickeln maßgeschneiderte Software, wenn vorhandene Tools nicht ausreichen.', heroContact: "Gespräch vereinbaren", heroServices: 'Unsere Leistungen entdecken',
    servicesKicker: 'WAS WIR TUN', servicesTitle: 'KI. Automatisierung. Lösungen.', servicesLead: 'Jedes Projekt beginnt mit einem konkreten Bedarf. Wir hören Ihrem Team zu, finden heraus, wo wir helfen können, und entwickeln einen praktikablen Weg nach vorn.',
    engagements: [
      { title: 'KI integrieren', text: 'Ergänzen Sie bestehende Systeme und Tools um nützliche KI-Funktionen.', points: ['KI-Assistenten', 'Wissenssuche und Fragen beantworten', 'Integration in vorhandene Software', 'Private und lokale KI-Optionen'] },
      { title: 'Aufgaben automatisieren', text: 'Wiederkehrende Schritte im Alltag automatisieren, damit Ihrem Team mehr Zeit für Wichtiges bleibt.', points: ['Dokumentenverarbeitung', 'Automatisierte Berichte', 'Verwaltungsabläufe', 'Datenübertragung und -prüfung'] },
      { title: 'Probleme lösen', text: 'Entwickeln Sie einfache, gezielte Software, wenn verfügbare Tools eine Aufgabe nicht richtig lösen.', points: ['Problem und Ablauf verstehen', 'Eine nützliche erste Version bauen', 'Mit den späteren Nutzerinnen und Nutzern erproben', 'Erkennen, was funktioniert und was nicht'] },
    ],
    sectorsKicker: 'SCHWERPUNKTE', sectorsTitle: 'Technologie im richtigen Kontext.', sectorsLead: "Wir arbeiten in Bereichen, in denen gute Informationen und reibungslose Abläufe im Alltag einen Unterschied machen.",
    sectors: [
      { name: 'Finanzen & Versicherungen', text: "Für offene Kundenanfragen eine Frist festlegen und nach dem Gmail-Abgleich die markierten Fälle prüfen." },
      { name: 'Bildung', text: "Eine Offline-Lektion zur Entstehung von Vulkanbergen zeigt, wie Lernende Fragen direkt zum Unterrichtsmaterial stellen können." },
      { name: 'Robotik-F&E', text: "In der Simulation greift ein mobiler Roboter einen Ball und sucht den farblich passenden Behälter." },
      { name: 'F&E in der quantitativen Finanzwirtschaft', text: "Eine Nasdaq-100-Futures-Strategie und eine separate S&P-500-Value-Studie erkunden." },
    ],
    insuranceSectorAria: 'Versicherungsprojekt ansehen', educationSectorAria: 'KAWA-Bildungsprojekt ansehen', roboticsSectorAria: 'Robotik-Forschungsprojekt ansehen', quantSectorAria: 'Quantitative Finanzforschungsprojekte ansehen',
    quantBack: 'Zurück zu District9', quantEyebrow: 'DISTRICT9 · QUANTITATIVE FINANZFORSCHUNG', quantMetaTitle: 'Quantitative Finanzforschung | District9', quantTitle: 'Quantitative Finanzforschung.', quantEmphasis: 'Erst prüfen, dann Schlüsse ziehen.', quantLead: 'Ich untersuche systematische Marktideen mit transparenten Backtests, klar ausgewiesenen Kostenannahmen und sorgfältiger Auswertung. Es handelt sich um Forschungsprojekte, nicht um Renditeversprechen.', quantCta: 'Projekt besprechen', quantNoteTitle: 'Forschung statt Renditeversprechen.', quantNoteText: 'Historische und simulierte Ergebnisse sagen nichts Sicheres über künftige Renditen aus. Die vorgestellten Projekte führen keinen Live-Handel aus.', valueCurve: "Beide Reihen starten im Januar 2022 bei 100. Im Januar 2026 lag die Strategie nach modellierten Kosten bei 130,49, der SPY bei 143,01. Die Punkte zeigen die jährlichen Stichtage. Das Portfolio hielt sechs Aktien und 40 % Liquidität.", quantCurve: "Kumulierter Nettogewinn je Handelstag für einen Nasdaq-100-Futures-Kontrakt. Von Juli 2024 bis Juli 2026 ergab der historische Test nach angenommenen Kosten 233.152,50 USD Gewinn bei einem maximalen Rückgang von 62.055 USD. Eine spätere Simulation über sechs Handelssitzungen verlor 18.792,50 USD. Je gekauftem oder verkauftem Kontrakt fallen im Modell 7,50 USD an: 2,50 USD Gebühr plus 0,25 Punkte Slippage zu je 20 USD pro Punkt. Bei 2.735 Kontraktseiten wurden vom Bruttoergebnis von 253.665 USD insgesamt 20.512,50 USD abgezogen.", quantProjects: [
      { label: 'NQ-FUTURES · STRATEGIEFORSCHUNG', title: "Nasdaq-100-Futures im Fünfminutentakt", text: "Die Strategie sucht im Fünfminutenchart nach Richtungswechseln. Sie wartet 40 Minuten, um ein Hoch oder Tief zu bestätigen. Der erste Ausbruch gibt die Richtung vor. Erst wenn der Kurs später in die Gegenrichtung weit genug ausbricht, eröffnet sie eine Position.", points: ["Die Einstiegsschwelle richtet sich nach dem ATR der letzten 14 Kerzen.", "Beispiel: Nach einem Ausbruch nach unten liegt das letzte bestätigte Hoch bei 20.000 Punkten und der ATR bei 20 Punkten. Ein Schlusskurs von 20.020 reicht nicht aus. Bei 20.021 entsteht ein Kaufsignal.", "Die Simulation hält die Position ab der nächsten Kerze. Erst ein Schlusskurs mehr als einen ATR unter dem letzten bestätigten Tief löst den Wechsel auf eine Shortposition aus."] },
      { label: 'S&P 500 · VALUE-BACKTEST', title: 'Eine Multi-Faktor-Value-Strategie', text: 'Dieser explorative Backtest bewertet S&P-500-Unternehmen anhand von vier Kennzahlen, bildet ein gleich gewichtetes Portfolio und vergleicht es mit SPY über dieselben Zeiträume.', points: ['Kombiniert KGV, KBV, EV/EBITDA und EV/Bruttoertrag', 'Jährliche, quartalsweise oder monatliche Neugewichtung', 'Da heutige Indexmitglieder verwendet werden, entsteht ein Survivorship Bias'] },
    ],
    projectKicker: 'DISTRICT9 · ROBOTIK-F&E', projectMetaTitle: 'Robotik-Forschungsprojekt | District9', projectBack: 'Zurück zu District9', projectBadge: 'FORSCHUNG & ENTWICKLUNG · SIMULATION', projectTitle: "Robotik-F&E.", projectEmphasis: "Wahrnehmung. Navigation. Sortierung.", projectLead: "In sechs simulierten Anordnungen mit bewegten Bällen sortierte der Roboter in fünf Durchläufen alle 21 Bälle. Im übrigen Durchlauf legte er einen Ball ab.", projectDemoKicker: 'MOBILER ROBOTER · SIMULATION', projectDemoTitle: "Mehrere Bälle nach Farbe sortieren.", projectDemoLead: "In dieser aufgezeichneten Simulation kann der Roboter einen Ball greifen, bevor er den passenden Behälter sieht. Mit dem Ball im Greifer sucht er aus neuen Kamerawinkeln weiter.", reachTitle: 'Zielposition erreichen', reachText: 'Ein simulierter Arm lernt, verschiedene Positionen innerhalb eines festgelegten Arbeitsbereichs zu erreichen.', pickPlaceTitle: 'Mit Bilderkennung greifen und ablegen', pickPlaceText: 'Eine Kamera erkennt ein Objekt anhand seiner Farbe. Der Arm nutzt dessen Position im Bild, um es zu einem vorgegebenen Ziel zu bewegen.', visionAlt: 'Animiertes Simulationsdashboard: Ein mobiler Roboter sucht farbige Bälle und sortiert sie in die passenden Behälter', reachAlt: 'Simulierter dreigelenkiger Roboterarm erreicht eine Zielposition', applicationsKicker: 'MÖGLICHE FORSCHUNGSANSÄTZE', applicationsTitle: 'Was aus dieser Forschung entstehen könnte.', applicationsLead: 'Diese Beispiele zeigen mögliche Ansätze für weitere Untersuchungen. Die aktuelle Arbeit ist ein Simulationsprototyp und wurde nicht in einer Industrieanlage eingesetzt.', applications: [{ title: 'Wiederholtes Platzieren von Bauteilen', text: 'Greif- und Ablagebewegungen für das Einlegen von Teilen in Ablagen, Vorrichtungen oder Montagepositionen anpassen.' }, { title: 'Sortieren und Umsetzen', text: 'Eine Kamera nutzen, um bekannte Objekte zu finden und zwischen festgelegten Stationen zu bewegen.' }, { title: 'Maschinen be- und entladen', text: 'Wiederholbare Lade- und Entladebewegungen an einer Maschine erproben – mit geeigneten Sicherheitsmaßnahmen und Tests an realer Hardware.' }], projectLimitTitle: 'Umfang des Forschungsprototyps', projectLimitText: "Die Simulation umfasst inzwischen einen Zweifingergreifer, kamerabasierte Suche und eine visuelle Kontrolle der Ablage. Objektkontakt und Transport sind weiterhin vereinfacht simuliert; Tests an realer Hardware stehen noch aus.", projectContact: "Gespräch vereinbaren",
    insuranceBack: 'Zurück zu District9', insuranceEyebrow: 'DISTRICT9 PROJEKT · VERSICHERUNGEN', partnership: 'IN PARTNERSCHAFT MIT', insuranceTitle: 'Ihr Portfolio im Blick.', insuranceEmphasis: 'Bleiben Sie Ihren Kunden nah.', insuranceLead: 'Im gemeinsam mit UNA entwickelten Arbeitsbereich sehen Makler, welche Kunden auf eine Antwort warten. Sie können überfällige Beiträge prüfen und Zahlungserinnerungen vor dem Versand durchsehen.', talkProject: "Gespräch vereinbaren", getInTouch: "Gespräch vereinbaren",
    insuranceCapabilitiesKicker: 'FUNKTIONEN', insuranceCapabilitiesTitle: "Vom ersten Anruf bis zur nächsten Verlängerung", insuranceCapabilitiesLead: "Sehen Sie offene Anfragen und den Zahlungsstand und prüfen Sie die von Ihren Routinen vorbereiteten Nachrichten.",
    insuranceCapabilities: [
      { title: "Sehen, wer noch auf Antwort wartet", text: "Legen Sie eine Antwortfrist fest, zum Beispiel drei Arbeitstage. Ist für eine Gmail-Anfrage eines Kunden bis dahin keine Antwort in der App erfasst, markiert die Routine die Anfrage und bereitet einen Antwortentwurf vor." },
      { title: "Offene Beiträge je Kunde abfragen", text: "„Welche Kunden in Porto haben überfällige Beiträge?“ Fragen Sie anschließend: „Wie viel schuldet jeder Einzelne?“ Der Chat bezieht die Folgefrage auf dieselbe Kundengruppe." },
      { title: "Fehlende Unterlagen gezielt anfordern", text: "Fehlt auf einem eingereichten PDF eine Unterschrift, markiert die Routine das Dokument und entwirft eine E-Mail mit der Bitte um die unterschriebene Kopie. Sie prüfen das Dokument, bearbeiten bei Bedarf den Text und geben ihn vor dem Versand frei." },
      { title: "Auslaufende Verträge automatisch nachverfolgen", text: "Legen Sie einen Vorlauf fest, etwa 30 Tage. Die aktive Routine erkennt Verträge, die in diesem Zeitraum auslaufen, und bereitet eine Verlängerungsmail für den jeweiligen Kunden vor. Sie prüfen die Nachricht vor dem Versand." },
    ],
    approachKicker: 'FÜR DEN MAKLEREINSATZ', approachTitle: "Antworten mit nachvollziehbaren Quellen.", approachLead: "Portfoliodaten mit passenden Kundenunterlagen und freigegebenen E-Mails verbinden. Antworten nennen ihre Quellen; Zahlungserinnerungen prüft der Makler vor dem Versand.", contactSimilar: "Gespräch vereinbaren",
    educationTitle: "Lernen, das weitergeht.", educationLead: "Für KAWA in Uganda umgesetzt: Dieser Lernassistent ist für Orte mit eingeschränktem Internetzugang gedacht. Sobald die Anwendung und ihre KI-Modelle auf einem Schulcomputer installiert sind, läuft sie vollständig lokal. Sie gliedert Themen in kleinere Schritte, stellt Fragen, bewertet Antworten und erklärt schwierige Inhalte verständlich. Auf Grundlage des Lernfortschritts passt sie die nächsten Fragen und Erklärungen an.", educationMetaTitle: "KAWA-Bildungsprojekt: Lernen ohne Internet | District9", educationEyebrow: 'DISTRICT9 PROJEKT · BILDUNG', educationBack: 'Zurück zu District9', educationTitleSecond: "Auch ohne Internet.", educationDiagramTitle: "Ein Lernkreislauf, der sich an den Lernenden orientiert", educationDiagramLead: "Ein Thema wird in überschaubare Schritte gegliedert – zum Beispiel: Brüche → gleichwertige Brüche → Verhältnisse.", educationScopeKicker: "SCHRITT FÜR SCHRITT LERNEN", educationScopeTitle: "Ein Lernweg, der sich am Lernstand orientiert.", educationScopeLead: "Der Assistent macht komplexe Themen zugänglicher, prüft das Verständnis mit Übungen und passt die weitere Unterstützung an die Antworten an.", educationFeatureOneTitle: "Lernmaterialien hochladen", educationFeatureOneText: "Laden Sie Lektionen als HTML- oder PDF-Dateien hoch. Auch Videolektionen lassen sich ergänzen, transkribieren und durchsuchen. Der Assistent nutzt diese Inhalte für Fragen und Erklärungen und zeigt die jeweiligen Quellen.", educationFeatureTwoTitle: "Komplexe Inhalte aufteilen", educationFeatureTwoText: "Ein Thema wird in kleinere, verständliche Schritte gegliedert – besonders hilfreich in Fächern wie Mathematik, die auf Vorwissen aufbauen.", educationFeatureThreeTitle: "Fragen stellen und Antworten prüfen", educationFeatureThreeText: "Lernende üben mit passenden Fragen. Ihre Antworten zeigen, was sie schon verstanden haben und wo eine weitere Erklärung hilft.", educationFeatureFourTitle: "Den nächsten Schritt anpassen", educationFeatureFourText: "Auf Grundlage der Antworten wählt der Assistent eine passende Anschlussfrage oder erklärt den Gedanken auf andere Weise.", educationFutureKicker: "LOKALES LERNEN OHNE INTERNET", educationFutureTitle: "Für Orte mit eingeschränktem Internetzugang.", educationFutureText: "Sobald Anwendung und KI-Modelle auf einem Schulcomputer installiert sind, können Lernende sie ohne Internetverbindung nutzen. Lernmaterial, Fragen, Rückmeldungen und Erklärungen bleiben lokal verfügbar.", educationAria: "Ein Schüler wählt ein Thema, das der Assistent in einfachere Schritte gliedert. Er stellt Fragen, verfolgt den Lernfortschritt und passt spätere Fragen oder Erklärungen an das Verständnis an. Nach der Einrichtung läuft der Lernassistent lokal und kann ohne Internetverbindung genutzt werden.", educationSourceNote: "In der Beispiellektion zur Entstehung von Vulkanbergen stützen sich die Antworten auf passende Abschnitte des lokal gespeicherten Unterrichtsmaterials.",

    aboutKicker: 'ÜBER MICH', aboutTitle: 'Technologie beginnt bei Menschen.', aboutP1: "Ich bin Bernardo und habe District9 gegründet. Ich suche nach alltäglichen Herausforderungen, bei denen Technologie Arbeit vereinfachen kann, und entwickle praktische Lösungen dafür.", aboutP2: "Ich arbeite an KI, Automatisierung und maßgeschneiderter Software. Vom ersten Gespräch bis zur Umsetzung bleibe ich eingebunden, damit die Lösung zum tatsächlichen Bedarf des Teams passt.", aboutContact: "Gespräch vereinbaren",
    contactKicker: "GESPRÄCH VEREINBAREN", contactTitle: "Lassen Sie uns sprechen.", contactLead: "Wählen Sie einen freien Termin in meinem Kalender.", bookingInvite: "Lassen Sie uns über Lösungen sprechen, die zu Ihren Anforderungen passen.", calendlyTitle: 'Termin mit Bernardo auswählen', location: 'Lissabon, Portugal · Wien, Österreich',
    brandAria: 'District9 Startseite', aboutImageAlt: 'Bernardo Martins, Gründer von District9', particleAlt: 'Verstreute Informationspunkte ordnen sich beim Durchbewegen zu Gruppen', particleHint: 'Bewegen Sie sich durch das Feld, um Strukturen sichtbar zu machen',
    insuranceMetaTitle: 'Arbeitsplatz für Versicherungsmakler | District9',

    insuranceDiagramTitle: "So funktioniert es",
    brokerHub: "Maklerarbeitsplatz", brokerMapLead: "Die Kundenakte verbindet Verträge, Kommunikation und laufende Vorgänge.", outlookStatus: "Outlook-Verbindung nicht verfügbar",
    brokerComponents: [{"title": "Bestand", "text": "Kunden, Verträge und Beiträge gemeinsam durchsuchen und die Deckung je Kunde nachvollziehen."}, {"title": "Dokumente", "text": "Die zugehörigen Unterlagen direkt aus der Kundenakte öffnen."}, {"title": "Postfach und Nachrichten", "text": "Nachrichten aus verbundenen Kanälen einsehen und Entwürfe vor dem Versand prüfen."}, {"title": "Chat und Suche", "text": "Fragen zum Bestand stellen und die Quellen einer Antwort prüfen."}, {"title": "Prüfliste", "text": "Offene Fälle und den Grund für jeden Hinweis auf einen Blick sehen."}, {"title": "Routinen und Abläufe", "text": "Wiederkehrende Prüfungen einrichten und Vorgänge bis zur Freigabe verfolgen."}],
    educationDelivered: "FÜR KAWA IN UGANDA UMGESETZT", educationStepTopic: "Ein Thema auswählen", educationStepConcepts: "In einfachere Schritte gliedern", educationStepQuestion: "Eine Übungsfrage beantworten", educationStepProgress: "Lernfortschritt im Zeitverlauf verfolgen", educationStepNext: "Die nächste Frage oder Erklärung anpassen", educationCycleFeedback: "Jede Antwort hilft beim nächsten Schritt",
    roboticsDiagramTitle: 'F&E-Szenario: Bauteile sortieren', roboticsDiagramLead: 'Die Simulation zeigt, wie Bilderkennung ein Bauteil lokalisieren und einen Roboterarm zum passenden Fach führen könnte. Das ist ein Forschungsbeispiel, kein eingesetztes Industriesystem.', roboticsDiagramBadge: 'ILLUSTRATISCHES F&E-BEISPIEL · SIMULATION', roboticsCamera: 'Kamera erfasst ein Bauteil', roboticsDetect: 'Kamera erkennt das Bauteil', roboticsArm: 'Simulierter Arm bewegt das Bauteil', roboticsTray: 'In die passende Ablage legen', roboticsDiagramAria: 'Illustratives F&E-Szenario zum Sortieren von Bauteilen: Eine Kamera erfasst ein Bauteil, die Bilderkennung lokalisiert es und ein simulierter Arm bewegt es in Richtung einer Ablage.',
  },
  pt: {
    language: 'Idioma', tagline: 'IA aplicada a desafios do mundo real', navServices: 'O que fazemos', navSectors: 'Setores', navAbout: 'Sobre o Bernardo', blogTitle: 'Blog', blogEmpty: 'Ainda não há artigos.', blogDescription: 'Notas sobre os projetos e a investigação da District9.', talk: "Agendar uma reunião", openNavigation: 'Abrir navegação', closeNavigation: 'Fechar navegação', siteTitle: 'District9 | IA ao serviço do seu negócio', siteDescription: 'A District9 integra IA nos sistemas existentes, simplifica tarefas repetitivas e desenvolve software para responder a desafios concretos do dia a dia.',
    heroEyebrow: 'ESTÚDIO DE IA E AUTOMAÇÃO · LISBOA + VIENA', heroTitle: 'Colocamos a IA', heroEmphasis: 'ao serviço do seu negócio.', heroLead: 'Ligamos a inteligência artificial às ferramentas da sua equipa, simplificamos tarefas do dia a dia e criamos soluções à medida quando as ferramentas existentes não são suficientes.', heroContact: "Agendar uma reunião", heroServices: 'Conheça os nossos serviços',
    servicesKicker: 'O QUE FAZEMOS', servicesTitle: 'IA. Automação. Soluções.', servicesLead: 'Cada projeto começa com uma necessidade real. Ouvimos a sua equipa, identificamos onde podemos ajudar e definimos um caminho prático.',
    engagements: [
      { title: 'Integrar IA', text: 'Acrescente funcionalidades úteis de IA aos sistemas e ferramentas que a sua organização já utiliza.', points: ['Assistentes de IA', 'Pesquisa de informação e respostas a perguntas', 'Integração com software existente', 'Opções de IA privada e local'] },
      { title: 'Automatizar tarefas', text: 'Elimine tarefas repetitivas do dia a dia e dê à sua equipa mais tempo para se concentrar no que exige atenção.', points: ['Processamento de documentos', 'Automatização de relatórios', 'Fluxos administrativos', 'Transferência e validação de dados'] },
      { title: 'Resolver problemas', text: 'Crie software simples e focado quando as ferramentas disponíveis não resolvem bem o problema.', points: ['Compreender o problema e o processo', 'Criar uma primeira versão útil', 'Experimentar com quem a vai utilizar', 'Perceber o que funciona e o que precisa de mudar'] },
    ],
    sectorsKicker: 'SETORES EM FOCO', sectorsTitle: 'Tecnologia no contexto certo.', sectorsLead: "Trabalhamos em áreas onde a informação certa e processos mais simples podem fazer a diferença no dia a dia.",
    sectors: [
      { name: 'Finanças e Seguros', text: "Defina um prazo para acompanhar pedidos de clientes sem resposta e reveja os casos sinalizados após a sincronização do Gmail." },
      { name: 'Educação', text: "Explore uma aula sobre a formação de montanhas vulcânicas e veja como os alunos podem colocar perguntas sobre a matéria sem ligação à internet." },
      { name: 'I&D em Robótica', text: "Veja um robô móvel simulado agarrar uma bola e procurar o recipiente da mesma cor." },
      { name: 'I&D em Finanças Quantitativas', text: "Explore uma estratégia de futuros do Nasdaq-100 e um estudo separado de ações de valor do S&P 500." },
    ],
    insuranceSectorAria: 'Ver o projeto de seguros', educationSectorAria: 'Ver o projeto educativo KAWA', roboticsSectorAria: 'Ver o projeto de investigação e desenvolvimento em robótica', quantSectorAria: 'Ver os projetos de investigação em finanças quantitativas',
    quantBack: 'Voltar à District9', quantEyebrow: 'DISTRICT9 · FINANÇAS QUANTITATIVAS', quantMetaTitle: 'Investigação em Finanças Quantitativas | District9', quantTitle: 'Finanças quantitativas.', quantEmphasis: 'Investigar antes de tirar conclusões.', quantLead: 'Exploro ideias de investimento sistemático com backtests transparentes, custos explícitos e uma avaliação rigorosa. São projetos de investigação, sem promessas de rentabilidade.', quantCta: 'Falar sobre um projeto', quantNoteTitle: 'Investigação, sem promessas de rentabilidade.', quantNoteText: 'Resultados históricos e simulados não permitem prever resultados futuros. Os projetos apresentados não executam ordens em mercados reais.', valueCurve: "As duas séries começam em 100 em janeiro de 2022. Em janeiro de 2026, a estratégia atingiu 130,49 após os custos simulados, face a 143,01 para o SPY. Os pontos representam as datas anuais de reequilíbrio. Neste teste, a carteira manteve seis ações e 40% em liquidez.", quantCurve: "Resultado líquido acumulado por dia para um contrato de futuros do Nasdaq-100. Entre julho de 2024 e julho de 2026, o teste histórico ganhou 233 152,50 USD após os custos estimados, com uma queda máxima de 62 055 USD desde um pico. Uma simulação posterior de seis sessões perdeu 18 792,50 USD. Por contrato comprado ou vendido, a simulação desconta 7,50 USD: 2,50 USD de comissão e 0,25 pontos de desvio de execução a 20 USD por ponto. Nas 2 735 compras e vendas do teste histórico, os custos somaram 20 512,50 USD sobre um resultado bruto de 253 665 USD.", quantProjects: [
      { label: 'FUTUROS NQ · INVESTIGAÇÃO DE ESTRATÉGIAS', title: "Futuros do Nasdaq-100 em intervalos de cinco minutos", text: "A estratégia procura mudanças de direção num gráfico de cinco minutos. Espera 40 minutos para confirmar um máximo ou mínimo recente. A primeira quebra indica a direção. Só abre uma posição quando o preço avança o suficiente no sentido contrário e ultrapassa o nível de referência.", points: ["A distância exigida para validar uma quebra depende do ATR das últimas 14 velas. Quanto maior a volatilidade, mais longe do nível tem de fechar o preço.", "Exemplo: depois de uma quebra em baixa, o último máximo confirmado está nos 20 000 pontos e o ATR vale 20 pontos. Um fecho nos 20 020 ainda não chega. Um fecho nos 20 021 gera um sinal de compra.", "Na simulação, a posição comprada passa a contar a partir da vela seguinte. Mantém-se até uma vela fechar mais de um ATR abaixo do último mínimo confirmado. Esse sinal inverte a posição de comprada para vendida."] },
      { label: 'S&P 500 · BACKTEST DE VALOR', title: 'Uma estratégia de valor com vários indicadores', text: 'Um backtest exploratório classifica empresas do S&P 500 com quatro indicadores de valorização, constrói uma carteira com pesos iguais e compara-a com o SPY nos mesmos períodos.', points: ['Combina P/E, P/B, EV/EBITDA e EV/lucro bruto', 'Permite rebalanceamento anual, trimestral ou mensal', 'Usa a composição atual do índice, o que cria viés de sobrevivência nos resultados históricos'] },
    ],
    projectKicker: 'DISTRICT9 · I&D EM ROBÓTICA', projectMetaTitle: 'Projeto de I&D em Robótica | District9', projectBack: 'Voltar à District9', projectBadge: 'INVESTIGAÇÃO E DESENVOLVIMENTO · SIMULAÇÃO', projectTitle: "I&D em robótica.", projectEmphasis: "Perceção. Navegação. Separação.", projectLead: "Em seis cenários simulados com bolas em movimento, o robô separou as 21 bolas em cinco ensaios. No outro ensaio, colocou apenas uma bola.", projectDemoKicker: 'ROBÔ MÓVEL · SIMULAÇÃO', projectDemoTitle: "Separação de vários objetos por cor.", projectDemoLead: "Nesta gravação da simulação, o robô consegue agarrar uma bola antes de ver o recipiente correspondente. Transporta a bola enquanto procura o destino a partir de novos ângulos.", reachTitle: 'Alcançar um alvo', reachText: 'Um braço simulado aprende a alcançar diferentes posições numa área de trabalho definida.', pickPlaceTitle: 'Agarrar e colocar com visão por computador', pickPlaceText: 'A câmara reconhece um objeto pela cor. O braço usa a sua posição na imagem para se deslocar até ao destino definido.', visionAlt: 'Animação da simulação: um robô móvel procura bolas de várias cores e separa-as nos tabuleiros correspondentes', reachAlt: 'Braço robótico simulado com três articulações alcança uma posição alvo', applicationsKicker: 'POSSÍVEIS LINHAS DE INVESTIGAÇÃO', applicationsTitle: 'O que esta investigação poderá permitir.', applicationsLead: 'Estes exemplos apontam para possíveis áreas de investigação futura. O trabalho atual é um protótipo em simulação, ainda não aplicado em equipamento industrial.', applications: [{ title: 'Colocação repetitiva de componentes', text: 'Adaptar movimentos de agarrar e colocar para dispor peças em tabuleiros, suportes ou posições de montagem.' }, { title: 'Separação e transferência', text: 'Usar a câmara para localizar objetos conhecidos e transferi-los entre postos definidos.' }, { title: 'Carga e descarga de máquinas', text: 'Explorar movimentos repetíveis de carga e descarga junto de máquinas, com medidas de segurança adequadas e testes em equipamento real.' }], projectLimitTitle: 'Âmbito do protótipo de I&D', projectLimitText: "A simulação inclui agora uma garra de dois dedos, procura guiada pela câmara e verificação visual da colocação. O contacto e o transporte das peças continuam a ser simulados de forma simplificada; o desempenho em equipamento físico ainda não foi testado.", projectContact: "Agendar uma reunião",
    insuranceBack: 'Voltar à District9', insuranceEyebrow: 'PROJETO DISTRICT9 · SEGUROS', partnership: 'DESENVOLVIDO EM PARCERIA COM', insuranceTitle: 'Acompanhe a sua carteira.', insuranceEmphasis: 'Esteja mais perto dos seus clientes.', insuranceLead: 'Neste espaço de trabalho desenvolvido com a UNA, o mediador pode ver que clientes aguardam resposta, consultar recibos em atraso e rever lembretes antes do envio.', talkProject: "Agendar uma reunião", getInTouch: "Agendar uma reunião",
    insuranceCapabilitiesKicker: 'O QUE PERMITE FAZER', insuranceCapabilitiesTitle: "Da primeira chamada à próxima renovação", insuranceCapabilitiesLead: "Veja quem aguarda resposta, consulte o estado dos pagamentos e reveja as mensagens preparadas pelas rotinas.",
    insuranceCapabilities: [
      { title: "Veja quem ainda espera por uma resposta", text: "Defina um prazo, por exemplo, três dias úteis. Se um pedido de um cliente no Gmail atingir esse prazo sem resposta registada na aplicação, a rotina sinaliza o pedido e prepara uma resposta para rever." },
      { title: "Pergunte como estão os pagamentos de cada cliente", text: "«Que clientes do Porto têm recibos em atraso?» Depois, pergunte: «Quanto deve cada um?» O chat usa o mesmo grupo de clientes para responder à segunda pergunta." },
      { title: "Aprove os pedidos de documentação em falta", text: "Se faltar uma assinatura num PDF recebido, a rotina sinaliza o documento e redige um email a pedir a cópia assinada. Confirme a falta, ajuste o texto se necessário e aprove a mensagem antes do envio." },
      { title: "Acompanhe automaticamente as apólices a terminar", text: "Defina a antecedência, por exemplo, 30 dias. A rotina ativa identifica as apólices que entram nesse prazo e prepara um email de renovação para cada cliente. Reveja a mensagem antes do envio." },
    ],
    approachKicker: 'PENSADO PARA A MEDIAÇÃO', approachTitle: "Respostas com fontes que pode consultar.", approachLead: "Reúna os dados da carteira, os documentos relevantes dos clientes e os emails autorizados. As respostas indicam as fontes consultadas e o mediador revê os lembretes antes do envio.", contactSimilar: "Agendar uma reunião",
    educationTitle: "Aprender sem parar.", educationLead: "Entregue à KAWA, no Uganda, este assistente de aprendizagem foi pensado para locais com acesso limitado à internet. Depois de instalar a aplicação e os modelos de IA no computador da escola, funciona inteiramente nesse computador. Divide os temas em conceitos mais simples, cria perguntas, avalia as respostas e explica conteúdos complexos de forma mais acessível. Com base na evolução do aluno, adapta as perguntas e explicações seguintes ao ritmo e às necessidades de cada um.", educationMetaTitle: "Projeto educativo KAWA: aprender sem internet | District9", educationEyebrow: 'PROJETO DISTRICT9 · EDUCAÇÃO', educationBack: 'Voltar à District9', educationTitleSecond: "Mesmo sem acesso à internet.", educationDiagramTitle: "Um ciclo de aprendizagem que se adapta ao aluno", educationDiagramLead: "Um tema é dividido em etapas mais simples — por exemplo: frações → frações equivalentes → razões.", educationScopeKicker: "APRENDER PASSO A PASSO", educationScopeTitle: "Uma aprendizagem que acompanha cada aluno.", educationScopeLead: "O assistente torna os temas complexos mais acessíveis, avalia a compreensão através de exercícios e adapta o apoio às respostas do aluno.", educationFeatureOneTitle: "Carregar materiais de aprendizagem", educationFeatureOneText: "Carregue aulas em HTML ou PDF e adicione vídeos, cujos conteúdos ficam disponíveis como transcrições pesquisáveis. O assistente usa estes materiais para responder a perguntas e indicar as fontes.", educationFeatureTwoTitle: "Tornar temas complexos mais simples", educationFeatureTwoText: "Divide um tema em conceitos mais pequenos e fáceis de compreender — especialmente útil em disciplinas como a matemática, que dependem de aprendizagens anteriores.", educationFeatureThreeTitle: "Fazer perguntas e avaliar respostas", educationFeatureThreeText: "O aluno pratica com perguntas e recebe uma avaliação das respostas, que ajuda a perceber o que já compreendeu e onde precisa de outra explicação.", educationFeatureFourTitle: "Adaptar o que vem a seguir", educationFeatureFourText: "Com base nas respostas, o assistente escolhe uma pergunta adequada ou explica a ideia de outra forma.", educationFutureKicker: "APRENDIZAGEM LOCAL, MESMO SEM INTERNET", educationFutureTitle: "Pensado para locais com acesso limitado à internet.", educationFutureText: "Depois de instalar a aplicação e os modelos de IA no computador da escola, os alunos podem estudar sem ligação à internet. Os materiais, as perguntas, a avaliação e as explicações continuam disponíveis localmente.", educationAria: "O aluno escolhe um tema, que é dividido em conceitos mais simples. O assistente propõe perguntas, acompanha a evolução do aluno ao longo do tempo e adapta as perguntas ou explicações seguintes ao que já compreendeu. Depois de preparado, funciona localmente e pode ser usado sem ligação à internet.", educationSourceNote: "Na aula de exemplo sobre a formação de montanhas vulcânicas, as respostas baseiam-se nas secções relevantes da matéria guardada no computador da escola.",

    aboutKicker: 'UM POUCO SOBRE MIM', aboutTitle: 'A tecnologia começa nas pessoas.', aboutP1: "Sou o Bernardo, fundador da District9. Procuro perceber onde a tecnologia pode simplificar o trabalho e transformar essas oportunidades em soluções práticas.", aboutP2: "Trabalho com IA, automação e software à medida. Acompanho cada projeto desde a primeira conversa até à entrega, para garantir que a solução responde às necessidades reais da equipa.", aboutContact: "Agendar uma reunião",
    contactKicker: "AGENDAR UMA REUNIÃO", contactTitle: "Vamos conversar?", contactLead: "Escolha um horário disponível no meu calendário.", bookingInvite: "Vamos conversar sobre soluções pensadas para as suas necessidades.", calendlyTitle: 'Escolher um horário para uma reunião com o Bernardo', location: 'Lisboa, Portugal · Viena, Áustria',
    brandAria: 'Página inicial da District9', aboutImageAlt: 'Bernardo Martins, fundador da District9', particleAlt: 'Pontos de informação dispersos agrupam-se à medida que o cursor se move entre eles', particleHint: 'Mova o cursor pelo campo para revelar a estrutura',
    insuranceMetaTitle: 'Plataforma para Mediadores de Seguros | District9',

    insuranceDiagramTitle: "Como funciona",
    brokerHub: "Área do mediador", brokerMapLead: "A ficha do cliente reúne os registos, as conversas e o trabalho em curso.", outlookStatus: "Ligação ao Outlook indisponível",
    brokerComponents: [{"title": "Carteira", "text": "Consulte clientes, apólices e recibos em conjunto. Veja as coberturas e os pagamentos de cada cliente."}, {"title": "Documentos", "text": "Abra os documentos de suporte diretamente na ficha do cliente."}, {"title": "Caixa de entrada e mensagens", "text": "Consulte as conversas dos canais ligados e reveja os rascunhos antes do envio."}, {"title": "Chat e pesquisa", "text": "Faça perguntas sobre a carteira e consulte as fontes de cada resposta."}, {"title": "Atenção", "text": "Identifique os casos que precisam de revisão e veja por que motivo foram sinalizados."}, {"title": "Rotinas e fluxos de trabalho", "text": "Configure verificações recorrentes e acompanhe o trabalho de cada cliente até à aprovação."}],
    educationDelivered: "ENTREGUE À KAWA NO UGANDA", educationStepTopic: "Escolher um tema", educationStepConcepts: "Dividi-lo em conceitos mais simples", educationStepQuestion: "Responder a uma pergunta", educationStepProgress: "Acompanhar a evolução ao longo do tempo", educationStepNext: "Adaptar a pergunta ou explicação seguinte", educationCycleFeedback: "Cada resposta ajuda a definir o passo seguinte",
    roboticsDiagramTitle: 'Cenário de I&D: separação de componentes', roboticsDiagramLead: 'A simulação ilustra como a visão por computador pode localizar uma peça e orientar um braço robótico até ao tabuleiro certo. É um exemplo de investigação, não um sistema industrial instalado.', roboticsDiagramBadge: 'EXEMPLO ILUSTRATIVO DE I&D · SIMULAÇÃO', roboticsCamera: 'A câmara capta um componente', roboticsDetect: 'A visão por computador localiza-o', roboticsArm: 'O braço simulado desloca a peça', roboticsTray: 'Coloca-o no tabuleiro de destino', roboticsDiagramAria: 'Cenário ilustrativo de I&D para separação de componentes: uma câmara capta a peça, a visão por computador localiza-a e um braço simulado desloca-a em direção ao tabuleiro de destino.',
  },
}

function assertTranslationShape(reference, candidate, locale, path = 'copy') {
  const referenceKeys = Object.keys(reference).sort()
  const candidateKeys = Object.keys(candidate).sort()
  if (referenceKeys.join('|') !== candidateKeys.join('|')) {
    throw new Error(`Translation keys for ${locale} do not match English at ${path}.`)
  }
  for (const key of referenceKeys) {
    const referenceValue = reference[key]
    const candidateValue = candidate[key]
    const nextPath = `${path}.${key}`
    if (Array.isArray(referenceValue)) {
      if (!Array.isArray(candidateValue) || candidateValue.length !== referenceValue.length) {
        throw new Error(`Translation structure for ${locale} does not match English at ${nextPath}.`)
      }
      referenceValue.forEach((value, index) => {
        if (value && typeof value === 'object') assertTranslationShape(value, candidateValue[index], locale, `${nextPath}[${index}]`)
        else if (typeof value !== typeof candidateValue[index]) throw new Error(`Translation value for ${locale} has the wrong type at ${nextPath}[${index}].`)
      })
    } else if (referenceValue && typeof referenceValue === 'object') {
      if (!candidateValue || typeof candidateValue !== 'object' || Array.isArray(candidateValue)) {
        throw new Error(`Translation structure for ${locale} does not match English at ${nextPath}.`)
      }
      assertTranslationShape(referenceValue, candidateValue, locale, nextPath)
    } else if (typeof referenceValue !== typeof candidateValue) {
      throw new Error(`Translation value for ${locale} has the wrong type at ${nextPath}.`)
    }
  }
}

for (const [locale, copy] of Object.entries(languageCopy)) {
  if (locale !== 'en') assertTranslationShape(languageCopy.en, copy, locale)
}

function useLanguageCopy() {
  const context = useContext(LanguageContext)
  return context.copy
}

function LanguageSelector() {
  const { language, setLanguage, copy } = useContext(LanguageContext)
  const languages = [
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  ]
  return <div className="language-selector" role="group" aria-label={copy.language}>{languages.map(item => <button key={item.code} type="button" className={language === item.code ? 'active' : ''} aria-label={item.name} aria-pressed={language === item.code} title={item.name} onClick={() => setLanguage(item.code)}>{item.flag}</button>)}</div>
}

const engagementIcons = [BrainCircuit, Zap, Search]
const sectorIcons = [CircleDollarSign, BookOpen, Bot, BarChart3]

function Brand() {
  const copy = useLanguageCopy()
  return <a className="brand brand-logo" href={`${import.meta.env.BASE_URL}#top`} aria-label={copy.brandAria}><span className="logo-grid" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</span><span className="logo-divider" /><span className="logo-word">district<sup>9</sup></span></a>
}

const clusterConfig = {
  particleCount: 92,
  categoryCount: 4,
  colors: ['#315f8a', '#b56b49', '#789845', '#765f9e'],
  cursorRadius: 175,
  captureThreshold: 0.38,
  idleMotionStrength: 3,
  attractionStrength: 0.022,
  repulsionStrength: 0.18,
  animationDamping: 0.84,
  clusteringStrength: 0.96,
  returnToScatterSpeed: 0.005,
  releaseStrength: 1.15,
  releaseRecoveryTime: 1100,
}

function ParticleCluster() {
  const copy = useLanguageCopy()
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frame
    let pointerInside = false
    const pointer = { x: -1000, y: -1000 }
    let seed = 9471
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    const particles = Array.from({ length: clusterConfig.particleCount }, (_, index) => ({
      category: index % clusterConfig.categoryCount,
      xRatio: .08 + random() * .84,
      yRatio: .08 + random() * .84,
      x: 0, y: 0, vx: 0, vy: 0, activation: 0, captured: false, releasedUntil: 0,
      phase: random() * Math.PI * 2,
      secondaryPhase: random() * Math.PI * 2,
      driftScale: .65 + random() * .7,
      driftSpeed: .7 + random() * .65,
      driftBias: .7 + random() * .6,
      size: 1.8 + random() * 1.5,
    }))

    const clusterOffsets = [[-46,-38],[46,-34],[-43,42],[45,40]]

    function resize() {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles.forEach(particle => {
        if (!particle.x) { particle.x = particle.xRatio * width; particle.y = particle.yRatio * height }
      })
      if (reducedMotion) draw(0)
    }

    function draw(time) {
      context.clearRect(0, 0, width, height)
      particles.forEach(particle => {
        const originX = particle.xRatio * width
        const originY = particle.yRatio * height
        if (reducedMotion) { particle.x = originX; particle.y = originY }
        else {
          const dx = particle.x - pointer.x
          const dy = particle.y - pointer.y
          const distance = Math.hypot(dx, dy)
          const proximity = pointerInside ? Math.max(0, 1 - distance / clusterConfig.cursorRadius) : 0
          if (!particle.captured && time >= particle.releasedUntil && pointerInside && proximity >= clusterConfig.captureThreshold) particle.captured = true
          if (particle.captured && pointerInside) particle.activation += (1 - particle.activation) * .07
          else particle.activation = Math.max(0, particle.activation - clusterConfig.returnToScatterSpeed)
          if (!pointerInside && particle.activation === 0) particle.captured = false
          const cluster = clusterOffsets[particle.category]
          const clusterX = Math.max(30, Math.min(width - 30, pointer.x + cluster[0]))
          const clusterY = Math.max(30, Math.min(height - 30, pointer.y + cluster[1]))
          const influence = particle.activation * clusterConfig.clusteringStrength
          const primaryX = Math.cos(time * .00020 * particle.driftSpeed + particle.phase)
          const primaryY = Math.sin(time * .00016 / particle.driftSpeed + particle.phase)
          const secondaryX = Math.sin(time * .00009 * particle.driftBias + particle.secondaryPhase) * .48
          const secondaryY = Math.cos(time * .00011 / particle.driftBias + particle.secondaryPhase) * .42
          const idleX = (primaryX + secondaryX) * clusterConfig.idleMotionStrength * particle.driftScale
          const idleY = (primaryY + secondaryY) * clusterConfig.idleMotionStrength * particle.driftScale
          const targetX = originX * (1 - influence) + clusterX * influence + idleX
          const targetY = originY * (1 - influence) + clusterY * influence + idleY
          particle.vx += (targetX - particle.x) * clusterConfig.attractionStrength
          particle.vy += (targetY - particle.y) * clusterConfig.attractionStrength
          if (proximity > 0 && distance > 0) {
            particle.vx += (dx / distance) * proximity * clusterConfig.repulsionStrength
            particle.vy += (dy / distance) * proximity * clusterConfig.repulsionStrength
          }
          particle.vx *= clusterConfig.animationDamping
          particle.vy *= clusterConfig.animationDamping
          particle.x += particle.vx
          particle.y += particle.vy
        }
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fillStyle = clusterConfig.colors[particle.category]
        context.fill()
      })

      if (!reducedMotion) {
        for (let i = 0; i < particles.length; i += 1) {
          const first = particles[i]
          if (first.activation < .22) continue
          for (let j = i + 1; j < particles.length; j += 1) {
            const second = particles[j]
            if (first.category !== second.category || second.activation < .22) continue
            const distance = Math.hypot(first.x - second.x, first.y - second.y)
            if (distance > 68) continue
            const opacity = Math.min(first.activation, second.activation) * (1 - distance / 68) * .12
            context.beginPath()
            context.moveTo(first.x, first.y)
            context.lineTo(second.x, second.y)
            context.strokeStyle = `rgba(42, 43, 49, ${opacity})`
            context.lineWidth = .55
            context.stroke()
          }
        }
        if (pointerInside) {
          context.beginPath()
          context.arc(pointer.x, pointer.y, 25, 0, Math.PI * 2)
          context.strokeStyle = 'rgba(32, 34, 38, .2)'
          context.lineWidth = .7
          context.stroke()
        }
      }
    }

    function animate(time) {
      draw(time)
      frame = requestAnimationFrame(animate)
    }

    function move(event) {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointerInside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
    }
    function leave() { pointerInside = false }
    function releaseCluster(event) {
      const rect = canvas.getBoundingClientRect()
      const clickInside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
      if (!clickInside) return
      const now = performance.now()
      const captured = particles.filter(particle => particle.captured || particle.activation > .2)
      if (!captured.length) return
      captured.forEach(particle => {
        const dx = particle.x - pointer.x
        const dy = particle.y - pointer.y
        const distance = Math.max(12, Math.hypot(dx, dy))
        const variation = .72 + random() * .56
        particle.vx += (dx / distance) * clusterConfig.releaseStrength * variation
        particle.vy += (dy / distance) * clusterConfig.releaseStrength * variation
        particle.vx += (random() - .5) * .42
        particle.vy += (random() - .5) * .42
        particle.captured = false
        particle.activation = Math.min(particle.activation, .14)
        particle.releasedUntil = now + clusterConfig.releaseRecoveryTime + random() * 350
      })
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', releaseCluster, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    resize()
    if (!reducedMotion) frame = requestAnimationFrame(animate)

    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', releaseCluster)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="particle-cluster"><canvas ref={canvasRef} role="img" aria-label={copy.particleAlt} /><p><span /> {copy.particleHint}</p></div>
}

function Header({ onBlog = false }) {
  const copy = useLanguageCopy()
  const [open, setOpen] = useState(false)
  return <header className="site-header"><Brand /><span className="brand-position">{copy.tagline}</span><nav className={open ? 'open' : ''} onClick={() => setOpen(false)}><a href={`${import.meta.env.BASE_URL}#services`}>{copy.navServices}</a><a href={`${import.meta.env.BASE_URL}#sectors`}>{copy.navSectors}</a><a href={`${import.meta.env.BASE_URL}#about`}>{copy.navAbout}</a><a href={`${import.meta.env.BASE_URL}blog`} aria-current={onBlog ? 'page' : undefined}>{copy.blogTitle}</a></nav><a className="nav-cta" href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.talk}</a><LanguageSelector /><button className="menu" onClick={() => setOpen(!open)} aria-label={open ? copy.closeNavigation : copy.openNavigation}>{open ? <X /> : <Menu />}</button></header>
}

function Hero() {
  const copy = useLanguageCopy()
  return <section className="hero" id="top"><ParticleCluster /><div className="hero-copy"><p className="eyebrow">{copy.heroEyebrow}</p><h1>{copy.heroTitle}<br /><em>{copy.heroEmphasis}</em></h1><p className="hero-lead">{copy.heroLead}</p><div className="hero-actions"><a className="button primary" href="#book-meeting">{copy.heroContact} <ArrowRight size={18} /></a><a className="button quiet" href="#services">{copy.heroServices} <ArrowDown size={18} /></a></div></div></section>
}

function Services() {
  const copy = useLanguageCopy()
  return <section className="services section-pad" id="services"><div className="section-top"><div><p className="kicker">{copy.servicesKicker}</p><h2>{copy.servicesTitle}</h2></div><p>{copy.servicesLead}</p></div><div className="engagement-grid">{copy.engagements.map(({ title, text, points }, index) => {const Icon = engagementIcons[index]; return <article key={title}><div className="card-top"><span>0{index + 1}</span><Icon size={28} /></div><h3>{title}</h3><p>{text}</p><ul>{points.map(point => <li key={point}><Check size={14} />{point}</li>)}</ul></article>})}</div></section>
}

function Sectors() {
  const copy = useLanguageCopy()
  return <section className="sectors section-pad" id="sectors"><div className="section-top light"><div><p className="kicker">{copy.sectorsKicker}</p><h2>{copy.sectorsTitle}</h2></div><p>{copy.sectorsLead}</p></div><div className="sector-list">{copy.sectors.map(({ name, text }, i) => {const Icon = sectorIcons[i]; const projectPath = ['insurance', 'education', 'robotics', 'quant'][i]; const ariaLabel = [copy.insuranceSectorAria, copy.educationSectorAria, copy.roboticsSectorAria, copy.quantSectorAria][i]; return <article key={name}><span>0{i + 1}</span><Icon size={26} /><h3><a className="sector-title-link" aria-label={ariaLabel} href={import.meta.env.BASE_URL + projectPath}>{name}<ArrowRight size={17} /></a></h3><p>{text}</p><span className="sector-link-indicator" aria-hidden="true" /></article>})}</div></section>
}

function About() {
  const copy = useLanguageCopy()
  return <section className="about section-pad" id="about">
    <div className="about-copy">
      <p className="kicker">{copy.aboutKicker}</p>
      <h2>{copy.aboutTitle}</h2>
      <p>{copy.aboutP1}</p>
      <p>{copy.aboutP2}</p>
      <a className="text-link" href="#book-meeting">{copy.aboutContact} <ArrowRight size={17} /></a>
    </div>
    <img src={`${import.meta.env.BASE_URL}bernardo-martins.jpeg`} alt={copy.aboutImageAlt} loading="lazy" />
  </section>
}

const insuranceCapabilities = [
  { icon: UserRound },
  { icon: MessageSquareText },
  { icon: FileText },
  { icon: RefreshCw },
]

function PlatformMarks({ platforms }) {
  const icons = {
    gmail: { label: 'Gmail', svg: <><path d="M3 18V6.8l9 6.4 9-6.4V18" fill="none" stroke="#4285F4" strokeWidth="2.4" strokeLinejoin="round" /><path d="m3.2 6.5 8.8 6.3 8.8-6.3" fill="none" stroke="#EA4335" strokeWidth="2.4" strokeLinejoin="round" /><path d="M3 11.3V18" stroke="#34A853" strokeWidth="2.4" /><path d="M21 11.3V18" stroke="#FBBC04" strokeWidth="2.4" /></> },
    outlook: { label: 'Outlook', svg: <><rect x="7" y="3" width="15" height="18" rx="2.5" fill="#0A66C2" /><path d="M9 8.2 14.5 12l5.5-3.8v8.6H9z" fill="#fff" opacity=".96" /><path d="m9.2 8.5 5.3 3.8 5.2-3.8" fill="none" stroke="#55B7F3" strokeWidth="1.5" /><rect x="2" y="6" width="10" height="12" rx="2" fill="#0866C8" /><text x="7" y="14.8" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="Arial,sans-serif" fill="#fff">O</text></> },
    whatsapp: { label: 'WhatsApp', svg: <><path d="M12 2.4a9.3 9.3 0 0 0-8 14l-.9 4.1 4.1-1A9.4 9.4 0 1 0 12 2.4Z" fill="#25D366" /><path d="M8.1 7.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.6 1 1.5 1.8 2.5 2.3.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.7-.1l1.8.9c.3.1.4.3.4.5-.1.6-.4 1.3-.9 1.7-.5.5-1.4.7-2.2.5-1.2-.3-2.7-1-4.2-2.4-1.2-1.1-2-2.5-2.3-3.6-.3-1 .1-2 .5-2.5.3-.4.7-.7 1.1-.7Z" fill="#fff" /></> },
  }
  return <span className="platform-marks">{platforms.map(platform => { const item = icons[platform]; return <svg key={platform} className={`platform-mark ${platform}`} viewBox="0 0 24 24" role="img" aria-label={item.label}>{item.svg}</svg> })}</span>
}

const brokerModuleIcons = [Database, FileText, Send, MessageSquareText, ShieldCheck, Workflow]

function InsuranceProject() {
  const copy = useLanguageCopy()
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const previousOgTitle = ogTitle?.content
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const previousOgDescription = ogDescription?.content
    const pageTitle = copy.insuranceMetaTitle
    const pageDescription = copy.insuranceLead
    document.title = pageTitle
    if (description) description.content = pageDescription
    if (ogTitle) ogTitle.content = pageTitle
    if (ogDescription) ogDescription.content = pageDescription
    return () => {
      document.title = previousTitle
      if (description && previousDescription) description.content = previousDescription
      if (ogTitle && previousOgTitle) ogTitle.content = previousOgTitle
      if (ogDescription && previousOgDescription) ogDescription.content = previousOgDescription
    }
  }, [copy])

  return <div className="insurance-page">
    <header className="insurance-header"><Brand /><div className="insurance-header-actions"><LanguageSelector /><a href={`${import.meta.env.BASE_URL}#sectors`}><ArrowLeft size={16} /> {copy.insuranceBack}</a></div></header>
    <main>
      <section className="insurance-hero">
        <p className="eyebrow">{copy.insuranceEyebrow}</p>
        <a href="https://unaseguros.pt/" className="partnership-badge"><span>{copy.partnership}</span><img src={`${import.meta.env.BASE_URL}una-logo.png`} alt="UNA Seguros" /><ArrowRight size={15} aria-hidden="true" /></a>
        <h1>{copy.insuranceTitle}<br /><em>{copy.insuranceEmphasis}</em></h1>
        <p className="insurance-lead">{copy.insuranceLead}</p>
        <a className="button primary" href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.talkProject} <ArrowRight size={18} /></a>
        <section className="broker-flow" id="how-it-works" aria-labelledby="broker-flow-title">
          <h2 id="broker-flow-title">{copy.insuranceDiagramTitle}</h2>
          <p className="broker-map-lead">{copy.brokerMapLead}</p>
          <div className="broker-map">
            <div className="broker-map-hub"><UserRound aria-hidden="true" /><strong>{copy.brokerHub}</strong></div>
            {copy.brokerComponents.map(({ title, text }, index) => {
              const Icon = brokerModuleIcons[index]
              return <article key={title}>
                <Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
                {index === 2 && <div className="broker-map-channels"><PlatformMarks platforms={['gmail', 'whatsapp']} /><small><PlatformMarks platforms={['outlook']} /> {copy.outlookStatus}</small></div>}
              </article>
            })}
          </div>
        </section>
      </section>
      <section className="insurance-capabilities section-pad" id="broker-use-cases">
        <div className="section-top"><div><p className="kicker">{copy.insuranceCapabilitiesKicker}</p><h2>{copy.insuranceCapabilitiesTitle}</h2></div><p>{copy.insuranceCapabilitiesLead}</p></div>
        <div className="insurance-grid broker-capabilities">{copy.insuranceCapabilities.map(({ title, text }, index) => {const Icon = insuranceCapabilities[index].icon; return <article key={title}><div className="insurance-card-top"><span>0{index + 1}</span><Icon size={25} /></div><h3>{title}</h3><p>{text}</p></article>})}</div>
      </section>
      <section className="insurance-approach section-pad"><p className="kicker">{copy.approachKicker}</p><h2>{copy.approachTitle}</h2><p>{copy.approachLead}</p><a className="text-link" href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.contactSimilar} <ArrowRight size={17} /></a></section>
    </main>
    <Footer showContact />
  </div>
}

function RoboticsProject() {
  const copy = useLanguageCopy()
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const previousOgTitle = ogTitle?.content
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const previousOgDescription = ogDescription?.content
    document.title = copy.projectMetaTitle
    if (description) description.content = copy.projectLead
    if (ogTitle) ogTitle.content = copy.projectMetaTitle
    if (ogDescription) ogDescription.content = copy.projectLead
    return () => {
      document.title = previousTitle
      if (description && previousDescription) description.content = previousDescription
      if (ogTitle && previousOgTitle) ogTitle.content = previousOgTitle
      if (ogDescription && previousOgDescription) ogDescription.content = previousOgDescription
    }
  }, [copy])

  return <div className="insurance-page robotics-page">
    <header className="insurance-header"><Brand /><div className="insurance-header-actions"><LanguageSelector /><a href={`${import.meta.env.BASE_URL}#sectors`}><ArrowLeft size={16} /> {copy.projectBack}</a></div></header>
    <main>
      <section className="insurance-hero robotics-hero">
        <p className="eyebrow">{copy.projectKicker}</p>
        <span className="robotics-badge">{copy.projectBadge}</span>
        <h1>{copy.projectTitle}<br /><em>{copy.projectEmphasis}</em></h1>
        <p className="insurance-lead">{copy.projectLead}</p>
        <a className="button primary" href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.projectContact} <ArrowRight size={18} /></a>
      </section>
      <section className="insurance-capabilities section-pad robotics-demos">
        <div className="section-top"><div><p className="kicker">{copy.projectDemoKicker}</p><h2>{copy.projectDemoTitle}</h2></div><p>{copy.projectDemoLead}</p></div>
        <div className="robotics-demo-grid robotics-demo-single">
          <article><video controls playsInline preload="none" poster={`${import.meta.env.BASE_URL}robotics/bin-search.jpg`} aria-label={copy.visionAlt} src={`${import.meta.env.BASE_URL}robotics/bin-search.mp4`} /></article>
        </div>
      </section>
      <section className="robotics-sort-section section-pad" aria-label={copy.roboticsDiagramAria}>
        <div className="robotics-sort-heading"><div><p className="kicker">{copy.roboticsDiagramBadge}</p><h2>{copy.roboticsDiagramTitle}</h2></div><p>{copy.roboticsDiagramLead}</p></div>
        <div className="robotics-sort-flow">
          <div className="sort-step animate-step"><Camera /><span>{copy.roboticsCamera}</span></div><ArrowRight className="sort-arrow" aria-hidden="true" />
          <div className="sort-step animate-step"><ScanLine /><span>{copy.roboticsDetect}</span></div><ArrowRight className="sort-arrow" aria-hidden="true" />
          <div className="sort-step animate-step"><Bot /><span>{copy.roboticsArm}</span></div><ArrowRight className="sort-arrow" aria-hidden="true" />
          <div className="sort-step target-tray animate-step"><PackageCheck /><span>{copy.roboticsTray}</span></div>
        </div>
      </section>
      <section className="robotics-applications section-pad"><div><p className="kicker">{copy.applicationsKicker}</p><h2>{copy.applicationsTitle}</h2><p>{copy.applicationsLead}</p></div><div className="robotics-application-grid">{copy.applications.map((item, index) => <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
      <section className="robotics-limit section-pad"><p className="kicker">{copy.projectDemoKicker}</p><h2>{copy.projectLimitTitle}</h2><p>{copy.projectLimitText}</p></section>
    </main>
    <Footer showContact />
  </div>
}

function EducationProject() {
  const copy = useLanguageCopy()
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const previousOgTitle = ogTitle?.content
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const previousOgDescription = ogDescription?.content
    document.title = copy.educationMetaTitle
    if (description) description.content = copy.educationLead
    if (ogTitle) ogTitle.content = copy.educationMetaTitle
    if (ogDescription) ogDescription.content = copy.educationLead
    return () => {
      document.title = previousTitle
      if (description && previousDescription) description.content = previousDescription
      if (ogTitle && previousOgTitle) ogTitle.content = previousOgTitle
      if (ogDescription && previousOgDescription) ogDescription.content = previousOgDescription
    }
  }, [copy])

  return <div className="insurance-page education-page">
    <header className="insurance-header"><Brand /><div className="insurance-header-actions"><LanguageSelector /><a href={import.meta.env.BASE_URL + '#sectors'}><ArrowLeft size={16} /> {copy.educationBack}</a></div></header>
    <main>
      <section className="insurance-hero education-hero">
        <p className="eyebrow">{copy.educationEyebrow}</p>
        <span className="education-delivered">{copy.educationDelivered}</span>
        <h1>{copy.educationTitle}<br /><em>{copy.educationTitleSecond}</em></h1>
        <p className="insurance-lead">{copy.educationLead}</p>
        <p><a className="text-link" href="https://kawa.ac.ug/">KAWA Uganda <ArrowRight size={15} aria-hidden="true" /></a></p>
        <a className="button primary" href={import.meta.env.BASE_URL + '#book-meeting'}>{copy.talkProject} <ArrowRight size={18} /></a>
        <section className="insurance-visual" role="group" aria-label={copy.educationAria}>
          <header className="insurance-diagram-heading"><h2>{copy.educationDiagramTitle}</h2><p>{copy.educationDiagramLead}</p></header>
          <div className="education-cycle">
            <div className="education-step animate-step"><span>01</span><BookOpen aria-hidden="true" /><b>{copy.educationStepTopic}</b></div>
            <ArrowRight className="education-arrow" aria-hidden="true" />
            <div className="education-step animate-step"><span>02</span><Workflow aria-hidden="true" /><b>{copy.educationStepConcepts}</b></div>
            <ArrowRight className="education-arrow" aria-hidden="true" />
            <div className="education-step animate-step"><span>03</span><MessageSquareText aria-hidden="true" /><b>{copy.educationStepQuestion}</b></div>
            <ArrowRight className="education-arrow" aria-hidden="true" />
            <div className="education-step animate-step"><span>04</span><BarChart3 aria-hidden="true" /><b>{copy.educationStepProgress}</b></div>
            <ArrowRight className="education-arrow" aria-hidden="true" />
            <div className="education-step animate-step"><span>05</span><RefreshCw aria-hidden="true" /><b>{copy.educationStepNext}</b></div>
          </div>
          <div className="education-feedback animate-feedback"><RefreshCw size={15} /><span>{copy.educationCycleFeedback}</span></div>
          <div className="education-source-note"><Check size={16} /><span>{copy.educationSourceNote}</span></div>
        </section>
      </section>
      <section className="insurance-capabilities section-pad education-capabilities">
        <div className="section-top"><div><p className="kicker">{copy.educationScopeKicker}</p><h2>{copy.educationScopeTitle}</h2></div><p>{copy.educationScopeLead}</p></div>
        <div className="insurance-grid">{[['educationFeatureOneTitle', 'educationFeatureOneText'], ['educationFeatureTwoTitle', 'educationFeatureTwoText'], ['educationFeatureThreeTitle', 'educationFeatureThreeText'], ['educationFeatureFourTitle', 'educationFeatureFourText']].map(([title, text], index) => <article key={title}><div className="insurance-card-top"><span>0{index + 1}</span>{index === 0 ? <BookOpen size={25} /> : index === 1 ? <Workflow size={25} /> : index === 2 ? <MessageSquareText size={25} /> : <RefreshCw size={25} />}</div><h3>{copy[title]}</h3><p>{copy[text]}</p></article>)}</div>
      </section>
      <section className="insurance-approach section-pad"><p className="kicker">{copy.educationFutureKicker}</p><h2>{copy.educationFutureTitle}</h2><p>{copy.educationFutureText}</p></section>
    </main>
    <Footer showContact />
  </div>
}


function QuantProject() {
  const copy = useLanguageCopy()
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const previousOgTitle = ogTitle?.content
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const previousOgDescription = ogDescription?.content
    document.title = copy.quantMetaTitle
    if (description) description.content = copy.quantLead
    if (ogTitle) ogTitle.content = copy.quantMetaTitle
    if (ogDescription) ogDescription.content = copy.quantLead
    return () => {
      document.title = previousTitle
      if (description && previousDescription) description.content = previousDescription
      if (ogTitle && previousOgTitle) ogTitle.content = previousOgTitle
      if (ogDescription && previousOgDescription) ogDescription.content = previousOgDescription
    }
  }, [copy])

  return <div className="quant-page">
    <header className="insurance-header"><Brand /><div className="insurance-header-actions"><LanguageSelector /><a href={`${import.meta.env.BASE_URL}#sectors`}><ArrowLeft size={16} /> {copy.quantBack}</a></div></header>
    <main>
      <section className="quant-hero section-pad">
        <p className="eyebrow">{copy.quantEyebrow}</p>
        <h1>{copy.quantTitle}<br /><em>{copy.quantEmphasis}</em></h1>
        <p className="quant-lead">{copy.quantLead}</p>
        <a className="button primary" href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.quantCta} <ArrowRight size={18} /></a>
      </section>
      <section className="quant-projects section-pad">
        <div className="quant-project-grid">{copy.quantProjects.map((project, index) => <article className="quant-project-card" key={project.title}>
          <div className="quant-card-top"><span>0{index + 1}</span><BarChart3 size={23} /></div>
          <p className="kicker">{project.label}</p>
          <h2>{project.title}</h2>
          <p className="quant-project-copy">{project.text}</p>
          <figure className="quant-curve">
            <img src={`${import.meta.env.BASE_URL}quant/${index === 0 ? 'nq-daily-net-pnl.png' : 'sp500-multifactor.png'}`} alt="" loading="lazy" />
            <figcaption>{index === 0 ? copy.quantCurve : copy.valueCurve}</figcaption>
          </figure>
          <ul>{project.points.map(point => <li key={point}><Check size={15} aria-hidden="true" /><span>{point}</span></li>)}</ul>
        </article>)}</div>
      </section>
      <section className="quant-note section-pad"><div><p className="kicker">{copy.quantEyebrow}</p><h2>{copy.quantNoteTitle}</h2><p>{copy.quantNoteText}</p><p><a className="text-link" href="https://www.linkedin.com/in/bernardo-martins1999/" rel="me">LinkedIn <ArrowRight size={17} aria-hidden="true" /></a></p></div><a className="button quiet" href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.quantCta} <ArrowRight size={17} /></a></section>
    </main>
    <Footer showContact />
  </div>
}

function Blog() {
  const copy = useLanguageCopy()
  return <div className="blog-page">
    <Header onBlog />
    <main className="section-pad">
      <h1>{copy.blogTitle}</h1>
      <p>{copy.blogEmpty}</p>
    </main>
    <Footer />
  </div>
}

function Contact() {
  const copy = useLanguageCopy()
  const { language } = useContext(LanguageContext)
  return <section className="contact section-pad" id="book-meeting"><span id="contact" className="contact-anchor-alias" aria-hidden="true" /><div className="booking-layout"><div className="contact-copy"><p className="kicker">{copy.contactKicker}</p><h2>{copy.contactTitle}</h2><p className="booking-invite">{copy.bookingInvite}</p><p className="booking-instructions">{copy.contactLead}</p><small className="contact-location">{copy.location}</small></div><div className="calendly-embed"><iframe title={copy.calendlyTitle} src={`https://calendly.com/bernardomartins1999?hide_gdpr_banner=1&locale=${language}&background_color=f7f6f2&text_color=101114&primary_color=b56b49`} loading="lazy" /></div></div></section>
}

function Footer({ showContact = false }) {
  const copy = useLanguageCopy()
  return <footer>
    <Brand />
    <p className="footer-position">{copy.tagline}</p>
    {showContact && <a href={`${import.meta.env.BASE_URL}#book-meeting`}>{copy.getInTouch} <ArrowRight size={15} /></a>}
    <a href="https://www.linkedin.com/in/bernardo-martins1999/" rel="me">LinkedIn</a>
    <span>© {new Date().getFullYear()}</span>
  </footer>
}
export default function App(){
  const [language, setLanguage] = useState(() => {
    try { const stored = localStorage.getItem('district9-language'); return stored in languageCopy ? stored : 'en' } catch { return 'en' }
  })
  const copy = languageCopy[language]
  const path = window.location.pathname.replace(/\/$/, '')
  const isBlog = path.endsWith('/blog')
  useEffect(() => {
    document.documentElement.lang = language
    const isInsurance = window.location.pathname.replace(/\/$/, '').endsWith('/insurance')
    const isRobotics = window.location.pathname.replace(/\/$/, '').endsWith('/robotics')
    const isEducation = window.location.pathname.replace(/\/$/, '').endsWith('/education')
    if (!isInsurance && !isRobotics && !isEducation) {
      document.title = isBlog ? `${copy.blogTitle} | District9` : copy.siteTitle
      const description = document.querySelector('meta[name="description"]')
      const ogTitle = document.querySelector('meta[property="og:title"]')
      const ogDescription = document.querySelector('meta[property="og:description"]')
      if (description) description.content = isBlog ? copy.blogDescription : copy.siteDescription
      if (ogTitle) ogTitle.content = document.title
      if (ogDescription) ogDescription.content = isBlog ? copy.blogDescription : copy.siteDescription
    }
    try { localStorage.setItem('district9-language', language) } catch { /* Storage can be unavailable in private browsing. */ }
  }, [language, copy, isBlog])
  return <LanguageContext.Provider value={{ language, setLanguage, copy }}>{path.endsWith('/insurance') ? <InsuranceProject /> : path.endsWith('/robotics') ? <RoboticsProject /> : path.endsWith('/education') ? <EducationProject /> : path.endsWith('/quant') ? <QuantProject /> : isBlog ? <Blog /> : <><Header/><main><Hero/><Services/><Sectors/><About/><Contact/></main><Footer/></>}</LanguageContext.Provider>
}
