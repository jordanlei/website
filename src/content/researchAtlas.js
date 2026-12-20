// Research content. Wording comes from Jordan's own papers, thesis, defense talk and CV — titles are
// the papers' or talks' own, summaries are his CV lines, and each story step is quoted or closely
// paraphrased from the source named beside it. Keep his hedges ("preliminary", "one monkey",
// "proof of principle"); don't add claims the sources don't make.
const R = '/images/research/'

export const researchAtlas = {
  title: 'Mechanisms of Attention and Planning',
  question: 'How does the brain implement attention and planning?',
  chapters: [
    {
      slug: 'attention',
      theme: 'Attention',
      // Paper title (Nature Communications 2026).
      title: 'Modeling attention and binding in the brain through bidirectional recurrent gating',
      meta: 'Salehi, Lei, Benjamin, Müller & Kording · Nat. Comm. 2026',
      cardMeta: 'Salehi, Lei et al. 2026',
      // CV.
      summary: 'Built a biologically inspired neural network with bidirectional recurrent gating that learns object recognition, grouping, orienting, tracking, pop-out, inhibition of return, and top-down search, reproducing signatures from psychophysics and neural modulation.',
      steps: [
        // Paper abstract and Fig. 1 caption.
        { label: 'Architecture', title: 'Bottom-up connections transmit features; top-down and lateral connections transmit attentional gating signals.', text: 'A Feature pathway extracts features. An Attention pathway combines top-down information, the task signal and feature maps into attention maps, which multiplicatively modulate the feature maps of the next iteration.', image: `${R}attention-architecture.png`, alt: 'Model architecture: feature and attention pathways with bidirectional recurrent gating' },
        // Paper Fig. 1b and results.
        { label: 'Tasks', title: 'One architecture, many attention tasks.', text: 'The same model learns object recognition, inhibition of return, perceptual grouping, visual inference, object tracking, pop-out and top-down search, on digits and on natural images.', image: `${R}attention-tasks.png`, alt: 'Inputs, predicted attention maps and targets for each attention task' },
        // Paper abstract.
        { label: 'Neural findings', title: 'It also replicates neural findings.', text: 'Increased activity for attended objects, features and locations, attention-invariant tuning, and relatively late onset attention.', image: `${R}attention-tasks.png`, alt: 'Inputs, predicted attention maps and targets for each attention task' },
      ],
      resources: [{ href: 'https://www.nature.com/articles/s41467-026-72146-9', label: 'Nature Communications' }],
    },
    {
      slug: 'uncertainty',
      theme: 'Stochasticity',
      // Paper title (Nature Communications 2026).
      title: 'Environmental stochasticity reduces human planning effort',
      meta: 'Lei, Olieslagers, Arfaei, Lin & Ma · Nat. Comm. 2026',
      cardMeta: 'Lei et al. 2026',
      // Defense talk, Part 1.
      question: 'How do people adapt their plans in unpredictable environments?',
      // CV.
      summary: 'Designed and analyzed three behavioral experiments varying reward reliability, environmental volatility, and action controllability. Showed that people reduce planning effort as environments become more stochastic; computational model comparison linked this adaptation to less precise, more compressed choice policies.',
      steps: [
        // Defense talk, "Triangle of Treasures".
        { label: 'Task', title: 'Triangle of Treasures', text: 'Plan a route to the bottom of a triangle of treasure chests, moving left or right with the F and J keys, to get as many points as possible. 100 participants per experiment.', image: `${R}treasure-task.png`, alt: 'The Triangle of Treasures task' },
        // Thesis ch. 2 and defense talk.
        { label: 'Three kinds of stochasticity', title: 'Reliability, volatility, controllability.', text: 'Mystery chests pay a random number instead of what is written on the front; chests further down can change before you reach them; or a move can carry you to the other branch. Participants know only the probability.', image: `${R}treasure-task.png`, alt: 'The Triangle of Treasures task' },
        // Thesis ch. 2.
        { label: 'Model comparison', title: 'Filtering stays fixed; sensitivity to value changes.', text: 'Models separated a depth filter on which futures people consider from policy compression, a change in how sensitive choices are to value. The best models kept the filter constant across stochasticity levels while the sensitivity parameter β varied.', image: `${R}treasure-modelcomparison.png`, alt: 'Model comparison across reliability, volatility and controllability' },
        // Thesis ch. 2.
        { label: 'Result', title: 'As stochasticity level increased, participants reduced cognitive effort via policy compression.', text: 'First-choice response times fell, and fitted log β declined, in all three kinds of stochasticity.', image: `${R}treasure-policy-compression.png`, alt: 'Choice, reward and policy-compression results across conditions' },
        // Defense talk, policy-compression card; thesis abstract.
        { label: 'Takeaway', quote: 'When precision doesn’t pay off, people stop caring about small differences in value.', text: 'Across three forms of stochasticity, people adapt by exerting less planning effort and becoming less sensitive to differences in future values.', image: `${R}treasure-policy-compression.png`, alt: 'Choice, reward and policy-compression results across conditions' },
      ],
      dynamicFigure: 'stochasticity',
      resources: [{ href: 'https://www.nature.com/articles/s41467-026-78023-9', label: 'Nature Communications' }],
      badges: [
        { label: 'TiCS spotlight', href: 'https://www.cell.com/trends/cognitive-sciences/fulltext/S1364-6613(26)00260-3' },
        { label: 'WSJ feature', href: 'https://www.wsj.com/finance/investing/up-down-up-dont-let-this-manic-stock-market-drive-you-crazy-a8692607' },
      ],
      // The Intelligent Investor (WSJ), Dec. 18, 2026; quoted verbatim.
      press: {
        outlet: 'The Wall Street Journal',
        column: 'The Intelligent Investor',
        date: 'Dec. 18, 2026',
        headline: 'Up, Down, Up! Don’t Let This Manic Stock Market Drive You Crazy',
        quote: 'It’s as if we feel that thinking harder about what to do is “not worth it” when a situation seems unpredictable.',
        href: 'https://www.wsj.com/finance/investing/up-down-up-dont-let-this-manic-stock-market-drive-you-crazy-a8692607',
      },
    },
    {
      slug: 'opponents',
      theme: 'Neural',
      // Talk title (RLDM 2025).
      title: 'Choice and deliberation in a strategic planning game in monkeys',
      meta: 'With the Lee lab, Johns Hopkins · Preliminary, one monkey',
      cardMeta: 'Preliminary',
      // Defense talk, Part 2.
      question: 'How does the brain plan in complex strategy games?',
      // CV.
      summary: 'In collaboration with Daeyeol Lee’s lab at Johns Hopkins, studied a rhesus macaque playing Four-in-a-Row by jointly analyzing choices, gaze, and frontostriatal recordings. Developed computational models to test how the animal searches future game states; preliminary behavioral and neural evidence favored feature-based tree search over myopic choice.',
      steps: [
        // Defense talk, "Our approach".
        { label: 'Task', title: 'Monkey vs. computer: be the first to get four in a row.', text: 'Players take turns placing a piece on any empty square of a 4 × 9 board. 5,764 games, a 51% win rate, rewarded only for a win.', image: `${R}fourinarow-task.png`, alt: 'The Four-in-a-Row task' },
        // Defense talk, "Our approach".
        { label: 'A large game', title: 'About 10¹⁶ possible boards.', text: '47.1% of the boards the monkey faced were never-before-seen.', image: `${R}fourinarow-task.png`, alt: 'The Four-in-a-Row task' },
        // Thesis ch. 3.
        { label: 'Model comparison', title: 'Feature-based tree search fit choices better than myopic choice.', text: 'The monkey searches fairly shallowly, but does perform search: considerably shallower than reported in humans.', image: `${R}fourinarow-model-comparison.png`, alt: 'Cross-validated comparison of tree-search, myopic and lesioned models' },
        // Thesis ch. 3.
        { label: 'Neurons', title: 'DMPFC, DLPFC and caudate track tree-search value.', text: 'The tracking persists after controlling for the myopic model, and tree search explains firing-rate variance better than the myopic model.', image: `${R}fourinarow-neural-comparison.png`, alt: 'Per-neuron variance explained by tree search versus myopic models' },
        // Thesis abstract and conclusion.
        { label: 'Takeaway', quote: 'Early evidence that the monkey engages in deeper-than-myopic search.', text: 'This finding should be read as preliminary: the data so far come from a single monkey, with a second to follow.', image: `${R}fourinarow-neural-comparison.png`, alt: 'Per-neuron variance explained by tree search versus myopic models' },
      ],
      dynamicFigure: 'monkey',
      resources: [{ href: '/files/NeuralPoster.pdf', label: 'Poster' }],
    },
    {
      slug: 'metacontrol',
      theme: 'Metacontrol',
      // CV.
      title: 'Metaplanning in chess',
      meta: 'With Marcelo Mattar and Tom Griffiths · Ongoing',
      cardMeta: 'Ongoing',
      // Defense talk, Part 3.
      question: 'Can we learn when to think?',
      // CV.
      summary: 'With Marcelo Mattar (NYU) and Tom Griffiths (Princeton), developing a graph neural network that learns when to stop or continue search from an evolving chess game tree, modeling how people allocate computation during planning.',
      steps: [
        // Defense talk, "Plan or act?".
        { label: 'Plan or act?', title: 'People weigh the cognitive costs and benefits of thinking when making decisions.', text: 'Knowing when to stop thinking is critical: stop too early or too late, and both cost.', image: `${R}chess-metacontroller.png`, alt: 'The metacontrol loop: planner, metacontroller, halt or continue' },
        // Thesis ch. 4.
        { label: 'Metacontrol', title: 'After each expansion, continue or halt.', text: 'A planner grows a search tree one expansion at a time. After each one, a metacontroller reads the whole partial tree and chooses to continue or to halt and play the current best move. It is trained to minimize regret under a cost per step.', image: `${R}chess-metacontroller.png`, alt: 'The metacontrol loop: planner, metacontroller, halt or continue' },
        // Thesis ch. 4.
        { label: 'Which stopping rule wins?', title: 'Competitive with or better than the baselines in most cost regimes.', text: 'Compared with always stopping, always continuing, a fixed stop, tree statistics and the action gap. Not in every regime: at one cost setting (λ = 0.003), the action-gap rule does better.', image: `${R}chess-metacontroller-frontier.png`, alt: 'Regret of the metacontroller and baseline stopping rules' },
        // Thesis abstract and ch. 4.
        { label: 'Takeaway', quote: 'The halt-or-continue decision is learnable from tree structure alone.', text: 'A proof of principle. Work on this project is ongoing.', image: `${R}chess-frontier.png`, alt: 'Regret against stopping step for each stopping rule' },
      ],
      dynamicFigure: 'chess',
      resources: [],
    },
  ],
}
