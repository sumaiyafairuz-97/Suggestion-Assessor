import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Loader2, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { useQuestions, useCreateAssessment } from "@/hooks/use-assessments";
import { QuizCard } from "@/components/QuizCard";

export default function Quiz() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const title = decodeURIComponent(searchParams.get("title") || "");
  const description = decodeURIComponent(searchParams.get("desc") || "");

  useEffect(() => {
    if (!title) setLocation("/");
  }, [title, setLocation]);

  const { data: questions, isLoading: isLoadingQuestions } = useQuestions();
  const { mutate: createAssessment, isPending: isSubmitting } = useCreateAssessment();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});

  const totalSteps = questions?.length || 0;
  const currentQuestion = questions?.[currentStep];
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;
  const isMultiSelect = currentQuestion?.type === "multi_select";

  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion) return;

    if (isMultiSelect) {
      setAnswers(prev => {
        const current = (prev[currentQuestion.id] as string[]) || [];
        const updated = current.includes(optionId)
          ? current.filter(id => id !== optionId)
          : [...current, optionId];
        return { ...prev, [currentQuestion.id]: updated };
      });
    } else {
      setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }));
      setTimeout(() => {
        if (currentStep < totalSteps - 1) {
          setCurrentStep(prev => prev + 1);
        }
      }, 250);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    createAssessment({
      title,
      description,
      responses: answers,
    }, {
      onSuccess: (data) => {
        setLocation(`/result/${data.id}`);
      }
    });
  };

  const isLastStep = currentStep === totalSteps - 1;
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const canProceed = currentAnswer
    ? Array.isArray(currentAnswer) ? currentAnswer.length > 0 : true
    : false;

  const selectedOptionIds = currentQuestion
    ? Array.isArray(answers[currentQuestion.id])
      ? (answers[currentQuestion.id] as string[])
      : answers[currentQuestion.id]
        ? [answers[currentQuestion.id] as string]
        : []
    : [];

  if (isLoadingQuestions) {
    return (
      <Layout>
        <div className="flex h-[60vh] items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto flex flex-col min-h-[70vh]">
        <div className="mb-12 space-y-4">
          <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
            <span>Question {currentStep + 1} of {totalSteps}</span>
            <span className="text-primary">{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
            <motion.div 
              className="h-full shimmer-bar rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
          <div className="flex gap-1">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= currentStep ? "bg-primary/60" : "bg-border/30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
                {currentQuestion && (
                <QuizCard 
                    key={currentQuestion.id}
                    question={currentQuestion}
                    selectedOptionIds={selectedOptionIds}
                    onSelect={handleSelectOption}
                />
                )}
            </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between pt-8 border-t border-border/30">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            data-testid="button-back"
            className="flex items-center px-6 py-3 rounded-xl font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back
          </button>

          {isLastStep ? (
            <button
              onClick={handleSubmit}
              disabled={!canProceed || isSubmitting}
              data-testid="button-submit"
              className="flex items-center px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-primary to-cyan-500 text-primary-foreground hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20 transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  View Results
                  <CheckCircle2 className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!canProceed}
              data-testid="button-next"
              className="flex items-center px-6 py-3 rounded-xl font-medium text-foreground bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}
