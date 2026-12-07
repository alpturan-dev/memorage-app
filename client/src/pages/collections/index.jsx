import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { BookOpen } from "lucide-react";
import { apiRequest } from "@/api/config";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddCollectionDialog } from "./components/add-collection-dialog";
import PresetCollections from "./components/preset-collections";
import CollectionCard from "./components/collection-card";

const Collections = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [wordCollections, setWordCollections] = useState([]);
  const [collectionMenu, setCollectionMenu] = useState(
    () => localStorage.getItem("collectionMenu") ?? "preset",
  );

  const getAllWordCollections = async () => {
    try {
      setLoading(true);
      const response = await apiRequest.get("/api/wordCollections");
      if (response.status === 200) {
        setWordCollections(response.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteWordCollection = async (id) => {
    try {
      setLoading(true);
      const response = await apiRequest.delete(`/api/wordCollections/${id}`);
      if (response.status === 200) {
        setWordCollections((prev) => prev.filter((item) => item._id !== id));
        toast.success(t("collectionsPage.deleted"));
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllWordCollections();
  }, []);

  const yourCollections = (
    <section>
      <div className="pb-4 pt-3 lg:pt-6">
        <h2 className="text-xl font-semibold text-foreground">
          {t("collectionsPage.yourCollectionsTitle")}
        </h2>
        <p className="pt-1.5 text-xs text-muted-foreground">
          {t("collectionsPage.yourCollectionsDescription")}
        </p>
      </div>
      <div className="grid gap-4">
        <AddCollectionDialog getAllWordCollections={getAllWordCollections} />
        <div className="grid gap-3 lg:max-h-[640px] lg:overflow-y-auto lg:pr-1">
          {loading ? (
            Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-[180px] w-full rounded-2xl" />
            ))
          ) : wordCollections.length > 0 ? (
            wordCollections.map((item) => (
              <CollectionCard
                key={item._id}
                collection={item}
                onDelete={handleDeleteWordCollection}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">
                {t("collectionsPage.noCollectionTitle")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t("collectionsPage.noCollectionDescription")}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );

  return (
    <div className="flex flex-col pb-8">
      {/* Mobile view */}
      <div className="block lg:hidden">
        <Tabs
          value={collectionMenu}
          className="pt-3"
          onValueChange={(value) => {
            setCollectionMenu(value);
            localStorage.setItem("collectionMenu", value);
          }}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="preset" className="text-xs">
              {t("collectionsPage.preset")}
            </TabsTrigger>
            <TabsTrigger value="your" className="text-xs">
              {t("collectionsPage.your")}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="preset">
            <PresetCollections view="mobile" />
          </TabsContent>
          <TabsContent value="your">{yourCollections}</TabsContent>
        </Tabs>
      </div>

      {/* Desktop view */}
      <div className="hidden lg:grid lg:grid-cols-7 lg:gap-8 py-2">
        <div className="lg:col-span-5 lg:border-r lg:border-border lg:pr-8">
          <PresetCollections />
        </div>
        <div className="lg:col-span-2">{yourCollections}</div>
      </div>
    </div>
  );
};

export default Collections;
