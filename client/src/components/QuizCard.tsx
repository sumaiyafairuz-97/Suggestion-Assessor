import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Question } from "@shared/schema";

interface QuizCardProps {
  question: Question;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
}

export function QuizCard({ question, selectedOptionId, onSelect }: QuizCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3 leading-tight">
          {question.text}
        </h2>
        
        {question.subtext && (
          <p className="text-lg text-muted-foreground mb-8">
            {question.subtext}
          </p>
        )}

        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            
            return (
              <button
                key={option.id}
                onClick={() => onSelect(option.id)}
                className={cn(
                  "w-full text-left p-5 rounded-xl border-2 transition-all duration-200 group relative overflow-hidden",
                  isSelected 
                    ? "border-primary bg-primary/5 shadow-md shadow-primary/10" 
                    : "border-border bg-card hover:border-primary/50 hover:bg-secondary/50"
                )}
              >
                <div className="flex items-center justify-between relative z-10">
                  <span className={cn(
                    "text-lg font-medium transition-colors",
                    isSelected ? "text-primary" : "text-foreground"
                  )}>
                    {option.label}
                  </span>
                  
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                    isSelected ? "border-primary bg-primary" : "border-muted-foreground/30"
                  )}>
                    {isSelected && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2.5 h-2.5 rounded-full bg-white"
                      />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
