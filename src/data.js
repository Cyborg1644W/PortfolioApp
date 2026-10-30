export const profile = {
  name: 'Reindel Andrada', email: 'reindelandrada@gmail.com',
  links: [{label: 'GitHub', url: 'https://github.com/Cyborg1644W'}, {label: 'LinkedIn', url: 'https://linkedin.com/in/reindelandrada'}, {label: 'LeetCode', url: 'https://leetcode.com/u/Reindel'}],
};
export const projects = [
  {
    id: 'economind', number: '01', category: 'MACHINE LEARNING', title: 'EconoMind', subtitle: 'Making household spending easier to understand.', status: 'Bootcamp capstone · 2025',
    problem: 'Household spending data is complex. It can be difficult to see where everyday expenses are heading.',
    purpose: 'Turn Philippine socioeconomic data into a clearer picture of household expenditure trends.',
    solution: 'A forecasting tool that cleans economic data, reveals patterns, and predicts spending trends.',
    stack: ['Python', 'Data analytics', 'AI forecasting'], flow: ['Socioeconomic data', 'Cleaning', 'Visualization', 'Forecast model', 'Spending trends'],
    architecture: 'A Python data pipeline prepares and visualizes economic datasets before training a predictive model. Presented at the Uplift & Wells Fargo Data Bootcamp.',
    structures: 'Tabular socioeconomic datasets and model inputs. The source material does not specify the model family or exact libraries.',
    security: 'Security direction: validate data provenance and assess sensitive fields before expanding the dataset. No implemented security protocol is documented in this case study.',
  },
  {
    id: 'pawi', number: '02', category: 'APPLICATION DEVELOPMENT', title: 'Pawi', subtitle: 'A little more focus. A clearer view of progress.', status: 'Internal testing',
    problem: 'Study sessions need to be recorded reliably, even when there is no internet connection.',
    purpose: 'Help students build a study habit and understand how they spend their focus time.',
    solution: 'An offline-first Android timer that saves study sessions and turns them into useful statistics.',
    stack: ['Java', 'Android', 'Local database', 'Play Console'], flow: ['Study session', 'Timer logic', 'Local database', 'Statistics'],
    architecture: 'A local database stores sessions, historical statistics, and application state. Java timekeeping and data processing connect the timer to the offline data layer.',
    structures: 'Session records, historical statistics, and persisted application state. The database engine is not specified in the supplied material.',
    security: 'Reliability focus: background execution and concurrent processes are being tested to protect session continuity. Encryption and other security protocols are not documented.',
  },
  {
    id: 'sign-language', number: '03', category: 'COMPUTER VISION', title: 'From gesture to text', subtitle: 'Exploring a more accessible way to communicate.', status: 'Ongoing',
    problem: 'Alphanumeric sign gestures are not understood by everyone, creating a communication barrier.',
    purpose: 'Explore how computer vision can make signed letters and numbers easier to understand.',
    solution: 'A live camera application that recognizes alphanumeric hand gestures and translates them into text.',
    stack: ['Python', 'OpenCV', 'MediaPipe'], flow: ['Camera', 'OpenCV', '21 hand landmarks', 'Spatial logic', 'Text'],
    architecture: 'OpenCV handles the live video input. MediaPipe maps 21 hand landmarks, and a custom finger-tracking algorithm applies spatial logic to distinguish gestures.',
    structures: 'Coordinate-based hand landmarks and spatial comparisons. This project recognizes alphanumeric gestures; it does not claim full sign-language translation.',
    security: 'Privacy direction: document camera permissions and frame retention before wider release. The supplied case study does not establish a storage or transmission policy.',
  },
];
export const education = [
  {id: 'tup', short: 'TUP', school: 'Technological University of the Philippines', program: 'BS in Computer Science', years: '2025 — present', coordinates: [14.587079, 120.9844868], note: 'DOST-SEI Undergraduate Scholar · DataCamp Data x Engineering Pilipinas Scholar'},
  {id: 'umak', short: 'UMak', school: 'University of Makati', program: 'Senior High School · STEM', years: '2023 — 2025', coordinates: [14.5633428, 121.0565387], note: 'Represented the university at NCR Math Whizz 2025, with a focus on Combinatorics.'},
];
export const certificates = [
  ['CS50x', 'Harvard University · edX', 'In progress'],
  ['Python for Everybody', 'University of Michigan · Coursera', 'Mar 2026'],
  ['Cyber Security Fundamentals', 'IBM', 'Dec 2025'],
  ['Artificial Intelligence Fundamentals', 'IBM', 'Sep 2025'],
  ['Python for AI and Data', 'Wells Fargo & Uplift Code Camp', 'May 2025'],
];
