import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
      minlength: 2
    },
    email: {
      type: String,
      required: [true, "El correo es obligatorio"],
      trim: true,
      lowercase: true
    },
    service: {
      type: String,
      required: [true, "El servicio de interés es obligatorio"],
      enum: ["cloud", "security", "analytics", "other"]
    },
    message: {
      type: String,
      required: [true, "El mensaje es obligatorio"],
      trim: true,
      minlength: 5
    },
    status: {
      type: String,
      default: "nuevo",
      enum: ["nuevo", "en_proceso", "contactado"]
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Contact", contactSchema);
