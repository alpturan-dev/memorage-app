import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
// import { exercises } from "@/constants/constants";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { twJoin } from "tailwind-merge";
import { useExercises } from "@/hooks/useExercises";
import { scrollToTop } from "@/lib/utils";
import { apiRequest } from "@/api/config";

const ExerciseDialog = ({
  selectedCollectionId,
  preset = false,
  languageCode = null,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const exercises = useExercises();
  const [open, setOpen] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const getCollectionById = async (id) => {
    try {
      const collectionRes = await apiRequest.get(`/api/wordCollections/${id}`);
      if (collectionRes.status === 200) {
        return collectionRes.data;
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleNavigate = async () => {
    if (!preset) {
      const col = await getCollectionById(selectedCollectionId);
      navigate(`/exercises/${selectedExercise.path}`, {
        state: {
          selectedCollectionId,
          preset,
          languageCode: col.targetLanguage.code,
        },
      });
    } else {
      navigate(`/exercises/${selectedExercise.path}`, {
        state: { selectedCollectionId, preset, languageCode },
      });
    }
    scrollToTop();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        setOpen(val);
        setSelectedExercise(null);
      }}
    >
      <DialogTrigger asChild>
        <Button size="sm" className="text-xs w-full xl:w-auto rounded-lg">
          {t("collectionPage.exerciseDialogButton")}
          <ArrowUpRight size="1rem" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{t("collectionPage.exerciseDialogTitle")}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {exercises.map((exercise) => {
            const Icon = exercise.icon;
            const selected = selectedExercise?.path === exercise.path;
            return (
              <button
                type="button"
                key={exercise.path}
                onClick={() => setSelectedExercise(exercise)}
                aria-pressed={selected}
                className={twJoin(
                  "flex items-start gap-3 rounded-xl border p-3 text-left transition-all",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "border-border bg-card hover:border-primary/30",
                )}
              >
                <span
                  className={twJoin(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10 text-primary",
                  )}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">
                    {exercise.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {exercise.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <DialogFooter>
          <Button
            disabled={selectedExercise === null}
            onClick={async () => {
              if (selectedCollectionId) {
                await handleNavigate();
              }
            }}
          >
            {t("exercisesPage.start")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExerciseDialog;
