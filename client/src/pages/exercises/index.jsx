import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, PenLine } from "lucide-react";
import { apiRequest } from "@/api/config";
import { useTranslation } from "react-i18next";
import { useExercises } from "@/hooks/useExercises";
import ComingSoonBadge from "@/components/coming-soon-badge";

function ExerciseTile({ icon: Icon, name, description, disabled, badge }) {
  return (
    <div
      className={
        "group flex h-full flex-col rounded-2xl border border-border bg-card p-5 text-left transition-all " +
        (disabled
          ? "cursor-not-allowed opacity-60"
          : "hover:border-primary/30 hover:shadow-sm")
      }
    >
      <div className="mb-6 flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          {Icon && <Icon className="h-5 w-5" />}
        </span>
        {badge}
      </div>
      <h2 className="text-lg font-semibold text-foreground">{name}</h2>
      <p className="mt-1 flex-1 text-sm text-muted-foreground">{description}</p>
      {!disabled && (
        <ArrowRight className="mt-4 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
      )}
    </div>
  );
}

const Exercises = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const exercises = useExercises();
  const [selectedCollectionId, setSelectedCollectionId] = useState(null);
  const [wordCollections, setWordCollections] = useState([]);

  useEffect(() => {
    const getAllWordCollections = async () => {
      try {
        const response = await apiRequest.get("/api/wordCollections");
        if (response.status === 200) {
          setWordCollections(response.data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getAllWordCollections();
  }, []);

  const startExercise = (exercise) => {
    const collection = wordCollections.find(
      (item) => item._id === selectedCollectionId,
    );
    if (!collection) return;
    navigate(`/exercises/${exercise.path}`, {
      state: {
        selectedCollectionId,
        languageCode: collection.targetLanguage.code,
        nativeLanguageCode: collection.nativeLanguage?.code,
      },
    });
  };

  return (
    <div className="flex flex-col pb-8">
      <h1 className="pb-6 pt-6 text-2xl font-semibold text-foreground">
        {t("exercisesPage.title")}
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {exercises.map((exercise) => (
          <Dialog key={exercise.path}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ExerciseTile
                  icon={exercise.icon}
                  name={exercise.name}
                  description={exercise.description}
                />
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{t("exercisesPage.dialogTitle")}</DialogTitle>
                <DialogDescription>
                  {t("exercisesPage.dialogSubtitle", {
                    exerciseName: exercise.name,
                  })}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-2 py-4">
                <Label htmlFor={`collection-${exercise.path}`}>
                  {t("exercisesPage.collection")}
                </Label>
                <Select
                  value={selectedCollectionId ?? undefined}
                  onValueChange={setSelectedCollectionId}
                >
                  <SelectTrigger
                    id={`collection-${exercise.path}`}
                    className="w-full"
                  >
                    <SelectValue
                      placeholder={t("exercisesPage.selectCollection")}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {wordCollections.map((item) => (
                      <SelectItem key={item._id} value={item._id}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button
                  disabled={!selectedCollectionId}
                  onClick={() => startExercise(exercise)}
                >
                  {t("exercisesPage.start")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ))}
        <ExerciseTile
          icon={PenLine}
          name={t("fillInTheBlanksExercise.name")}
          description={t("fillInTheBlanksExercise.description")}
          disabled
          badge={<ComingSoonBadge />}
        />
      </div>
    </div>
  );
};

export default Exercises;
