const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/travelbud");

const userSchema = mongoose.Schema({
     username: String,
     email:String,
     password:String,
     profileImage: String,
     trips: [
          {
            title: { type: String, required: true },
            content: { type: String, required: true },
            createdAt: { type: Date, default: Date.now },
          },
        ],
});
userSchema.plugin(plm);
module.exports = mongoose.model("user", userSchema);