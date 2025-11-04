'use client';

import { useState } from 'react';
import ChatInterface from '@/components/chat-interface';
import RuleManager from '@/components/rule-manager';
import { type Rule, getChatbotResponse } from '@/app/actions';
import { useToast } from "@/hooks/use-toast";
import { Icons } from '@/components/icons';

export type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
};

const initialRules: Rule[] = [
  { keywords: ["hello", "hi", "hey"], response: "Hello! How can I help you today?" },
  { keywords: ["how are you", "how is it going"], response: "I'm just a bot, but I'm doing great! Thanks for asking." },
  { keywords: ["weather", "forecast"], response: "I can't check the weather, but I hope it's nice where you are!" },
  { keywords: ["bye", "goodbye"], response: "Goodbye! Have a great day." },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Welcome to ChattyPal! Ask me something, or add your own rules on the left.", sender: 'bot' }
  ]);
  const [rules, setRules] = useState<Rule[]>(initialRules);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(),
      text: userInput,
      sender: 'user',
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const botResponseText = await getChatbotResponse(userInput, rules);
      const newBotMessage: Message = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, newBotMessage]);
    } catch (error) {
       toast({
        title: "Error",
        description: "Failed to get a response from the chatbot.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddRule = (newRule: Rule) => {
    if (rules.some(rule => JSON.stringify(rule.keywords.sort()) === JSON.stringify(newRule.keywords.sort()))) {
      toast({
        title: "Duplicate Rule",
        description: "A rule with these keywords already exists.",
        variant: "destructive"
      });
      return;
    }
    setRules((prev) => [newRule, ...prev]);
    toast({
      title: "Rule Added",
      description: "The new Q&A pair has been added successfully."
    });
  };

  const handleDeleteRule = (ruleToDelete: Rule) => {
    setRules((prev) => prev.filter((rule) => rule !== ruleToDelete));
    toast({
      title: "Rule Deleted",
      description: "The Q&A pair has been removed.",
      variant: 'destructive'
    });
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <header className="flex items-center justify-center p-4 border-b shrink-0 bg-card">
        <Icons.logo className="h-8 w-8 mr-3 text-secondary" />
        <h1 className="text-3xl font-bold font-headline text-center">
          ChattyPal
        </h1>
      </header>
      <main className="flex-1 grid grid-cols-1 md:grid-cols-[minmax(350px,400px),1fr] gap-4 lg:gap-6 p-4 lg:p-6 overflow-hidden">
        <div className="h-full min-h-0">
          <RuleManager 
            rules={rules} 
            onAddRule={handleAddRule} 
            onDeleteRule={handleDeleteRule}
          />
        </div>
        <div className="h-full min-h-0">
          <ChatInterface
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
          />
        </div>
      </main>
    </div>
  );
}
