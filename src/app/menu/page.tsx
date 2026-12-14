import { pageMeta } from "@/lib/seo";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { CtaBand, PageHead } from "@/components/ui";
import "@/components/menu/menu.css";

export const metadata = pageMeta({
  title: "Меню",
  description: "Меню VELMORA: закуски, салати, домашня паста, різото, основні страви, морепродукти, десерти й напої. Склад, вага та алергени кожної страви.",
  path: "/menu/",
});

export default function Page() {
  return (
    <>
      <PageHead
        num="I"
        label="Меню"
        lines={["Меню", <em key="e">сезону</em>]}
        lead="Вісім розділів — від закусок до кави. Натисніть на страву, щоб побачити склад, вагу та алергени. Ціни демонстраційні."
      />
      <MenuBrowser />
      <CtaBand photo="a-glasses" title={["Смак, який варто", <em key="e">розділити</em>]} text="Забронюйте столик — і ми притримаємо для вас фірмові страви вечора." />
    </>
  );
}
