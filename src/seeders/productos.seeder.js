import db from "../config/firebase.js";

import { collection, addDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

const productsSeeders = [
  {
    name: "Alfajor Chocolate Milka",
    price: 1300,
    stock: 15,
  },

  {
    name: "Alfajor Guaymallén Chocolate",
    price: 900,
    stock: 40,
  },
  {
    name: "Alfajor Jorgito Blanco",
    price: 850,
    stock: 32,
  },
  {
    name: "Alfajor Havanna Mixto",
    price: 1800,
    stock: 20,
  },
  {
    name: "Alfajor Terrabusi Triple",
    price: 1100,
    stock: 25,
  },
];

const createProducts = () => {
  productsSeeders.forEach(async (product) => {
    await addDoc(productsCollection, product);
  });
};

createProducts();
