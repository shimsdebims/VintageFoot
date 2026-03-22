const { MongoClient, ServerApiVersion } = require('mongodb');
class Database {

    constructor(databaseName) {

        const uri = "mongodb://127.0.0.1:27017?retryWrites=true&w=majority";
        console.log(uri);

        this.client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: false,
                deprecationErrors: true,
            }
        });
        this.dbName = databaseName;
    }

    async connect() {
        // Use connect method to connect to the server
        await this.client.connect();
        console.log('Connected successfully to server');
        this.db = this.client.db(this.dbName);
        // the following code examples can be pasted here...

        return 'done.';
    }
    async find(collectionName, client_query) {
        const collection = this.db.collection(collectionName);
        const query = client_query;
        const results = await collection.find(query).toArray();
        return results;
    }
    async findMany(collectionName, users) {
        const collection = this.db.collection(collectionName);
        const userFollow = users;
        const query = {
            username: { $in: userFollow },
        };
        const results = await collection.find(query).toArray();
        return results;
    }
    async findExcept(collectionName, users) {
        const collection = this.db.collection(collectionName);
        const userExcept = users;
        const query = {
            username: { $nin: [userExcept] },
        };
        const results = await collection.find(query).toArray();
        return results;
    }
    async insertData(collectionName, data) {
        const collection = this.db.collection(collectionName);
        const result = await collection.insertOne(data);
        console.log('Data inserted successfully into ', collectionName, ':', result);
    }

    //Updates one document
    async update() {
        //Query specifying document(s) we want to update
        const query = { age: 23 };

        //The update we want to make
        const updateDoc = { $set: { age: 24, email: "d@d.com" } };

        // Update the first document that matches the query
        const result = await collection.updateOne(query, updateDoc);

        //Output results
        console.log(`Updated ${result.modifiedCount} document(s)`);

    }
    //Deletes one document that matches query
    async delete(collectionName, query) {
        const collection = this.db.collection(collectionName);
        //Delete one document that matches query
        const result = await collection.deleteOne(query);
        //Output result of deletion.
        console.log(`${result.deletedCount} documents deleted.`);
    }
    async findManyFields(collectionName, value) {
        const collection = this.db.collection(collectionName);
        // Constructing the query to search for the value in 'username' and 'email' fields
        const query = {
            $or: [
                { username: value },
                { year: value },
                { team: value }
            ]
        };
        // Find the document using the constructed query
        const result = await collection.find(query).toArray();
        return result;
    }

    close() {
        this.client.close();
        console.log('Disconnected from MongoDB');
    }

}
module.exports = Database;