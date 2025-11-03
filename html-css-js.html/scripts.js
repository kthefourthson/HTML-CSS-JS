
console.log("JS connected");


// select element by id
const title = document.getElementById("main-title");
console.log(title);
title.textContent = "DOM Manipulation is Awesome!!!"
// adding a css attribute/class to a html element
title.setAttribute('class', 'highlight')


// select element using querySelector
const firstParagraph = document.querySelector("p");
console.log(firstParagraph);
firstParagraph.innerHTML = "This is an <strong>important</strong> update..."
// writing css directly into the js file
firstParagraph.style.backgroundColor = "lightblue"
firstParagraph.style.fontSize = "10px"



function handleClick() {
  alert("Title was clicked...");
  console.log("it was clicked...")
}

title.addEventListener("click", handleClick);
title.style.cursor = "pointer";
title.style.transition = "all 0.3s ease"; 

firstParagraph.addEventListener("mouseover", function() {
  title.style.color = "blue";
  title.style.transform = "scale(1.05)";
  console.log("went over the first paragraph");
}); 
firstParagraph.addEventListener("mouseout", function() { 
  title.style.color = "";
  title.style.tranform = "scale(1)";
});