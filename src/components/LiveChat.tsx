/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, X, Send, Sparkles, AlertCircle } from 'lucide-react';

export default function LiveChat() {
  const { chatOpen, setChatOpen, chatMessages, sendChatMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const [showNotification, setShowNotification] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  const handlePresetClick = (topic: string) => {
    sendChatMessage(topic);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Chat Trigger Bubble */}
      {!chatOpen && (
        <div className="relative flex flex-col items-end">
          {showNotification && (
            <div className="mb-3 mr-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3.5 rounded-2xl shadow-2xl border border-amber-200 dark:border-slate-700 max-w-xs animate-bounce relative">
              <button 
                onClick={() => setShowNotification(false)}
                className="absolute top-1.5 right-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3 h-3" />
              </button>
              <div className="flex gap-2 items-start text-xs leading-relaxed">
                <Sparkles className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900 dark:text-amber-400">Premium Concierge</span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Need help designing your luxury lighting setup? Let’s talk.</p>
                </div>
              </div>
            </div>
          )}
          
          <button
            onClick={() => {
              setChatOpen(true);
              setShowNotification(false);
            }}
            className="w-14 h-14 bg-gradient-to-r from-[#1E293B] to-[#0F1720] hover:from-[#2A3B54] hover:to-[#17222E] dark:from-[#F4B400] dark:to-[#E0A400] dark:text-slate-950 text-amber-400 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(244,180,0,0.15)] hover:scale-105 transition-all cursor-pointer relative border border-amber-400/30"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4B400] dark:bg-slate-900 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400 dark:bg-slate-950"></span>
            </span>
          </button>
        </div>
      )}

      {/* Active Chat Window */}
      {chatOpen && (
        <div className="w-96 h-[500px] bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1E293B] to-[#0F1720] px-5 py-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-400/10 rounded-full border border-amber-400/30 flex items-center justify-center relative">
                <Sparkles className="w-4 h-4 text-[#F4B400]" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#1E293B]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold tracking-wider text-white uppercase">Lumen Concierge</span>
                <span className="text-[9px] text-[#F4B400] font-mono tracking-wider font-semibold">Luxury Designer Support</span>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-slate-400 hover:text-white p-1.5 hover:bg-slate-800/50 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Informational Notice */}
          <div className="bg-slate-100 dark:bg-slate-800/50 px-4 py-2 flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
            <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Simulated active lighting designer available. Ask about crystal, smart integrations, or discounts.</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4 bg-slate-50/50 dark:bg-slate-950/20">
            {chatMessages.map((m, index) => (
              <div
                key={index}
                className={`flex flex-col gap-1 max-w-[80%] ${
                  m.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                }`}
              >
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#1E293B] text-white rounded-br-none dark:bg-amber-500 dark:text-slate-950'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-gray-100 dark:border-slate-700/50 rounded-bl-none shadow-sm'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] text-slate-400 font-mono px-1">{m.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Prompts suggestions */}
          <div className="px-5 py-2.5 bg-slate-50/70 dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            {[
              { label: '💎 Chandelier', prompt: 'Tell me about Aurelia Chandelier specifications.' },
              { label: '📱 Smart Control', prompt: 'Do your smart lights support Apple HomeKit?' },
              { label: '📦 Shipping', prompt: 'What is your white-glove shipping policy?' },
              { label: '🎟️ Coupons', prompt: 'Do you have any discount codes available?' }
            ].map((p, i) => (
              <button
                key={i}
                onClick={() => handlePresetClick(p.prompt)}
                className="bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700 text-[10px] text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSend} className="p-4 border-t border-gray-100 dark:border-slate-800 flex gap-2 items-center bg-white dark:bg-slate-900">
            <input
              type="text"
              placeholder="Ask for custom recommendations..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-xs px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-[#F4B400] focus:bg-white dark:focus:bg-slate-800 transition-all"
            />
            <button
              type="submit"
              className="bg-[#1E293B] hover:bg-slate-800 dark:bg-[#F4B400] dark:hover:bg-amber-500 text-amber-400 dark:text-slate-950 p-3 rounded-xl transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
