console.log("object")

let item={
    name:"phone",
    price:54200,
    brand:"apple"
}

console.log(item.name) //using dot notation

console.log(item["price"])  //using square brackets

//item creation and function

let  card={
    name:"watch",
    price:561,
    quality:"good",
    createCard(){
        console.log("item name is "+ this.name)
        console.log("item price is "+ this.price)
        console.log("item quality is "+ this.quality)  
    }
}

console.log(card.createCard()) //calling the function
