import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../core/chat.service';

type Msg = { from: 'user' | 'bot'; text: string };

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.html'
})
export class ChatbotComponent {
  open = false;
  input = '';
  messages: Msg[] = [
    { from: 'bot', text: 'Hi! Ask me about registering, logging in, or your account.' }
  ];
  busy = false;

  constructor(private chat: ChatService) {}

  toggle() { this.open = !this.open; }

  async send() {
    const text = this.input.trim();
    if (!text || this.busy) return;
    this.messages.push({ from: 'user', text });
    this.input = '';
    this.busy = true;
    try {
      const res = await this.chat.ask(text);
      this.messages.push({ from: 'bot', text: res.reply || '(no reply)' });
    } catch {
      this.messages.push({ from: 'bot', text: 'Sorry, I had trouble answering that.' });
    } finally {
      this.busy = false;
      setTimeout(() => this.scrollToEnd(), 0);
    }
  }

  private scrollToEnd() {
    const box = document.getElementById('chat-scroll');
    if (box) box.scrollTop = box.scrollHeight;
  }
}