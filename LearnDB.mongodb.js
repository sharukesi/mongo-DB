use ('schoolDB')

db.students.find({age:{$gte : 25},city:'chennai'})
db.students.find(
    {age:{$gte : 25}}, //condition
    {city:1,_id:0,name:1} // selection of field
)
use('schoolDB')
db.students.find({
    age:{$gte : 23,$ne:30},city:'chennai'
}, {name: 1, _id:0, age:1}
)

use('schoolDB')
db.students.find({
    city:{ $in :['salem','kochi']}
})


db.students.find({
    city:{ $nin :['salem','kochi']}
})

use('productDB')
db.products.find({
  $and: [
    { category: "Electronics" },
    { price: { $gt: 20000 } }
  ]
})

use('schoolDB')
db.students.updateMany({city:'salem'},{
    $set : {city:'Ooty'}
})

use('schoolDB')
db.students.find()

use('schoolDB')
db.students.updateOne({
  _id: ObjectId('6b320738fabb0672d6aa6606')
},{
    $set :{name:'Kishore', city:'Trichy'}} )

    //delete
use('schoolDB')
    db.students.deleteOne({ name: 'kavya'})

    db.students.deleteMany({ age: 26})

    //regex

    use('schoolDB')
    db.students.find({name: {$regex : 'a'}})
db.students.find({name: {$regex : 'R$'}})
db.students.find({name: {$regex : '^K'}})
use ('schoolDB')

db.students.find({age:{$gte : 25},city:'chennai'})
db.students.find(
    {age:{$gte : 25}}, //condition
    {city:1,_id:0,name:1} // selection of field
)
use('schoolDB')
db.students.find({
    age:{$gte : 23,$ne:30},city:'chennai'
}, {name: 1, _id:0, age:1}
)

use('schoolDB')
db.students.find({
    city:{ $in :['salem','kochi']}
})


db.students.find({
    city:{ $nin :['salem','kochi']}
})

use('productDB')
db.products.find({
  $and: [
    { category: "Electronics" },
    { price: { $gt: 20000 } }
  ]
})

use('schoolDB')
db.students.updateMany({city:'salem'},{
    $set : {city:'Ooty'}
})

use('schoolDB')
db.students.find()

use('schoolDB')
db.students.updateOne({
  _id: ObjectId('6b320738fabb0672d6aa6606')
},{
    $set :{name:'Kishore', city:'Trichy'}} )

    //delete
use('schoolDB')
    db.students.deleteOne({ name: 'kavya'})

    db.students.deleteMany({ age: 26})

    //regex

    use('schoolDB')
    db.students.find({name: {$regex : 'a'}})
db.students.find({name: {$regex : 'R$'}})
db.students.find({name: {$regex : '^K'}})

db.students.find({name: {$regex : 'A$', $options : 'i'}})

db.students.find({name: {$regex : '^.K'}})
db.students.find({name: {$regex : '.$'}})

