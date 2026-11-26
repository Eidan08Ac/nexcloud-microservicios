import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    tag: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    img: { type: String, default: "/img/card_cloud.jpg" }
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
