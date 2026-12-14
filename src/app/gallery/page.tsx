import { pageMeta } from "@/lib/seo";
import { Gallery } from "@/components/gallery/Gallery";
import { CtaBand, PageHead } from "@/components/ui";
import "@/components/gallery/gallery.css";

export const metadata = pageMeta({
  title: "Галерея",
  description: "Фотографії VELMORA: страви, інтер'єр, атмосфера вечора та робота кухні.",
  path: "/gallery/",
});

export default function Page() {
  return (
    <>
      <PageHead
        num="IV"
        label="Галерея"
        lines={["Вечір", <em key="e">у кадрах</em>]}
        lead="Страви, зали, світло й кухня за роботою. Натисніть на фото, щоб відкрити його на весь екран, — гортайте стрілками або свайпом."
      />
      <Gallery />
      <CtaBand photo="i-lounge" />
    </>
  );
}
