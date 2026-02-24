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

        <div className={cn("space-y-3", question.options.length > 6 && "space-y-2")}>
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isCompact = question.options.length > 6;
            
            return (
              <button
                key={option.id}
                onClick={() => onSelect(option.id)}
                data-testid={`option-${option.id}`}
                className={cn(
                  "w-full text-left rounded-xl border transition-all duration-200 group relative",
                  isCompact ? "p-3.5" : "p-5",
                  isSelected 
                    ? "border-primary/60 bg-primary/10 shadow-lg shadow-primary/10" 
                    : "border-border/50 bg-card/50 hover:border-primary/30 hover:bg-card/80"
                )}
              >
                <div className="flex items-center justify-between relative z-10">
                  <span className={cn(
                    "font-medium transition-colors",
                    isCompact ? "text-base" : "text-lg",
                    isSelected ? "text-primary" : "text-foreground"
                  )}>
                    {option.label}
                  </span>
                  
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                    isSelected ? "border-primary bg-primary shadow-md shadow-primary/30" : "border-muted-foreground/30"
                  )}>
                    {isSelected && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2.5 h-2.5 rounded-full bg-primary-foreground"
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
