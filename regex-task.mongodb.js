//Regex 
use('productDB')
db.products.find({ name: { $regex: "a" }}
)

use('productDB')
db.products.find()

use('productDB')
db.products.find({ name: { $regex: "^L" }
})

use('productDB')
db.products.find({ name: { $regex: "e$" }
})

use('productDB')
db.products.find({
  brand: { $regex: "a", $options: "i" }})

use('productDB')
db.products.find({
  name: { $regex: "oo" }})


use('productDB')
db.products.find()