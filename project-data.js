/* =====================================================================
   PROJECT PROGRESS DATA  (edit this file to update project.html)

   status of a station:  'done' | 'now' | 'next' | 'later'
   Exactly one station should be 'now'  (the "You are here" pin).
   tag of a decision:
     'mine'      idea or requirement came from me
     'override'  I chose against the assistant's recommendation
     'choice'    I picked among the drafted options
     'accepted'  I took the recommended option
   REPO: set to the public GitHub URL of the study repository to turn
         record paths into links, e.g. 'https://github.com/USER/REPO'
   No dates or exam schedules on the site: Stage numbers only.
   ===================================================================== */
window.PROJECT = {
  REPO: '',
  decisionCount: 6,   // D1 to D6 in docs/DECISIONS.md

  stations: [
    {
      id: 'now', status: 'now', when: 'Stage 1',
      title: 'Which substations can take one unit?',
      sub: 'Substation by unit size: how much N-1 margin is left?',
      steps: [
        { title: 'Done: restart small',
          text: 'A new, smaller project. Only the raw data was carried over, with checksums matched.',
          decisions: ['D1', 'D2', 'D3'] },
        { title: 'Done: the question',
          text: 'Find the substations that can take one unit under N-1, then ask what they have in common. A reuse of existing industrial sites is mentioned only in the discussion.',
          decisions: ['D4', 'D5'] },
        { title: 'Done: data figures',
          text: 'One figure per dataset: KEPCO hourly use, KMA temperature, and line projects from Ministry notices.',
          decisions: ['D6'] },
        { title: 'Next: public substation data', text: 'Check which substations and connection headroom are published.' },
        { title: 'Then: candidates and unit definition', text: 'Pick a few candidate substations of different types, and define the data center unit.' },
        { title: 'Then: prediction, calculation, map', text: 'I write my prediction first, then calculate and draw the heatmap and the metro map.' }
      ]
    },
    {
      id: 'criteria', status: 'next', when: 'Stage 2',
      title: 'Minimum infrastructure',
      sub: 'Compare passing and failing substations and turn the difference into a siting checklist.',
      steps: []
    },
    {
      id: 'bess', status: 'later', when: 'Stage 3',
      title: 'Battery extension',
      sub: 'How much does a BESS relax the criterion?',
      steps: []
    },
    {
      id: 'control', status: 'later', when: 'Stage 4',
      title: 'Control extension',
      sub: 'A BESS controller and the behavior right after an outage.',
      steps: []
    }
  ],

  decisions: {
    D1: { title: 'How to restart', tag: 'choice',
          q: 'A new folder inside the old repository, or a new project?',
          options: [['v3 folder in the same repository', 0], ['New project', 1]],
          who: 'Options drafted by Claude. Choice mine.',
          why: 'Start clean. Only the raw data was copied, with checksums matched.' },
    D2: { title: 'Model level', tag: 'choice',
          q: 'Substation hosting capacity, power flow on a synthetic network, or an information request?',
          options: [['Substation-level hosting capacity', 1], ['Synthetic-network power flow', 0], ['Information disclosure request', 0]],
          who: 'Options drafted by Claude. Choice mine.',
          why: 'Finishes quickly with public data, and the result is easy to read.' },
    D3: { title: 'How to keep records', tag: 'choice',
          q: 'One line per decision in Korean, or a full bilingual form?',
          options: [['One line in Korean', 1], ['Full bilingual form', 0]],
          who: 'Options drafted by Claude. Choice mine; I added that the final report is written in English as a paper.',
          why: 'Records should stay smaller than the results.' },
    D4: { title: 'The research question', tag: 'accepted',
          q: 'Center on a minimum infrastructure criterion alone, or on which substations pass and what they share?',
          options: [['Minimum criterion only', 0], ['Passing substations, then their common conditions', 1]],
          who: 'The ideas were mine: metro grid limits, a data center unit, a siting criterion, battery as an extension. Claude worded the options.',
          why: 'The criterion follows naturally from the heatmap.' },
    D5: { title: 'Reusing industrial sites', tag: 'override',
          q: 'Should reuse of existing industrial sites change the study?',
          options: [['Mention in the discussion only', 1], ['Switch the study to reuse', 0], ['Add a net-load scenario (recommended)', 0]],
          who: 'I raised the case (Goodman Group, former Lumileds site in San Jose). Options drafted by Claude.',
          why: 'Keeps the study clean and gets to results sooner.' },
    D6: { title: 'Unit of the KEPCO data', tag: 'choice',
          q: 'The file states no unit. Assume MWh, or wait until it is confirmed on the data portal?',
          options: [['Assume MWh and label it', 1], ['Confirm on the portal first', 0]],
          who: 'The MWh estimate and its size check came from Claude. Choice mine.',
          why: 'Yearly totals of 464 to 519 TWh look plausible. The count of customers also changes, so yearly rises are not read as load growth.' }
  }
};
