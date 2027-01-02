
use('productDB')
db.products.find(
{ $and: [{ category: "Electronics" },
    { price: { $gt: 20000 }}]
})

use('productDB')
db.products.find({
  $or: [{ category: "Fashion" }, { category: "Accessories" }]
})

use('productDB')
db.products.find(
{ $and: [
    { rating: { $gt: 4 } }, { quantity: { $gt: 10 } }]})

use('productDB')
db.products.find(
{$or: [{ brand: "Nike" },{ brand: "Puma" }]}
)

use('productDB')
db.products.find(
{$and: [{ price: { $lt: 2000 } },{ inStock: true }]}
)

use('productDB')
db.products.find({
  $or: [
    { price: { $gt: 30000 } }, { rating: { $gt: 4.5 } }]
})

use('productDB')
db.products.find(
{price: {$not: { $gt: 5000 } }
})