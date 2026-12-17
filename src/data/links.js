// This is mock data.
// In a real application, getLinks() will fetch the links from a server
// that reads them from a database.

export const mockLinks = [
  {
    title: 'MDN Web Docs',
    url: 'https://developer.mozilla.org/',
    category: 'לימוד',
    description: 'תיעוד מקיף של HTML, CSS ו-JavaScript',
  },
  {
    title: 'The Modern JavaScript Tutorial',
    url: 'https://javascript.info/',
    category: 'לימוד',
    description: 'מדריך JavaScript מסודר, מהבסיס ועד נושאים מתקדמים',
  },
  {
    title: 'web.dev',
    url: 'https://web.dev/learn',
    category: 'לימוד',
    description: 'קורסים קצרים על פיתוח אתרים מהירים ונגישים',
  },
  {
    title: 'GitHub',
    url: 'https://github.com/',
    category: 'כלים',
    description: 'אחסון קוד, ניהול גרסאות ועבודה משותפת',
  },
  {
    title: 'Visual Studio Code',
    url: 'https://code.visualstudio.com/',
    category: 'כלים',
    description: 'עורך קוד חינמי עם הרבה תוספים',
  },
  {
    title: 'Can I use',
    url: 'https://caniuse.com/',
    category: 'כלים',
    description: 'בדיקת תמיכה של דפדפנים בתכונות שונות',
  },
  {
    title: 'Stack Overflow',
    url: 'https://stackoverflow.com/',
    category: 'קהילה',
    description: 'שאלות ותשובות של מתכנתים מכל העולם',
  },
  {
    title: 'DEV Community',
    url: 'https://dev.to/',
    category: 'קהילה',
    description: 'פוסטים ודיונים של מפתחים ומפתחות',
  },
  {
    title: 'Hacker News',
    url: 'https://news.ycombinator.com/',
    category: 'קהילה',
    description: 'חדשות ודיונים על טכנולוגיה וסטארטאפים',
  },
  {
    title: 'הבלוג שלי',
    url: 'https://example.com/blog',
    category: 'אישי',
    description: 'רשימות ומחשבות על מה שלמדתי בדרך',
  },
  {
    title: 'תיק העבודות שלי',
    url: 'https://example.com/portfolio/projects?sort=newest&language=he&view=detailed-list',
    category: 'אישי',
    description: 'פרויקטים שבניתי, עם הסבר קצר על כל אחד',
  },
  {
    title: 'רשימת הקריאה שלי',
    url: 'https://example.com/reading-list',
    category: 'אישי',
    description: 'ספרים ומאמרים ששמרתי לקריאה',
  },
];

export async function getLinks() {
  return mockLinks;
}
