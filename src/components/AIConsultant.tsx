/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FinancialOutputs, PitchElement } from '../types';
import { Send, Bot, MessageSquare, Sparkles, User, ShieldAlert, Loader2 } from 'lucide-react';

interface AIConsultantProps {
  financialOutputs: FinancialOutputs;
  activeElements: PitchElement[];
}

export default function AIConsultant({ financialOutputs, activeElements }: AIConsultantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `أهلاً بك يا أستاذ أحمد النقيب! أنا مستشارك الرياضي الذكي لمشروع ملاعبك بمساحة 2000 متر مربع في محرم بك. 

لقد قمت بتحليل مخططك الرياضي الحالي وتكلفته الاستثمارية البالغة (${financialOutputs.totalInvestment.toLocaleString()} ج.م) مع عائد سنوي متوقع (${financialOutputs.roiPercentage}%). 

هل تود الاستفسار عن تفاصيل تجهيز التربة، أو شروط ترخيص وزارة الشباب والرياضة، أو ترغب في نصائح تسويقية لملء جدول الحجوزات؟ أنا هنا لمساعدتك!`,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      // Create summaries of current project state to pass to Gemini context
      const financialSummary = {
        totalInvestmentEGP: financialOutputs.totalInvestment,
        monthlyOperatingCostEGP: financialOutputs.monthlyOperatingCost,
        monthlyRevenueEGP: financialOutputs.monthlyRevenue,
        monthlyNetProfitEGP: financialOutputs.monthlyNetProfit,
        annualNetProfitEGP: financialOutputs.annualNetProfit,
        roiPercentage: financialOutputs.roiPercentage,
        paybackPeriodYears: financialOutputs.paybackPeriodYears,
        breakEvenHoursPerMonth: financialOutputs.breakEvenHoursPerMonth
      };

      const elementsSummary = activeElements
        .filter(e => e.active)
        .map(e => `${e.nameAr} (${e.width}م × ${e.length}م)`);

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          financialSummary,
          elementsSummary
        }),
      });

      if (!response.ok) {
        throw new Error('حدث خطأ أثناء التواصل مع الخادم.');
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: data.text || 'عذراً يا أستاذ أحمد، واجهت مشكلة في التفكير الآن. هل يمكنك المحاولة مرة أخرى؟',
        timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);

    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: 'عذراً يا أستاذ أحمد، تعذر الاتصال بالمستشار الذكي الآن بسبب مشكلة شبكية. الرجاء التأكد من إعداد مفتاح API في Secrets والمحاولة مرة أخرى.',
        timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestionText: string) => {
    handleSendMessage(suggestionText);
  };

  const suggestions = [
    'كيف يمكنني ترخيص المشروع في الإسكندرية؟',
    'ما هي مواصفات نجيل الفيفا وكيف أختار الأفضل لبلدية محرم بك؟',
    'اقترح أفكار لتسويق الملاعب وجذب الأكاديميات الكبرى',
    'كيف نحمي كابلات الإضاءة والكشافات من رطوبة هواء البحر الشتوية؟'
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl h-[600px] flex flex-col overflow-hidden text-right">
      {/* Chat Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between flex-row-reverse">
        <div className="flex items-center gap-2.5 flex-row-reverse">
          <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center">
            <Bot className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-right">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5 flex-row-reverse">
              المستشار الهندسي والمالي الذكي
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            </h4>
            <p className="text-[11px] text-slate-400">يجيبك فوراً بناءً على الحسابات الحالية لملعبك</p>
          </div>
        </div>
        <div className="text-xs bg-slate-900 text-slate-400 px-3 py-1 rounded-lg border border-slate-800 font-mono">
          أحمد النقيب | 01010781451
        </div>
      </div>

      {/* Messages timeline */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-950/20">
        {messages.map((msg) => {
          const isAssistant = msg.sender === 'assistant';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${
                isAssistant ? 'mr-0 ml-auto flex-row-reverse' : 'ml-0 mr-auto flex-row'
              }`}
            >
              {/* Icon */}
              <div
                className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border ${
                  isAssistant
                    ? 'bg-emerald-950 border-emerald-900 text-emerald-400'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Bubble */}
              <div className="flex flex-col gap-1">
                <div
                  className={`rounded-2xl px-4 py-3 text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                    isAssistant
                      ? 'bg-slate-900 text-slate-200 rounded-tr-none border border-slate-800/80'
                      : 'bg-emerald-700 text-white rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-slate-500 font-mono px-1">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex gap-3 max-w-[80%] mr-0 ml-auto flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-900 text-emerald-400 flex items-center justify-center animate-spin">
              <Loader2 className="w-4 h-4" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="bg-slate-900 text-slate-400 rounded-2xl rounded-tr-none px-4 py-3 text-xs border border-slate-800 flex items-center gap-2">
                <span>المستشار الذكي يحلل مخطط الـ 2000م² ويصيغ الرد الفني المالي...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      {messages.length === 1 && !isLoading && (
        <div className="bg-slate-950/40 p-4 border-t border-slate-800/60 flex flex-wrap gap-2 justify-end">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(s)}
              className="text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 text-emerald-400 hover:text-emerald-300 py-1.5 px-3 rounded-full transition-all text-right"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="bg-slate-950 p-4 border-t border-slate-800 flex items-center gap-2 flex-row-reverse"
      >
        <div className="flex-1 relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            placeholder="اسأل المستشار عن التراخيص، المواد، الصيانة أو كيفية تنظيم الأكاديمية..."
            className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl py-3 px-4 pl-12 text-xs md:text-sm text-white focus:outline-none placeholder-slate-500 disabled:opacity-50 text-right"
          />
        </div>
        <button
          type="submit"
          disabled={!inputText.trim() || isLoading}
          className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white disabled:text-slate-600 p-3 rounded-xl transition-all flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4 transform rotate-180" />
        </button>
      </form>
    </div>
  );
}
