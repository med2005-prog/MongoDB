// 1. Create a database called "contact"
// In mongosh: use contact

// 2. Create a collection called "contactlist"
// db.createCollection("contactlist")

// 3. Insert these documents in "contactlist"
db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
]);

// 4. Display all of the contacts list
db.contactlist.find().pretty();

// 5. Display all the information about only one person using his ID
// Replace <ID> with an actual ObjectId from the previous output
// db.contactlist.findOne({ _id: ObjectId("<ID>") });

// 6. Display all the contacts with an age > 18
db.contactlist.find({ age: { $gt: 18 } });

// 7. Display all the contacts with an age > 18 and name containing "ah"
// Assuming "name" refers to either first or last name, but usually firstName
db.contactlist.find({ 
  age: { $gt: 18 }, 
  $or: [
    { firstName: { $regex: "ah", $options: "i" } },
    { lastName: { $regex: "ah", $options: "i" } }
  ] 
});

// 8. Change the contact's first name from "Kefi Seif" to "Kefi Anis"
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);

// 9. Delete the contacts that are aged under 5
db.contactlist.deleteMany({ age: { $lt: 5 } });

// 10. Display all of the contacts list again
db.contactlist.find().pretty();
