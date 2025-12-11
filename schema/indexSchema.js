import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2"
const { Schema } = mongoose;

// User Schema
const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String },
    role: { type: String }
  },
  { timestamps: true }
);

// Todo Schema
const TodoSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String },
    completed: { type: Boolean, default: false }
  },
  { timestamps: true }
);


// Contact Schema 
const ContactSchema = new Schema(
  {
  name: {type:String, required:true},
  email: {type:String, required:true, index:true},
  phone: String,
  company: String,
  status: { type: String, enum: ['Lead','Prospect','Customer'], default: 'Lead' },
  notes: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // optional owner
}, { timestamps: true }
);
ContactSchema.plugin(mongoosePaginate);

const ActivityLogSchema = new Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: String,
    target: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' }
  }
);
ActivityLogSchema.plugin(mongoosePaginate);





// Add new schemas here (example: Post, Comment, etc.)

export const  schemas = {
  User: UserSchema,
  Todo: TodoSchema,
  Contact: ContactSchema,
  ActivityLog: ActivityLogSchema
  
};
