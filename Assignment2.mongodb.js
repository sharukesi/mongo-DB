
use('productDB')
db.products.find(
{ price: { $gt: 5000 } })

use('productDB')
db.products.find(
{ price: { $lt: 2000 } })

use('productDB')
db.products.find(
{ price: { $gte: 10000 } })

use('productDB')
db.products.find(
{ price: { $lte: 3000 } })

use('productDB')
db.products.find(
{ rating: { $eq: 4.5} })


use('productDB')
db.products.find(
{ quantity: { $ne: 10} })

use('productDB')
db.products.find(
{ price: { $gte: 1000, $lte: 5000 }} )
