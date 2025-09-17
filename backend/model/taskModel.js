const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "task name must be 3 charecter long"],
    },
    description: {
      type: String,
      required: false,
      trim: true,
      maxLength: [500, "max lenght for description is 500 charecter"],
    },
    status: {
      type: String,
      enum: ["pending", "inprocess", "completed"],
      default: "pending",
    },
    dueDate: {
      type: Date,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  { timestamps: true }
);

const todoModel = mongoose.model("todo", todoSchema);

module.exports = todoModel;
