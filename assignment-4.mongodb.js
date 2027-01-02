//Updating the Documents
use('productDB')
db.products.updateOne(
  { productName: "Laptop" },{ $set: { price: 60000 } }
)

use('productDB')
db.products.find()

use('productDB')
db.products.updateOne(
  {productName:"Mobile"},{$set: {quantity:25}}
)

use('productDB')
db.products.updateMany(
  {category:"Electronics"},{$set: {rating:4.5}}
)

use('productDB')
db.products.updateMany(
{},{ $inc: { quantity: 5 } }
)

use('productDB')
db.productName.updateMany(
{ category:"Fashion"} ,{$set:{inStock:false}}
)

use('productDB')
db.products.updateOne(
  { productName: "Watch" }, { $set: { price: 4500, rating: 4.8 } }
)

use('productDB')
db.products.updateOne(
  { productName: "Laptop" },{ $set: { discount: 10 } });

use('productDB')
db.products.findOneAndUpdate(
  { productName: "Mobile" },
  { $set: { price: 15000 } },
  { returnDocument: "after" }
)

//Deleting the files
use('productDB')
db.products.deleteOne(
  { productName: "Sunglasses" }
)

db.products.deleteMany(
  { category: "Accessories" }
)
db.products.deleteMany({ quantity: 0 })

db.products.deleteMany({ rating: { $lt: 3.5 } })