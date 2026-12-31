import { MongoClient, Db } from 'mongodb';

const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || 'AstrumPropel';

interface CachedMongo {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
  indexesEnsured: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var _astrumPropelMongoCache: CachedMongo | undefined;
}

const cached: CachedMongo = global._astrumPropelMongoCache ?? {
  client: null,
  promise: null,
  indexesEnsured: false,
};

global._astrumPropelMongoCache = cached;

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri || !uri.trim()) {
    throw new Error(
      'MONGODB_URI is not configured. Set MONGODB_URI in your environment variables (never commit credentials).',
    );
  }

  if (cached.client) {
    return cached.client;
  }

  if (!cached.promise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    cached.promise = client.connect().catch((err) => {
      cached.promise = null;
      throw err;
    });
  }

  cached.client = await cached.promise;
  return cached.client;
}

export async function getDatabase(): Promise<Db> {
  const client = await getMongoClient();
  const db = client.db(MONGODB_DB_NAME);

  if (!cached.indexesEnsured) {
    cached.indexesEnsured = true;
    await Promise.allSettled([
      db.collection('contacts').createIndex({ createdAt: -1 }),
      db.collection('contacts').createIndex({ email: 1 }),
      db.collection('enquiries').createIndex({ createdAt: -1 }),
      db.collection('enquiries').createIndex({ status: 1 }),
      db.collection('services').createIndex({ slug: 1 }, { unique: true }),
      db.collection('projects').createIndex({ slug: 1 }, { unique: true }),
      db.collection('testimonials').createIndex({ published: 1 }),
    ]);
  }

  return db;
}
