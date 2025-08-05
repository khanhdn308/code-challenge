import { MongoClient, ObjectId, WithId } from 'mongodb';
import { Resource } from '../models/resource';

const uri = 'mongodb://localhost:27017/local';

let client: MongoClient | null = null;

export async function getClient(uri: string) {
if (client) {
    return client;
  }
  client = new MongoClient(uri);
  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${uri}`);
    return client;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}
export async function search(name: string) {
  const client = await getClient(uri);
  try {
    const db = client.db(); // uses default db from URI
    const collection = db.collection('resources');
    const regex = new RegExp(`.*${name}.*`, 'i');
    const resources = await collection.find({"name": regex}).toArray();

    return resources;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}
export async function get(id: number) {
  const client = await getClient(uri);
  try {
    const db = client.db(); // uses default db from URI
    const collection = db.collection('resources');
    const resource = await collection.findOne({ id: id });
    return resource;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function getById(id: number) {
  const client = await getClient(uri);
  try {
    const db = client.db(); // uses default db from URI
    const collection = db.collection('resources');
    const resource = await collection.findOne<Resource>({ id: id });
    return resource;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function create(resource: Resource) {
  const client = await getClient(uri);
  try {
    const db = client.db();
    const collection = db.collection('resources');
    const result = await collection.insertOne(resource);
    return result.insertedId;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function update(id: number, resource: Resource) {
    const client = await getClient(uri);
    try {
      const db = client.db();
      const collection = db.collection('resources');
      const result = await collection.updateOne({ id: id }, { $set: resource });
      return result.modifiedCount > 0;
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
}

export async function deleteById(id: number) {
    const client = await getClient(uri);
    try {
      const db = client.db();
      const collection = db.collection('resources');
      const result = await collection.deleteOne({ id: id });
      return result.deletedCount > 0;
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
}