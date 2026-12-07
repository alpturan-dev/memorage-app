import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Grip, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { scrollToTop } from "@/lib/utils";
import ExerciseDialog from "@/pages/collection/components/exercise-dialog";

function LanguageChip({ language }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2 py-1 text-xs font-medium text-foreground/80">
      <span className="font-semibold uppercase text-primary">
        {language?.code}
      </span>
      <span className="truncate max-w-[110px]">{language?.name}</span>
    </span>
  );
}

const CollectionCard = ({ collection, onDelete }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const openCollection = () => {
    navigate(`/collection/${collection._id}`);
    scrollToTop();
  };

  return (
    <div className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={openCollection}
          className="min-w-0 text-left rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h3 className="truncate text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {collection.name}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t("collectionsPage.cardSubtitle")}{" "}
            {collection.targetLanguage?.name}
          </p>
        </button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              aria-label={t("collectionsPage.alertDelete")}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t("collectionsPage.alertTitle")}</AlertDialogTitle>
              <AlertDialogDescription>
                {t("collectionsPage.alertDescription")}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t("collectionsPage.alertCancel")}</AlertDialogCancel>
              <AlertDialogAction asChild>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onDelete(collection._id)}
                >
                  {t("collectionsPage.alertDelete")}
                </Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <LanguageChip language={collection.nativeLanguage} />
        <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <LanguageChip language={collection.targetLanguage} />
      </div>

      <div className="mt-5 flex flex-col gap-2 xl:flex-row">
        <Button
          size="sm"
          variant="outline"
          className="w-full xl:w-auto rounded-lg"
          onClick={openCollection}
        >
          <Grip className="h-4 w-4" />
          <span className="text-xs">{t("collectionsPage.cardButton")}</span>
        </Button>
        <ExerciseDialog
          selectedCollectionId={collection._id}
          languageCode={collection?.targetLanguage?.code}
          preset={false}
        />
      </div>
    </div>
  );
};

export default CollectionCard;
