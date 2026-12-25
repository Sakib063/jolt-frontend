// The post used in the screenshots. Each part names the field Gemini put it in.
export const SAMPLE_POST = [
  { text: "We're hiring! 🎉 " },
  { text: 'Frontend Developer', field: 'title' },
  { text: ' at ' },
  { text: 'Larkfield Studio', field: 'company' },
  { text: '.\n\n' },
  {
    text: "You'll build booking screens for small hotels and keep them quick on old phones.",
    field: 'responsibilities',
  },
  { text: '\n\n' },
  { text: '1-2 years with React', field: 'experience' },
  { text: '. ' },
  { text: 'Some Node.js and MongoDB helps', field: 'skills' },
  { text: '. ' },
  { text: 'Any degree is fine', field: 'education' },
  { text: '.\n\n' },
  { text: '45,000 BDT a month, two festival bonuses, lunch on us', field: 'benefits' },
  { text: '.\n' },
  { text: 'Banani, Dhaka', field: 'location' },
  { text: '. ' },
  { text: 'Three days in the office, two at home', field: 'jobType' },
  { text: '.\n\n' },
  { text: 'Send your CV to jobs@larkfield.example', field: 'howToApply' },
  { text: ' by ' },
  { text: '15 January', field: 'deadline' },
  { text: '. #hiring #react #dhaka' },
];

export const samplePostText = SAMPLE_POST.map((part) => part.text).join('');
