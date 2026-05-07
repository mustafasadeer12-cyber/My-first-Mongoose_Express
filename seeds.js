// const mongoose = require('mongoose');

// const Product = require('./models/product')


// mongoose.connect('mongodb://127.0.0.1:27017/farmStand')
//   .then(() => console.log("MONGO CONNECTION OPEN!!!"))
//   .catch(err => console.log("OH NO ERROR!!!!", err));


//  const p = new Product ({
//     name: "Ruby Grapefruit",
//     price: 1.99,
//     catergory: 'fruit'
//  })

//  p.save().then(p => {
//     console.log(p)
//  })
//     .catch(e => {
//         console.log('oh no!!! error!')
//         console.log(e)
//     })


// const seedProducts = [
// {
// name: 'Fairy Eggplant',
// price: 1.00,
// category: 'vegetable'
// },
// {

// name: 'Organic Goddess Melon',
// price: 4.99,
// category: 'fruit'

// },
// {
// name: 'Organic Mini Seedless Watermelon',
// price: 3.99,
// category: 'fruit'

// },
// {
// name: 'Organic Celery',
// price: 1.50,
// },
// {
//   name: 'Chocolate Whole Milk',
//   price: 2.69,
//   category: 'dairy'
// },
// ]

// Product.deleteMany({})
// .then(() => Product.insertMany(seedProducts))
// .then(res => {
//    console.log(res)
// })
// .catch(e => {
//    console.log(e)
// })









//Colt said:


// Okay, so we require Mongoose, we require the model,

// we connect to Mongoose.

// No web app involved, no server, no Express,

// this is a file I will run on its own

// anytime, I just want to get some new data in my database.

const mongoose = require('mongoose')
const Product = require('./models/product')


mongoose.connect('mongodb://127.0.0.1:27017/farmStand')
  .then(() => console.log("MONGO CONNECTION OPEN!!!"))
  .catch(err => console.log("OH NO ERROR!!!!", err));

// const p = new Product({
//   name: 'Ruby Grapefruit',
//   price: 1.99,
//   category: 'fruit'
// })

// p.save().then(p => {
//   console.log(p)
// })
// .catch(e => {
//   console.log(e)
// })

const seedProducts = [
{
name: 'Fairy Eggplant',
price: 1.00,
category: 'vegetable'
},
{

name: 'Organic Goddess Melon',
price: 4.99,
category: 'fruit'

},
{
name: 'Organic Mini Seedless Watermelon',
price: 3.99,
category: 'fruit'

},
{
name: 'Organic Celery',
price: 1.50,
},
{
  name: 'Chocolate Whole Milk',
  price: 2.69,
  category: 'dairy'
},
]


Product.insertMany(seedProducts)
.then(res => {
    console.log(res)
})
.catch(e => {
    console.log(e)
})









