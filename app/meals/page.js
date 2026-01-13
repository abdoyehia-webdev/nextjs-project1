import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import getMeals from "@/lib/meals";
import { Suspense } from "react";

export const metadata = {
  title: "eat your Fav meal",
  description: "Delicious meals, shared by a food-loving community.",
};

async function GetMealsCustom() {
  const meals = await getMeals();

  return <MealsGrid meals={meals} />;
}

async function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>delicious</h1>
        <span className={classes.highlight}> by you</span>
        <p className={classes.cta}>
          <Link href={"/meals/share"}>Share your favourite meal</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>fetching data</p>}>
          <GetMealsCustom />
        </Suspense>
      </main>
    </>
  );
}

export default MealsPage;
