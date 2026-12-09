import { contactReply, INTRODUCTION } from './identity';

class MessageParser {
  constructor(actionProvider, config) {
    this.actionProvider = actionProvider;
    this.config = config;
  }

  parse(message) {
    const input = message.trim();
    const contact = contactReply(input);
    if (contact) return this.actionProvider.replyLocally(contact);

    if (/^(?:你是誰|你叫什麼名字|介紹一下你自己|請自我介紹|你好|您好|哈囉|hi|hello)[。！？?!\s]*$/iu.test(input)) {
      return this.actionProvider.replyLocally(INTRODUCTION);
    }
    return this.actionProvider.handleMessage(input);
  }
}

export default MessageParser;