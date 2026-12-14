import { pageMeta } from "@/lib/seo";
import { Booking } from "@/components/booking/Booking";
import { PageHead } from "@/components/ui";
import "@/components/booking/booking.css";

export const metadata = pageMeta({
  title: "Бронювання",
  description: "Забронюйте столик у VELMORA: дата, час, кількість гостей, зала й конкретний стіл на схемі. Демонстраційна форма.",
  path: "/booking/",
});

export default function Page() {
  return (
    <>
      <PageHead
        num="V"
        label="Бронювання"
        lines={["Столик", <em key="e">на ваш вечір</em>]}
        lead="Оберіть дату, час і кількість гостей, а потім — залу та стіл на схемі. Столи, які не підходять за кількістю місць, згасають."
      />
      <Booking />
    </>
  );
}
