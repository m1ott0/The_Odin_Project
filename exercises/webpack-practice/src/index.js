import "./style.css"
import animalImage from "./animal.jpg"
import { greeting } from "./greeting.js";

console.log(greeting);

const image = document.createElement("img")
image.setAttribute("src", animalImage)

document.body.appendChild(image)