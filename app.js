// Load environment variables
require('dotenv').config({ path: './config/.env' });

// Import required modules
const mongoose = require('mongoose');
const Person = require('./models/Person');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
.then(() => {
  console.log('Connected to MongoDB successfully');
  // Run all the operations after successful connection
  runOperations();
})
.catch(err => console.error('Connection error:', err));

// Function to run all the operations
async function runOperations() {
  try {
    // 1. Create and Save a Record of a Model
    console.log('1. Creating and saving a person...');
    const person = new Person({
      name: 'John Doe',
      age: 30,
      favoriteFoods: ['pizza', 'pasta']
    });
    
    const savedPerson = await person.save();
    console.log('Saved person:', savedPerson);
    
    // 2. Create Many Records with model.create()
    console.log('\n2. Creating multiple people...');
    const arrayOfPeople = [
      { name: 'Jane Smith', age: 25, favoriteFoods: ['sushi', 'salad'] },
      { name: 'Bob Johnson', age: 35, favoriteFoods: ['burger', 'fries'] },
      { name: 'Mary Williams', age: 28, favoriteFoods: ['burrito', 'tacos'] },
      { name: 'Mary Brown', age: 32, favoriteFoods: ['pizza', 'ice cream'] }
    ];
    
    const createdPeople = await Person.create(arrayOfPeople);
    console.log('Created people:', createdPeople);
    
    // 3. Use model.find() to Search Your Database
    console.log('\n3. Finding people named Mary...');
    const peopleNamedMary = await Person.find({ name: 'Mary Williams' });
    console.log('People named Mary Williams:', peopleNamedMary);
    
    // 4. Use model.findOne() to Return a Single Matching Document
    console.log('\n4. Finding one person who likes pizza...');
    const pizzaLover = await Person.findOne({ favoriteFoods: 'pizza' });
    console.log('Person who likes pizza:', pizzaLover);
    
    // 5. Use model.findById() to Search Your Database By _id
    console.log('\n5. Finding person by ID...');
    const personById = await Person.findById(savedPerson._id);
    console.log('Person by ID:', personById);
    
    // 6. Perform Classic Updates by Running Find, Edit, then Save
    console.log('\n6. Adding hamburger to favorite foods...');
    const personToUpdate = await Person.findById(savedPerson._id);
    personToUpdate.favoriteFoods.push('hamburger');
    const updatedPerson = await personToUpdate.save();
    console.log('Updated person:', updatedPerson);
    
    // 7. Perform New Updates on a Document Using model.findOneAndUpdate()
    console.log('\n7. Updating age of person named Bob Johnson...');
    const updatedAgePerson = await Person.findOneAndUpdate(
      { name: 'Bob Johnson' },
      { age: 20 },
      { new: true } // Return the updated document
    );
    console.log('Person with updated age:', updatedAgePerson);
    
    // 8. Delete One Document Using model.findByIdAndRemove
    console.log('\n8. Deleting a person by ID...');
    const deletedPerson = await Person.findByIdAndRemove(savedPerson._id);
    console.log('Deleted person:', deletedPerson);
    
    // 9. Delete Many Documents with model.remove() (Note: remove() is deprecated, use deleteMany())
    console.log('\n9. Deleting all people named Mary...');
    const deleteResult = await Person.deleteMany({ name: 'Mary' });
    console.log('Delete result:', deleteResult);
    
    // 10. Chain Search Query Helpers to Narrow Search Results
    console.log('\n10. Finding burrito lovers with chained queries...');
    const burritoLovers = await Person
      .find({ favoriteFoods: 'burrito' })
      .sort({ name: 1 }) // Sort by name ascending
      .limit(2) // Limit to 2 results
      .select('-age') // Exclude age field
      .exec();
    console.log('Burrito lovers (name sorted, limited to 2, age hidden):', burritoLovers);
    
    console.log('\nAll operations completed successfully!');
    
    // Close the connection
    mongoose.connection.close();
  } catch (error) {
    console.error('Error in operations:', error);
    mongoose.connection.close();
  }
}