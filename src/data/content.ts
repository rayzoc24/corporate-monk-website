import heroImage from "../assets/images/hero.webp";
import tendenciesImage from "../assets/images/icon-tendencies.webp";
import situationsImage from "../assets/images/icon-situations.webp";
import emotionsImage from "../assets/images/icon-emotions.webp";
import flowerImage from "../assets/images/flower.webp";

export const homeContent = {
  hero: {
    title: "Why are we where we are?",
    primaryCta: "Explore the Framework",
    secondaryCta: "Discover Coherence",
    description:
      "Every individual carries a unique set of tendencies. Every situation challenges them differently. Every experience evokes emotions. Coherence explores the relationship between these dimensions to understand how we experience, interpret and respond to the world around us.",
    image: heroImage,
    imageAlt:
      "Three overlapping petals in blue, ochre and rose joined by thin flowing lines, representing tendencies, situations and emotions",
  },
  pageTitle: "Home",
  dimensionCard: {
    showExamples: "See examples",
    hideExamples: "Hide examples",
  },
  coherence: {
    title: "Understanding the connections that shape us.",
    paragraphs: [
      "Coherence is the degree of alignment between an individual's inherent tendencies, personal values, emotional responses and actions, particularly when interacting with changing situations.",
    ],
  },
  dimensionsTitle: "The Three Dimensions",
  dimensions: [
    {
      id: "tendencies",
      title: "Tendencies",
      tagline: "Who we are.",
      description: "Inclinations, values, beliefs and preferences.",
      image: tendenciesImage,
      imageAlt: "Blue seed-like form representing tendencies",
      imageWidth: 523,
      imageHeight: 533,
      accent: "tendency",
      examples: [
        "Creativity",
        "Responsibility",
        "Fairness",
        "Independence",
        "Learning",
        "Leadership",
      ],
    },
    {
      id: "situations",
      title: "Situations",
      tagline: "What we encounter.",
      description: "Circumstances, environments and events.",
      image: situationsImage,
      imageAlt: "Ochre layered terrain representing situations",
      imageWidth: 514,
      imageHeight: 533,
      accent: "situation",
      examples: [
        "Success and failure",
        "Recognition and criticism",
        "Conflict and cooperation",
        "Uncertainty and change",
        "Responsibility and authority",
      ],
    },
    {
      id: "emotions",
      title: "Emotions",
      tagline: "What we experience.",
      description: "Responses arising when tendencies meet situations.",
      image: emotionsImage,
      imageAlt: "Rose flowing ripple form representing emotions",
      imageWidth: 523,
      imageHeight: 533,
      accent: "emotion",
      examples: [
        "Satisfaction",
        "Frustration",
        "Belonging",
        "Disappointment",
        "Motivation",
        "Insecurity",
      ],
    },
  ],
  relationshipDiagram: {
    title: "Three dimensions. One continuous human experience.",
    supportingLine: "These interact continuously, not in a straight line.",
    descriptions: {
      tendencies:
        "Our inclinations, values and preferences shape which situations matter to us and how we read them. Situations, in turn, can strengthen, test or reshape them.",
      situations:
        "Circumstances do not act on everyone in the same way. How a situation lands depends on the tendencies we bring to it and the emotions it stirs.",
      emotions:
        "Emotions arise where tendencies meet situations. They also colour how we perceive the next situation and which tendencies we lean on.",
      coherence:
        "Coherence is the understanding and reconciliation of these relationships: noticing how they interact, and choosing how to respond.",
    },
    relationships: [
      "Tendencies shape which situations matter and how they are read.",
      "Situations can strengthen, test or reshape tendencies.",
      "Tendencies and emotions influence how situations are experienced.",
      "Emotions arise where tendencies meet situations.",
      "Emotions colour perception of the next situation and which tendencies we lean on.",
    ],
  },
  centralQuestion: {
    title: "Are we where we want to be?",
    paragraphs: [
      "Comparing why we first joined an organisation with how we experience it now can make a change in expectations easier to notice.",
      "Noticing that gap can help inform more conscious decisions.",
    ],
    cta: "Explore Individual–Organisation Coherence",
  },
} as const;

export type Dimension = (typeof homeContent.dimensions)[number];

// DRAFT: for founder review
export const frameworkContent = {
  pageTitle: "The Framework",
  metaDescription:
    "Explore the five connected components in the Coherence framework, which is under development.",
  heading: "Understanding the individual in context.",
  intro:
    "Five connected components describe how a person meets the world. Select any one to see how it relates to the others.",
  diagramDescription:
    "A Karma ring surrounds three petals: Tendencies, Situations and Emotions. Consciousness sits at their centre.",
  componentNames: {
    tendencies: "Tendencies",
    situations: "Situations",
    emotions: "Emotions",
    consciousness: "Consciousness",
    karma: "Karma",
  },
  components: {
    tendencies: {
      title: "Tendencies: The Individual",
      explanation:
        "The inclinations, values, beliefs and preferences a person brings with them.",
      examples: [
        "creativity",
        "responsibility",
        "fairness",
        "independence",
        "learning",
        "leadership",
      ],
      relates:
        "Shaped and tested by situations. Colours the emotions that arise. Made visible through consciousness.",
      related: ["situations", "emotions", "consciousness"],
    },
    situations: {
      title: "Situations: The Environment",
      explanation:
        "The circumstances, experiences and settings a person encounters.",
      examples: [
        "success and failure",
        "recognition and criticism",
        "conflict and cooperation",
        "uncertainty and change",
        "responsibility and authority",
      ],
      relates:
        "Tests tendencies. Triggers emotions. Changes over time, and is changed by action.",
      related: ["tendencies", "emotions", "karma"],
    },
    emotions: {
      title: "Emotions: The Experience",
      explanation:
        "The internal responses that arise when tendencies meet situations.",
      examples: [
        "satisfaction",
        "frustration",
        "belonging",
        "disappointment",
        "motivation",
        "insecurity",
      ],
      relates:
        "Arise where tendencies meet situations. Signal what matters. Observed by consciousness.",
      related: ["tendencies", "situations", "consciousness"],
    },
    consciousness: {
      title: "Consciousness: The Observer",
      explanation:
        "The capacity to notice what is happening between tendencies, situations and emotions, and to pause before responding.",
      examples: [
        "noticing a reaction",
        "naming an emotion",
        "questioning an assumption",
        "choosing a response",
      ],
      relates:
        "Observes tendencies, situations and emotions. Shapes the action that follows.",
      related: ["tendencies", "situations", "emotions", "karma"],
    },
    karma: {
      title: "Karma: The Expression",
      // DRAFT: for founder review
      explanation:
        "The core where Tendencies, Situations and Emotions meet, expressed through action: what we do, and how we do it.",
      examples: [
        "a decision",
        "a conversation",
        "a boundary",
        "a change of course",
      ],
      // DRAFT: for founder review
      relates:
        "Expresses the meeting of all three dimensions, shaped by consciousness. Changes the situations we meet next.",
      related: ["consciousness", "situations"],
    },
  },
  // DRAFT: for founder review
  intersections: {
    title: "Intersections",
    overlapLabels: {
      prarabdha: "Prarabdha",
      bhoga: "Bhoga",
      swabhava: "Swabhava",
    },
    items: [
      {
        term: "Swabhava",
        pair: "Tendencies + Emotions",
        text: "Our own nature: where what we are inclined towards meets what we feel.",
      },
      {
        term: "Prarabdha",
        pair: "Tendencies + Situations",
        text: "Where our tendencies meet the circumstances we find ourselves in.",
      },
      {
        term: "Bhoga",
        pair: "Situations + Emotions",
        text: "What we go through and feel as situations unfold.",
      },
    ],
    core: {
      term: "Karma",
      pair: "all three together",
      text: "how the interaction shows up in our actual decisions and actions.",
    },
    note: "These terms are working labels within this framework. They do not suggest that situations are predetermined or carry a hidden purpose.",
  },
  statesTitle: "Three possible coherence states",
  statesNote:
    "These are conceptual states, not validated psychological classifications.",
  states: [
    {
      title: "Aligned Coherence",
      text: "Personal inclinations and present experiences are broadly aligned.",
    },
    {
      title: "Conscious Coherence",
      text: "A person recognises a mismatch and consciously chooses how to respond.",
    },
    {
      title: "Unresolved Incoherence",
      text: "A persistent conflict remains unresolved.",
    },
  ],
  cta: "See how it applies",
} as const;

// DRAFT: for founder review
export const philosophyContent = {
  pageTitle: "The Philosophy of Coherence",
  metaDescription:
    "An early-stage exploration of why people experience the same world so differently.",
  intro: "An early-stage exploration of why people experience the same world so differently.",
  sections: [
    {
      number: "01",
      title: "Why do people respond differently to the same situation?",
      text: "Two people can receive the same feedback, the same deadline or the same change. One feels challenged, the other feels threatened. The situation is shared; what each person brings to it is not.",
    },
    {
      number: "02",
      title: "What are tendencies?",
      text: "Tendencies are our inherent inclinations: what we value, what we notice first, what we are drawn towards and what we resist. They are not fixed labels. They are the starting point of how we meet the world.",
    },
    {
      number: "03",
      title: "How do situations influence behaviour?",
      text: "Situations are the circumstances we encounter: success and failure, recognition and criticism, conflict and cooperation, uncertainty and change. A situation does not decide our behaviour on its own, but it tests our tendencies in ways we may not expect.",
    },
    {
      number: "04",
      title: "Why do emotions matter?",
      text: "Emotions are what we experience when tendencies meet situations. They signal where something matters to us, or where something conflicts with what we expected. Ignored, they drive reaction. Understood, they become information.",
    },
    {
      number: "05",
      title: "The role of consciousness and self-awareness",
      text: "Between experience and action there is a space: the ability to observe what is happening within us. Conscious awareness does not remove emotions or tendencies. It gives us a choice about how to respond instead of simply reacting.",
    },
    {
      number: "06",
      title: "Understanding coherence beyond satisfaction",
      text: "Satisfaction asks whether we are happy. Coherence asks a different question: do our inclinations, values, emotions and actions fit the situations we are in? A person can be comfortable and still out of alignment, or challenged and deeply aligned.",
    },
  ],
  model: {
    ariaLabel:
      "Tendencies plus Situations plus Emotions leads to Conscious Awareness, then Action",
    items: [
      { label: "Tendencies", accent: "tendency" },
      { label: "Situations", accent: "situation" },
      { label: "Emotions", accent: "emotion" },
      { label: "Conscious Awareness", accent: "outline" },
      { label: "Action", accent: "outline" },
    ],
    note: "A conceptual model under development, not a validated one.",
    text: "Conscious awareness can influence how a person responds, rather than leaving them to simply react to what they feel.",
  },
  karma: {
    title: "Karma: the expression of the interaction",
    paragraph:
      "In this framework, Karma is the expression of the interaction between tendencies, situations and emotions through action. What we do carries the imprint of who we are, what we met and what we felt.",
  },
  book: {
    badge: "Proposed book",
    title: "KARMA: The Flower with Three Petals",
    text: "The three petals represent Tendencies, Situations and Emotions. Consciousness is the centre that holds them together. Karma is how their interaction shows up in action.",
    publication: "Not yet published.",
    image: flowerImage,
    imageAlt: "A flower with three petals in blue, ochre and rose joined at a central point",
  },
  cta: "Continue to the Framework",
} as const;

// DRAFT: for founder review
export const assessmentContent = {
  pageTitle: "Assessment",
  metaDescription:
    "Explore how Coherence is designing a reflective assessment and try the placeholder demo questionnaire.",
  header: {
    badge: "Under Development",
    heading: "Discover the patterns behind your responses.",
    intro:
      "Coherence is developing an assessment to explore how tendencies, situations and emotions interact for an individual. What you can try below is a demonstration with placeholder questions.",
    plannedApproachTitle: "Planned approach",
    plannedApproach: [
      {
        title: "Preferred attention (planned)",
        text: "how people respond to words, concepts and visual choices.",
      },
      {
        title: "Situational responses",
        text: "hypothetical situations such as recognition and criticism, responsibility, conflict, cooperation and uncertainty.",
      },
      {
        title: "Emotional responses",
        text: "the emotions linked to those situations.",
      },
      {
        title: "Reflection",
        text: "why we respond the way we do.",
      },
    ],
  },
  demo: {
    banner: "Demo questions. Assessment under development.",
    introCard: {
      title: "Demo questionnaire",
      description:
        "Try a short set of placeholder questions across tendencies, situations, emotions, organisation and reflection.",
      facts: ["About 3 minutes", "No score or personality label is produced"],
      privacyNote:
        "Your responses may be recorded anonymously to help develop the Coherence assessment.",
      startCta: "Start the demo",
    },
    loadingText: "Loading demo questions...",
    errorFallback: "Unable to load demo questions right now.",
    retryCta: "Try again",
    backCta: "Back",
    skipCta: "Skip",
    nextCta: "Next",
    finishCta: "View responses",
    requiredHint: "Please choose an answer to continue.",
    textPlaceholder: "Write your reflection here (optional)...",
    maxTextLength: 500,
    sectionLabels: {
      tendencies: "Tendencies",
      situations: "Situations",
      emotions: "Emotions",
      organisation: "Organisation",
      reflection: "Reflection",
    },
    results: {
      heading: "Your responses",
      note: "These are your own answers, shown back to you. They are not an interpretation or a measurement.",
      whyICameLabel: "Why I came",
      howMatchesNowLabel: "How well it matches now",
      skippedLabel: "Skipped",
      // DRAFT: for founder review
      timedChoiceLabel: "Timed choice",
      // DRAFT: for founder review
      youChosePrefix: "You chose:",
      // DRAFT: for founder review
      noChoiceInTime: "No choice made in time",
      // DRAFT: for founder review
      choseWithoutTimer: "Chose without a timer",
      // DRAFT: for founder review
      timedChoiceNote:
        "This is your own first choice, shown back to you. It is not an interpretation or a measurement.",
      copyCta: "Copy my answers",
      copiedCta: "Copied to clipboard",
      copyFailedNote:
        "Could not copy automatically. You can select and copy your responses from this page.",
      restartCta: "Start again",
    },
    // DRAFT: for founder review
    imageRound: {
      preScreenText:
        "A quick first-instinct round. Six images will appear. Tap the one you are most drawn to.",
      startCta: "Start",
      noTimerLabel: "Take my time (no timer)",
      startedAnnouncement: "Round started",
      timeoutAnnouncement: "Time is up.",
    },
  },
  tseConcept: {
    badge: "Concept stage. Not yet built.",
    intro:
      "A proposed reflective assessment agent that helps an individual explore their tendencies (T), situations (S), emotions (E) and the actions that follow. It is a concept specification, not a working product.",
    clarifier:
      "It is a reflective tool, not a clinical diagnosis, a personality label or an employee-performance rating.",
    howItWorksTitle: "How it is planned to work",
    howItWorks: [
      {
        title: "Structured questions",
        text: "standardised questions answered on consistent scales.",
      },
      {
        title: "Adaptive conversation",
        text: "follow-up questions that explore interesting, unclear or contradictory answers, one at a time.",
      },
    ],
    modulesTitle: "Six planned modules",
    modules: [
      {
        number: "1",
        title: "Tendencies",
        text: "motivations, inclinations and recurring preferences.",
      },
      {
        number: "2",
        title: "Situations",
        text: "environment, career experiences, opportunities and constraints.",
      },
      {
        number: "3",
        title: "Emotions",
        text: "satisfaction, frustration, trust, confidence and belonging.",
      },
      {
        number: "4",
        title: "Intersections",
        text: "how the three overlap (Swabhava, Prarabdha, Bhoga).",
      },
      {
        number: "5",
        title: "Karma",
        text: "actual decisions, responses and actions.",
      },
      {
        number: "6",
        title: "Awareness",
        text: "recurring patterns and conscious change.",
      },
    ],
    principlesTitle: "Planned principles",
    principles: [
      "Keeps the user's own words separate from any AI interpretation.",
      "Keeps contradictory answers instead of discarding them.",
      "Never reduces the profile to a single Karma score; each dimension is reported separately.",
      "Asks one question at a time, avoids leading questions and allows uncertainty and disagreement.",
      "Does not infer clinical conditions or support employment decisions.",
      "Lets the user review, correct and delete their records.",
      "Any stored history or research use would require explicit consent and privacy controls.",
    ],
    statusParagraph:
      "The first pilot is exploratory. Reliability and validity have not been tested, and the tool should not be treated as a validated professional instrument until they have.",
    cta: "Join the Early Access Community",
  },
} as const;
