'use client';

import { useState } from 'react';
import { PlusCircle, Trash2, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { type Rule } from '@/app/actions';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from '@/hooks/use-toast';

interface RuleManagerProps {
  rules: Rule[];
  onAddRule: (rule: Rule) => void;
  onDeleteRule: (rule: Rule) => void;
}

export default function RuleManager({ rules, onAddRule, onDeleteRule }: RuleManagerProps) {
  const [newKeywords, setNewKeywords] = useState('');
  const [newResponse, setNewResponse] = useState('');
  const { toast } = useToast();

  const handleAddClick = () => {
    if (!newKeywords.trim() || !newResponse.trim()) {
      toast({
        title: "Missing fields",
        description: "Please provide both keywords and a response.",
        variant: "destructive",
      });
      return;
    }
    const keywordsArray = newKeywords.split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
    if (keywordsArray.length === 0) {
      toast({
        title: "Invalid Keywords",
        description: "Please provide at least one keyword.",
        variant: "destructive",
      });
      return;
    }

    onAddRule({ keywords: keywordsArray, response: newResponse });
    setNewKeywords('');
    setNewResponse('');
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center">
          Custom Responses
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="ml-2 h-6 w-6">
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Add Q&amp;A pairs to customize the chatbot's behavior.</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
        <CardDescription>Define how the chatbot should respond to certain keywords.</CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-2">
          <Input
            placeholder="Keywords (e.g., weather, forecast)"
            value={newKeywords}
            onChange={(e) => setNewKeywords(e.target.value)}
          />
          <Textarea
            placeholder="Bot's response"
            value={newResponse}
            onChange={(e) => setNewResponse(e.target.value)}
            className="min-h-[60px]"
          />
          <Button onClick={handleAddClick} className="w-full">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Rule
          </Button>
        </div>
      </CardContent>
      <Separator />
      <div className="flex-1 flex flex-col min-h-0">
        <p className="p-4 text-sm font-medium text-muted-foreground">Existing Rules</p>
        <ScrollArea className="flex-1 px-4 pb-4">
          <div className="space-y-2">
            {rules.length > 0 ? (
              rules.map((rule, index) => (
                <div key={index} className="flex items-start justify-between p-3 rounded-lg bg-muted/70">
                  <div className="flex-1 overflow-hidden mr-2">
                    <p className="text-sm font-medium" title={rule.keywords.join(', ')}>
                      <span className="font-semibold">If:</span> {rule.keywords.join(', ')}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1" title={rule.response}>
                      <span className="font-semibold text-foreground">Then:</span> {rule.response}
                    </p>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 h-8 w-8"
                          onClick={() => onDeleteRule(rule)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Delete Rule</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No custom rules added yet.</p>
            )}
          </div>
        </ScrollArea>
      </div>
    </Card>
  );
}
