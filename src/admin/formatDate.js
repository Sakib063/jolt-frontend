const format = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export default (value) => format.format(new Date(value));
