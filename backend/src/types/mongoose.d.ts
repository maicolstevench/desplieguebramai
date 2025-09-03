import { Document, Model, Schema, Types } from 'mongoose';

declare global {
  namespace Express {
    interface Request {
      user?: any;
      token?: string;
    }
  }

  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test';
      PORT?: string;
      MONGO_URI: string;
      JWT_SECRET: string;
    }
  }
}

// Extender el tipo de Document de Mongoose para incluir métodos personalizados
declare module 'mongoose' {
  interface Document {
    comparePassword(candidatePassword: string): Promise<boolean>;
  }
}
