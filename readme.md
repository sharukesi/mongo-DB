


use dbName--> get into selected db
db.createcollection('collectionName')
db.students.insertOne({name:'kavya',age,city})
db.students.find({age:23})
db.students.find()
db.students.findOne()
db.students.findOne({city:'chennai'})


<!---custom operators--->

db.students.findOne({age: {$lt:25}})
db.students.findOne({age: {$lt:25}})
db.students.findOne({age: {$lt:25}})
db.students.findOne({age: {$eq:25}}) --> equalto
db.students.findOne({age: {$ne:25}}) ---> not equal


db.students.findOne({age: {$lt:25},city:'chennai'}) 

db.students.find({condition},{select field})



db.students.find({condition},{select field})
db.collections.find({
    field: {codition1,codition},
    field : {1,2}
})

find({filed1:{c1,c2},f2: {c1,c2}},{select field})


$regex

 


