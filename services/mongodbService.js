import mongoose from "mongoose";
import Service from './service.js'
import { schemas} from '../schema/indexSchema.js'

class MongoService extends Service {
  constructor() {
    super();
    this.models = {};
    this._registerSchemas();
  }
   
  // dynamically create models for all schemas
  _registerSchemas() {
    for (const [name, schema] of Object.entries(schemas)) {
      if (!mongoose.models[name]) {
        this.models[name] = mongoose.model(name, schema);
      } else {
        this.models[name] = mongoose.models[name];
      }
    }
  }

  // get model dynamically
  model(name) {
    if (!this.models[name]) {
      throw new Error(`Schema for ${name} not registered`);
    }
    return this.models[name];
  }
}
export const mongoService = new MongoService();