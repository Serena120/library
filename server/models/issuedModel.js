const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const issuedBookSchema = new Schema(
  {
    issuedBook: {
      type: Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    issuedBy: {
      userId: {
        type: Schema.Types.ObjectId,
        required: true,
      },
      username: {
        type: String,
        required: true,
      },
    },
    issuedOn: {
      type: Date,
      required: true,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    isReturned: {
      type: Boolean,
      required: true,
      default: false,
    },
    penalty: {
      type: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("IssuedBook", issuedBookSchema);
