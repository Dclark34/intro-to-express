//IMPORT EXPRESS
const express = require('express');

//create express app
const app = express();

//create listener:
app.listen(3000, () => {
    console.log("Listening on Port 3000")
});

//TEST route

app.get('/', (req, res) => {
    res.send('<h1>This is Working</h1>')
})

/*_____________________TASK 1___________________________*/

app.get('/greetings/:name', (req, res) => {
    console.log(req.params.name);
    res.send(`YOOOOO Whats good ${req.params.name}?!?`)
});



/*_____________________TASK 2___________________________*/


app.get('/roll/:numbers', (req, res) => {
    let diceSize = parseInt(req.params.numbers);
    console.log(diceSize);
    if (isNaN(diceSize)) { /// This is your validation line. to see if input is correct. 
        res.send("You Must Specify a Number Mr. PotatoHead")
    } else {
        let roll = Math.floor(Math.random() * diceSize);
        res.send(`You Rolled a ${roll}`);
    }
})
//had to use isNaN because type of would always return the input number as true. Needed to see if a string woudl
// be a valid number. 




/*_________________TASK 3__________________________*/
const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];




app.get('/collectibles/:item', (req, res) => {
    let itemNum = parseInt(req.params.item);
    if (itemNum > collectibles.length) {
        res.send('Sorry! We\'re our of stock on that one!');
    } else {
        res.send(`Ah! The ${collectibles[itemNum].name}! A rarity! It's yours for only ${collectibles[itemNum].price} dollars!`)
    }
})

//DC NOTE TO SELF. You correctly parsed itemNum as an integer. However, you tried to then REDECLARE the indexes
// of the collectibles object (like in a loop). You can just access the collectibles array with the itemNum
// you declared. No need to see if the itemNum is equal to the array index. 



/*_________________TASK 4________________________*/ // WILL NEED 3 INDEPENDANT FILTERS TO GET THIS RIGHT. use query parameters.

const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];


app.get('/shoes', (req, res) => {
    const minPrice = parseInt(req.query['min-price']);//Has to have squarebrackets because this is technically a string and a hyphen? Research more.
    const maxPrice = parseInt(req.query['max-price']);
    const type = req.query.type;
    let shoeSelection = shoes;
    if (minPrice) {
        shoeSelection = shoeSelection.filter((shoe) => {
            return shoe.price > minPrice;
        });
    }if (maxPrice) {
        shoeSelection = shoeSelection.filter((shoe) => {
            return shoe.price < maxPrice;
        });
    }if (type) {
        shoeSelection = shoeSelection.filter((shoe) => {
            return shoe.type === type;
        });
    }res.send(shoeSelection)
});

/*
Query parameters:
1. min-price: excludes shoes below this price
2. max-price: exludes shoes above this price
3. type: shows only shoes of specified type.
*/