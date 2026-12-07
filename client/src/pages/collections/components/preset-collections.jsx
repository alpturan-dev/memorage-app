import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Grip } from "lucide-react";
import { useTranslation } from "react-i18next";
import { twJoin } from "tailwind-merge";
import { languages as constLangs } from "@/constants/constants";
import { useNavigate } from "react-router-dom";
import ExerciseDialog from "@/pages/collection/components/exercise-dialog";
import { apiRequest } from "@/api/config";
import { scrollToTop } from "@/lib/utils";
import ComingSoonBadge from "@/components/coming-soon-badge";

const PresetCollections = ({ view }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const languages = constLangs.map((lang) => lang.name);
  const levels = [
    {
      level: "A1",
      label: t("collectionsPage.beginner"),
    },
    {
      level: "A2",
      label: t("collectionsPage.elementary"),
    },
    {
      level: "B1",
      label: t("collectionsPage.intermediate"),
    },
    {
      level: "B2",
      label: t("collectionsPage.upperIntermediate"),
    },
    {
      level: "C1",
      label: t("collectionsPage.advanced"),
    },
    {
      level: "C2",
      label: t("collectionsPage.proficiency"),
    },
  ];
  const [visibleLanguages, setVisibleLanguages] = useState(
    languages.slice(0, view === "mobile" ? 2 : 4),
  );
  const [startIndex, setStartIndex] = useState(0);
  const [presetCollections, setPresetCollections] = useState([]);

  const handleNext = () => {
    const tabCount = view === "mobile" ? 2 : 4;
    const newStartIndex = Math.min(startIndex + 1, languages.length - tabCount);
    setStartIndex(newStartIndex);
    setVisibleLanguages(
      languages.slice(newStartIndex, newStartIndex + tabCount),
    );
  };

  const handlePrev = () => {
    const tabCount = view === "mobile" ? 2 : 4;
    const newStartIndex = Math.max(startIndex - 1, 0);
    setStartIndex(newStartIndex);
    setVisibleLanguages(
      languages.slice(newStartIndex, newStartIndex + tabCount),
    );
  };

  const getAllPresetCollections = async () => {
    try {
      // setLoading(true);
      const response = await apiRequest.get("/api/preset-collections");
      if (response.status === 200) {
        setPresetCollections(response.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      // setLoading(false);
    }
  };

  useEffect(() => {
    getAllPresetCollections();
  }, []);

  return (
    <>
      <CardHeader className="px-0 pt-3 lg:pt-6">
        <CardTitle className="text-xl">
          {t("collectionsPage.presetTitle")}
        </CardTitle>
        <CardDescription className="text-xs">
          {t("collectionsPage.presetDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <Tabs defaultValue={visibleLanguages[0]} className="w-full">
          <div className="flex items-center">
            <Button
              variant="ghost"
              onClick={handlePrev}
              disabled={startIndex === 0}
              className="p-2"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <TabsList
              className={twJoin(
                "flex-grow grid",
                view === "mobile" ? "grid-cols-2" : "grid-cols-4",
              )}
            >
              {visibleLanguages.map((lang) => (
                <TabsTrigger
                  key={lang}
                  value={lang}
                  disabled={lang !== "English"}
                >
                  {lang}
                  {lang !== "English" && (
                    <ComingSoonBadge className="ml-1.5 hidden xl:inline-flex" />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
            <Button
              variant="ghost"
              onClick={handleNext}
              disabled={
                startIndex >= languages.length - (view === "mobile" ? 2 : 4)
              }
              className="p-2"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          {languages.map((lang) => (
            <TabsContent key={lang} value={lang}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                {levels.map((level, levelIndex) => {
                  const tempLang = constLangs.find((item) => item.name === lang);
                  const preset = presetCollections.find(
                    (col) =>
                      col.languageCode === tempLang?.code &&
                      col.level === level.level,
                  );
                  return (
                    <div
                      key={level.level}
                      className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-sm"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-lg font-bold text-primary">
                          {level.level}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-semibold text-foreground">
                            {level.label}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {level.level} {t("collectionsPage.level")} {lang}{" "}
                            {t("collectionsPage.vocabulary")}
                          </p>
                          <div
                            className="mt-2 flex gap-1"
                            aria-label={`${levelIndex + 1} / ${levels.length}`}
                          >
                            {levels.map((_, i) => (
                              <span
                                key={i}
                                className={twJoin(
                                  "h-1.5 flex-1 rounded-full",
                                  i <= levelIndex ? "bg-primary" : "bg-muted",
                                )}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-5 flex flex-col gap-2 xl:flex-row">
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-lg"
                          onClick={() => {
                            navigate(
                              `/preset-collection/${tempLang.code}/${level.level}`,
                            );
                            scrollToTop();
                          }}
                        >
                          <Grip className="h-4 w-4" />
                          <span className="text-xs">
                            {t("collectionsPage.viewCollection")}
                          </span>
                        </Button>
                        <ExerciseDialog
                          selectedCollectionId={preset?._id}
                          preset={true}
                          languageCode={preset?.languageCode}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </>
  );
};

export default PresetCollections;
