import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";
import fs from "node:fs";

const db = sql("meals.db");

async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  // throw new Error("hello");
  return db.prepare("SELECT * FROM meals").all();
}

export default getMeals;

export function getMeal(slug) {
  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}
export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);

  const extension = meal.image.name.split(".").pop();
  const fileName = `${meal.slug}.${extension}`;

  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferdImage = await meal.image.arrayBuffer(); //convert it intro bufferd image or in binary shape but it become promise
  stream.write(Buffer.from(bufferdImage), (error) => {
    if (error) {
      throw new Error(`faild to covnert image to binary ${error}`);
    }
  });
  meal.image = `/images/${fileName}`; //to save it in db..it must be path only .. database is not made for storing image itself
  db.prepare(
    `
    INSERT INTO meals (title,summary,instructions,creator,creator_email,image,slug)
    VALUES (@title,@summary,@instructions,@creator,@creator_email,@image,@slug)
    `
  ).run(meal);
}
