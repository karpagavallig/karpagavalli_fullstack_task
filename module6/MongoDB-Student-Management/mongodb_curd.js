
>_MONGOSH

use("collegeDB")
db["students"].find()
{
  _id: ObjectId('6b1f6cd91c46c29238467cca'),
  id: 1,
  name: 'Arun',
  course: 'python'
}
{
  _id: ObjectId('6b1f6d9d1c46c29238467ccb'),
  id: 2,
  name: 'Priya',
  course: 'Python'
}
{
  _id: ObjectId('6b1f6e591c46c29238467ccc'),
  id: 3,
  name: 'Karthik',
  course: 'C'
}
{
  _id: ObjectId('6b1f6e831c46c29238467ccd'),
  id: 4,
  name: 'Divya',
  course: 'MATLAB'
}
db.students.find({course:"java"})
db.students.find({course:"python"})
{
  _id: ObjectId('6b1f6cd91c46c29238467cca'),
  id: 1,
  name: 'Arun',
  course: 'python'
}
db.students.find({course:"python"})
{
  _id: ObjectId('6b1f6cd91c46c29238467cca'),
  id: 1,
  name: 'Arun',
  course: 'python'
}
db.students.updateOne(
  {id: 1},
  {$set: {course: "JavaScript"}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.students.updateMany(
  {},
  {$set: {status: "Active"}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 4,
  modifiedCount: 4,
  upsertedCount: 0
}
// Remove a field
db.students.updateOne(
  {id: 1},
  {$unset: {status: ""}}
)

// Increase a number
db.students.updateOne(
  {id: 1},
  {$inc: {id: 1}}
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.students.insertOne({
  id: 99,
  name: "Test",
  course: "Demo"
})
{
  acknowledged: true,
  insertedId: ObjectId('6b1f8aa7c3935bdd97bb142d')
}
db.students.deleteOne({id: 99})
{
  acknowledged: true,
  deletedCount: 1
}
db.students.deleteMany({status: "DeleteTest"})
{
  acknowledged: true,
  deletedCount: 0
}
replace
ReferenceError: replace is not defined
db.students.replaceOne(
  {id: 1},
  {
    id: 1,
    name: "Arun",
    course: "Java"
  }
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
db.students.replaceOne(
  {id: 1},
  {
    id: 1,
    name: "Arun",
    course: "Java"
  }
)
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}



