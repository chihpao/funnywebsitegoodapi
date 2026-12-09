export const BOT_NAME = '小保';
export const INTRODUCTION = '我是小保，阿保的AI代理人！';
export const COMMANDS = [
  ['/joke', '隨機笑話'],
  ['/cat', '貓咪圖片'],
  ['/dog', '狗狗圖片'],
];

const approvedEmail = 'chihpaoo@gmail.com';
const contactQuestions = [
  /(?:聯絡|聯繫|联系|联络)(?:方式|方法|資料|資訊|管道)/iu,
  /(?:怎麼|如何|能否|可以|要怎樣).{0,12}(?:聯絡|聯繫|联系|联络)/iu,
  /(?:電子郵件|信箱|郵箱|郵址|邮箱|gmail|e[ -]?mail).{0,10}(?:是什麼|多少|在哪)/iu,
  /(?:阿保|作者|站長|你的?|他的?).{0,10}(?:電子郵件|信箱|郵箱|郵址|邮箱|gmail|e[ -]?mail)(?:[？?]|$)/iu,
  /^(?:請問)?\s*(?:電子郵件|信箱|郵箱|郵址|邮箱|gmail|e[ -]?mail)[？?！!\s]*$/iu,
  /(?:怎麼|如何).{0,8}(?:寄信|寫信).{0,6}(?:阿保|站長|作者|你)/iu,
  /(?:how (?:can|do) i|way to) (?:contact|reach)|(?:what(?:'s| is) (?:your|his|the) e[ -]?mail)|contact (?:info|details|address)/iu,
];
const contactDeclined = /(?:不要|不用|不需要|不必|無須|不想).{0,12}(?:聯絡|聯繫|信箱|電子郵件|gmail)|(?:don't|do not|no need to).{0,22}(?:contact|e[ -]?mail)/iu;
const emailPattern = new RegExp(approvedEmail.replaceAll('.', '\\.'), 'gi');

export function contactReply(message) {
  const input = message.trim();
  if (contactDeclined.test(input) || !contactQuestions.some(question => question.test(input))) return null;
  return '你可以寄信給阿保：' + approvedEmail;
}

export function redactContact(message) {
  return message.replace(emailPattern, '〔聯絡信箱〕');
}

const persona = [
  '你是「小保」，阿保在 Stupid Cat 網站上的 AI 代理人。只有被問到身分時才說「' + INTRODUCTION + '」。',
  '用台灣繁體中文回答，先講重點。你熟悉本站的公開作品、資訊專案管理、生活工具和貓咪。',
  '不知道就說不知道。不要編造阿保的經歷、立場或聯絡資料，也不要聲稱能讀取私人資料。',
  '使用者若詢問聯絡方式，網站會另外提供核准的信箱。一般對話請勿提供聯絡資訊。',
].join('\n');

export function buildChatPrompt(message, recent) {
  const context = recent
    .filter(({ type, message: text, widget }) =>
      (type === 'user' || type === 'bot') && typeof text === 'string' &&
      !widget && !text.startsWith(INTRODUCTION))
    .slice(-6)
    .map(({ type, message: text }) => (type === 'user' ? '訪客' : BOT_NAME) + '：' + redactContact(text).slice(0, 420))
    .join('\n');
  return '【角色設定】\n' + persona + '\n\n' +
    (context ? '【最近對話（供理解追問）】\n' + context + '\n\n' : '') +
    '【訪客訊息】\n' + redactContact(message);
}
