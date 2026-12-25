import f1 from "../images/loffy.jpg";
import f11 from "../images/loffy_2.png";
import f2 from "../images/joy_boy.jpg";
import f22 from "../images/joy_boy_2.png";
import f3 from "../images/Kilwa.png";
import f33 from "../images/kilwa_2.png";
import f4 from "../images/naruto f.jpg";
import f44 from "../images/naruto f2.jpg";
import b1 from "../images/BTS.jpg";
import b2 from "../images/egy.jpg";
import b3 from "../images/attack.jpg";
import b33 from "../images/attack2.jpg";
import b4 from "../images/naroto.jpg";
import b5 from "../images/one_piece_bag.jpg";
import b55 from "../images/one_piece_bag2.jpg";
import b6 from "../images/tokyo_bag.jpg";
import t1 from "../images/naro_t.jpg";
import t11 from "../images/naro_t2.jpg";
import t2 from "../images/demon_t.jpg";
import t22 from "../images/demon_t2.jpg";
import st1 from "../images/att_st.jpg";
import st11 from "../images/attack_st2.jpg";
import st2 from "../images/spy x family_st.jpg";
import st22 from "../images/spy x family_st2.jpg";
import one_box from "../images/one piece box set.jpg";
import hun_box from "../images/hunter box set.jpg";
import att_box from "../images/att box set.jpg";
import mystery_bronze from "../images/mystery-box-bronze-771.webp";
import mystery_silver from "../images/mystery-box-silver-570.webp";
import mystery_gold from "../images/mystery-box-gold-185.webp";
import mystery_platinum from "../images/mystery-box-platinum-670.webp";
import DBZ from "../images/original-DB-091211.webp";
import attack_on_titans from "../images/original-attack_on_titans-091308.webp";
import avatar from "../images/original-avatar-092709.webp";
import demonslayer from "../images/original-demonslayer-091843.webp";
import evan from "../images/original-evan-093828.webp";
import fullmetal from "../images/original-fullmetal-091505.webp";
import my_hero_acedm from "../images/original-my_hero_acedm-092946.webp";
import naruto from "../images/original-naruto-091603.webp";
import pokemon from "../images/original-pokemon-091739.webp";
import sailormoon from "../images/original-sailormoon-092804.webp";
import yugioh from "../images/original-yugioh-092427.webp";
import shopall from "../images/original-shopall-094210.webp";

export const ANIME_TYPES = [
  { id: "dragon-ball", name: "Dragon Ball", src: DBZ },
  { id: "attack-on-titan", name: "Attack on Titan", src: attack_on_titans },
  { id: "demon-slayer", name: "Demon Slayer", src: demonslayer },
  { id: "avatar", name: "Avatar", src: avatar },
  { id: "evangelion", name: "Evangelion", src: evan },
  { id: "fullmetal", name: "Fullmetal Alchemist", src: fullmetal },
  { id: "my-hero", name: "My Hero Academia", src: my_hero_acedm },
  { id: "naruto", name: "Naruto", src: naruto },
  { id: "sailor-moon", name: "Sailor Moon", src: sailormoon },
  { id: "pokemon", name: "Pokemon", src: pokemon },
  { id: "yu-gi-oh", name: "Yu-Gi-Oh", src: yugioh },
  { id: "all", name: "Shop All", src: shopall },
];

export const PRODUCT_CATEGORIES = [
  { id: "figures", name: "Figures", icon: "fa-solid fa-child-reaching" },
  { id: "bags", name: "Bags", icon: "fa-solid fa-bag-shopping" },
  { id: "tshirts", name: "T-Shirts", icon: "fa-solid fa-shirt" },
  { id: "stickers", name: "Stickers", icon: "fa-solid fa-note-sticky" },
  { id: "boxsets", name: "Box Sets", icon: "fa-solid fa-box-open" },
  { id: "mystery", name: "Mystery Boxes", icon: "fa-solid fa-gift" },
];

export const DUMMY_PRODUCTS = [
  {
    id: "f1",
    name: "Joy Boy",
    price: 20,
    src_one: f1,
    src_two: f11,
    new: true,
    category: "figures",
    anime: "one-piece",
    description:
      "A detailed Joy Boy figure inspired by the legendary warrior of One Piece. Painted with vivid colors and a dynamic pose, it is made for display shelves and collector desks.",
  },
  {
    id: "f2",
    name: "Luffy Joy Boy",
    price: 35,
    src_one: f2,
    src_two: f22,
    new: false,
    category: "figures",
    anime: "one-piece",
    description:
      "Gear-inspired Luffy collectible with a second display angle. A standout piece for One Piece fans who want a bold centerpiece figure.",
  },
  {
    id: "f3",
    name: "Killua Figure",
    price: 24,
    src_one: f3,
    src_two: f33,
    new: false,
    category: "figures",
    anime: "hunter",
    description:
      "Killua Zoldyck figure with electric aura details. Compact, sharp, and ready to sit beside the rest of your Hunter x Hunter collection.",
  },
  {
    id: "f4",
    name: "Death Note",
    price: 16,
    src_one: f44,
    src_two: f4,
    new: false,
    category: "figures",
    anime: "naruto",
    description:
      "A compact anime figure with a second viewing angle. Easy to display, easy to gift, and finished with clean paint work.",
  },
  {
    id: "b1",
    name: "BTS Bag",
    price: 15,
    src_one: b1,
    src_two: "",
    new: false,
    category: "bags",
    anime: "all",
    description:
      "A galaxy-print BTS backpack with a roomy main pocket. Light enough for daily use and bold enough to stand out on campus or the street.",
  },
  {
    id: "b2",
    name: "Yogi Bag",
    price: 15,
    src_one: b2,
    src_two: "",
    new: true,
    category: "bags",
    anime: "yu-gi-oh",
    description:
      "Yu-Gi-Oh inspired backpack for cards, books, and everyday carry. Durable fabric with a print that fans will recognize instantly.",
  },
  {
    id: "b4",
    name: "Naruto Bag",
    price: 10,
    src_one: b4,
    src_two: "",
    new: false,
    category: "bags",
    anime: "naruto",
    description:
      "Naruto backpack with a clean anime print. A simple daily bag for school, travel, and convention weekends.",
  },
  {
    id: "b5",
    name: "One Piece Bag",
    price: 22,
    src_one: b5,
    src_two: b55,
    new: true,
    category: "bags",
    anime: "one-piece",
    description:
      "One Piece backpack shown from two angles. Spacious, sturdy, and printed for fans of the Straw Hat crew.",
  },
  {
    id: "b6",
    name: "Tokyo Bag",
    price: 19,
    src_one: b6,
    src_two: "",
    new: true,
    category: "bags",
    anime: "tokyo-ghoul",
    description:
      "Tokyo Ghoul backpack with a full Kaneki print. A statement bag with a front zip pocket and adjustable straps.",
  },
  {
    id: "t1",
    name: "Naruto T-Shirt",
    price: 39,
    src_one: t1,
    src_two: t11,
    new: false,
    category: "tshirts",
    anime: "naruto",
    description:
      "Naruto graphic tee with front and back artwork. Soft cotton feel and a print made for everyday anime style.",
  },
  {
    id: "t2",
    name: "Demon Slayer T-Shirt",
    price: 40,
    src_one: t2,
    src_two: t22,
    new: true,
    category: "tshirts",
    anime: "demon-slayer",
    description:
      "Demon Slayer tee featuring Tanjiro artwork. Available in classic sizes with a second look at the back print.",
  },
  {
    id: "st1",
    name: "Attack On Titan Stickers",
    price: 30,
    src_one: st1,
    src_two: st11,
    new: true,
    category: "stickers",
    anime: "attack-on-titan",
    description:
      "Attack on Titan sticker pack for laptops, bottles, and notebooks. Includes a second sheet preview so you can see the full set.",
  },
  {
    id: "st2",
    name: "Spy X Family Stickers",
    price: 35,
    src_one: st2,
    src_two: st22,
    new: true,
    category: "stickers",
    anime: "spy-family",
    description:
      "Spy x Family sticker set with the Forger family. Bright, durable vinyl made for decorating everyday gear.",
  },
  {
    id: "b3",
    name: "Attack on Titan Bag",
    price: 20,
    src_one: b3,
    src_two: b33,
    new: true,
    category: "bags",
    anime: "attack-on-titan",
    description:
      "Attack on Titan merch piece with a second product view. A strong pick for fans of the Survey Corps.",
  },
  {
    id: "o1",
    name: "One Piece Box Set",
    price: 100,
    src_one: one_box,
    src_two: "",
    new: true,
    category: "boxsets",
    anime: "one-piece",
    description:
      "One Piece collector box set packed with fan favorites. A gift-ready bundle for readers and merch collectors.",
  },
  {
    id: "o2",
    name: "Attack on Titan Box Set",
    price: 120,
    src_one: att_box,
    src_two: "",
    new: true,
    category: "boxsets",
    anime: "attack-on-titan",
    description:
      "Attack on Titan box set for fans who want a complete shelf piece. Packed as a premium collector bundle.",
  },
  {
    id: "o3",
    name: "Hunter x Hunter Box Set",
    price: 100,
    src_one: hun_box,
    src_two: "",
    new: false,
    category: "boxsets",
    anime: "hunter",
    description:
      "Hunter x Hunter box set with a clean collector presentation. Ideal for gifting or completing a HxH shelf.",
  },
  {
    id: "m1",
    name: "Bronze Mystery Box",
    price: 50,
    src_one: mystery_bronze,
    src_two: "",
    new: true,
    category: "mystery",
    anime: "all",
    description:
      "Bronze mystery box worth over $50 in anime merch. Every box is packed with surprise figures, apparel, and collectibles.",
  },
  {
    id: "m2",
    name: "Silver Mystery Box",
    price: 100,
    src_one: mystery_silver,
    src_two: "",
    new: true,
    category: "mystery",
    anime: "all",
    description:
      "Silver mystery box with a stronger mix of figures and apparel. A bigger surprise haul for serious collectors.",
  },
  {
    id: "m3",
    name: "Gold Mystery Box",
    price: 200,
    src_one: mystery_gold,
    src_two: "",
    new: true,
    category: "mystery",
    anime: "all",
    description:
      "Gold mystery box worth over $200. Expect premium anime goods chosen for fans who want a high-value unboxing.",
  },
  {
    id: "m4",
    name: "Platinum Mystery Box",
    price: 500,
    src_one: mystery_platinum,
    src_two: "",
    new: true,
    category: "mystery",
    anime: "all",
    description:
      "Platinum mystery box worth over $500. The top-tier surprise pack with the richest mix of merch in the store.",
  },
];

export const MYSTERY_BOXES = DUMMY_PRODUCTS.filter(
  (product) => product.category === "mystery"
);

export const getProductById = (id) =>
  DUMMY_PRODUCTS.find((product) => product.id === id);

export const getRelatedProducts = (product, limit = 3) =>
  DUMMY_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).slice(0, limit);

export const getNewProducts = () =>
  DUMMY_PRODUCTS.filter((product) => product.new && product.category !== "mystery");

export const CATEGORY_LABELS = {
  figures: "Figures",
  bags: "Bags",
  tshirts: "T-Shirts",
  stickers: "Stickers",
  boxsets: "Box Sets",
  mystery: "Mystery Boxes",
};

export const ANIME_LABELS = {
  "dragon-ball": "Dragon Ball",
  "attack-on-titan": "Attack on Titan",
  "demon-slayer": "Demon Slayer",
  avatar: "Avatar",
  evangelion: "Evangelion",
  fullmetal: "Fullmetal Alchemist",
  "my-hero": "My Hero Academia",
  naruto: "Naruto",
  "sailor-moon": "Sailor Moon",
  pokemon: "Pokemon",
  "yu-gi-oh": "Yu-Gi-Oh",
  "one-piece": "One Piece",
  hunter: "Hunter x Hunter",
  "tokyo-ghoul": "Tokyo Ghoul",
  "spy-family": "Spy x Family",
  all: "All anime",
};

export const getCategoryLabel = (id) => CATEGORY_LABELS[id] || id;
export const getAnimeLabel = (id) => ANIME_LABELS[id] || id;
export const formatPrice = (price) => `$${Number(price).toFixed(0)}`;
