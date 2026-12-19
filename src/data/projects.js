const github = 'https://github.com/mohammed1007/';

export const SHOWROOM = [
  {
    id: 'mawsemi', title: 'Mawsemi × IOS', category: 'Event operations',
    headline: 'Built in a day. Ready for the event.',
    intro: 'The event was days away. I built a Supabase system so staff could register guests, track plus-ones and assign tours from one screen.',
    stack: ['React', 'Supabase', 'Cloudflare Pages'],
    challenge: 'The event was days away. Staff needed to register arrivals, track plus-ones and know who was looking after each group.',
    solution: 'A QR registration page feeds a shared guest list, with a staff dashboard for assignments and attendance.',
    contribution: 'I built the registration flow, database and staff tools, including checks for duplicate phone numbers.',
    technology: 'React powers the two views. Supabase stores the shared records and keeps two managers from claiming the same guest.',
    desc: 'The team had a working guest management system in one day, with registration and tour coordination in one place.',
    note: 'The showroom simulates invitations and check-in with fictional guests. The event database is never contacted.',
    demo: 'Simulated check-in with fictional guests'
  },
  {
    id: 'gymlog', title: 'GymLog', category: 'Mobile fitness',
    headline: 'Your entire workout. Even without a signal.',
    intro: 'I built a workout tracker I could use between sets. Once loaded, it keeps training logs on the device, even when the connection drops.',
    stack: ['React', 'TypeScript', 'Dexie', 'Recharts', 'Vite PWA'],
    repo: github+'gymlog', live: 'https://gymlog-jade.vercel.app/',
    challenge: 'A slow connection and too many taps get in the way of recording a set before the next one starts.',
    solution: 'A mobile workout log with routines, rest timers and charts that show changes in strength over time.',
    contribution: 'I designed the training flow, built the set logger and turned saved workouts into progress views.',
    technology: 'Dexie keeps workouts in IndexedDB. A service worker caches the app after the first visit and Recharts draws the history.',
    desc: 'Lifters can record sets offline after setup and review their previous sessions on the same device.',
    note: 'This demo uses sample sessions. The estimated max uses the Epley formula. Open GymLog to save your own workouts.',
    demo: 'Sample training history'
  },
  {
    id: 'hedeya', title: 'Hedeya', category: 'Shared experiences',
    headline: 'A little mystery makes giving more fun.',
    intro: 'A private gift exchange for families. Everyone can share ideas and ask questions without giving away the surprise.',
    stack: ['JavaScript', 'PostgreSQL', 'Vercel'], live: 'https://hedeya-family.vercel.app/',
    challenge: 'A family gift exchange needed to work across separate phones while keeping each match a secret.',
    solution: 'Participants join with an exchange code, choose their name and use a PIN. They can browse wishlists, ask anonymous questions and chat.',
    contribution: 'I built the sign-in flow, exchange logic and shared spaces, then simplified the steps for family members.',
    technology: 'A JavaScript interface talks to a Vercel API. PostgreSQL stores shared records and the server verifies PINs.',
    desc: 'The group can coordinate gifts in one place while each participant sees their own private assignment.',
    note: 'Try the draw with fictional participants. Questions, selections and chat stay in this tab.',
    demo: 'Fictional family exchange'
  },
  {
    id: 'life-transformer', title: 'Life Transformer', category: 'Financial dashboard',
    headline: 'See where your money could take you.',
    intro: 'A planning dashboard that connects everyday spending, debts and bigger goals. Adjust the example budget to see what changes.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    repo: github+'life-transformer-app', live: 'https://life-transformer-app.vercel.app/',
    challenge: 'When goals and debts live in separate lists, it is hard to see what is affordable this month.',
    solution: 'One dashboard brings income, debt and purchase goals together so the user can set priorities.',
    contribution: 'I designed the dashboard, implemented goal funding and connected the interface to a Python API.',
    technology: 'Next.js handles the dashboard. FastAPI runs the financial logic and SQLAlchemy maps the records to PostgreSQL.',
    desc: 'A single budget now shows how much is available for individual goals and what still needs funding.',
    note: 'This interactive example assumes a fixed monthly budget, constant contributions and no investment returns.',
    demo: 'Illustrative budget'
  },
  {
    id: 'hustle', title: 'Hustle Tracker', category: 'Freelance productivity',
    headline: 'Make every working hour count.',
    intro: 'A workspace for freelancers juggling different projects and rates. Log work and see how each project contributes to earnings.',
    stack: ['Next.js', 'React', 'Recharts'], live: 'https://hustle-tracker-sable.vercel.app/',
    challenge: 'Different rates and scattered work logs make it easy to lose track of what a project has earned.',
    solution: 'A project-based tracker brings rates, work entries and earnings history into one view.',
    contribution: 'I built the project settings, work logging flow and progress reports.',
    technology: 'Next.js and React manage the interface, browser storage keeps entries on the device and Recharts plots progress.',
    desc: 'Freelancers can review their logged work and compare earnings without maintaining a separate spreadsheet.',
    note: 'The stopwatch is a showroom simulation. It uses example projects and rates, separate from the live app.',
    demo: 'Simulated work session'
  },
  {
    id: 'cpp-lb', title: 'C++ Load Balancer', category: 'Systems engineering',
    headline: 'Behind every seamless experience.',
    intro: 'What gets served first when requests pile up? I built a priority queue in C++ to move urgent work ahead of background tasks.',
    stack: ['C++', 'Max-heap', 'Priority queue'], repo: github+'cpp-load-balancer',
    challenge: 'In a busy queue, a critical request can get stuck behind routine background work.',
    solution: 'An array-backed max-heap moves the highest-priority request to the front of the queue.',
    contribution: 'I wrote the queue, insertion and removal operations, memory handling and a simulated workload in C++.',
    technology: 'A binary heap keeps inserts and removals logarithmic, without sorting the whole queue after each request.',
    desc: 'The simulation serves higher-priority requests first, even when routine tasks entered the queue earlier.',
    note: 'The showroom illustrates a separate routing concept. It splits requests evenly across available servers and counts simulated traffic only.',
    demo: 'Routing concept / simulated requests'
  }
];

export const ARCHIVE = [
  {
    id:'tiny-compiler', title:'TINY Compiler', category:'Language tooling',
    headline:'From text to tokens.', intro:'Edit the arithmetic expression to change the tree.',
    repo:github+'TINY-Compiler-CSharp',stack:['C#','.NET','Windows Forms'],
    challenge:'A compiler needs to identify language elements and flag mistakes before it can interpret code.',
    solution:'A scanner separates TINY programs into identifiers, values, operators and keywords.',
    contribution:'I implemented token recognition, comment handling and an error list.',
    technology:'C# handles scanning. Windows Forms displays the source beside its token stream.',
    desc:'The scanner exposes tokens and errors for inspection. The web demo separately illustrates arithmetic parsing.',
    note:'The expression tree is a browser illustration of operator precedence, separate from the C# scanner.'
  },
  {
    id:'java-rules', title:'Java Rules Engine', category:'Software architecture',
    headline:'One rule at a time.', intro:'Change a check to see where validation stops.',
    repo:github+'java-rules-engine',stack:['Java','Strategy pattern'],
    challenge:'As validation rules change, a single chain of conditions gets harder to maintain.',
    solution:'A processor evaluates independent rules against a transaction.',
    contribution:'I defined the interfaces and implemented the rule processor and example policies.',
    technology:'Java interfaces and the Strategy pattern let each policy change independently.',
    desc:'New checks can be added without rewriting the processor.',
    note:'The interactive example uses three illustrative request checks.'
  },
  {
    id:'astar', title:'A* Pathfinding', category:'Search algorithms',
    headline:'Finding a way through.', intro:'Tap the grid to build walls or remove them. The shortest path updates automatically.',
    repo:github+'A-Star-Pathfinding-Engine',stack:['Python','Tkinter','A*'],
    challenge:'A route through obstacles must account for the cost of crossing different terrain.',
    solution:'A grid visualizer shows how A* combines cost so far with estimated distance to a goal.',
    contribution:'I built the search, terrain model and visualization.',
    technology:'Python runs the search and Tkinter renders the grid and the chosen path.',
    desc:'The visualizer makes it possible to compare routes across weighted terrain.',
    note:'The browser version uses a smaller grid with equal step costs and four directions.'
  }
];

export const PROJECTS = [...SHOWROOM, ...ARCHIVE];
