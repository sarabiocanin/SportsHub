import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
{
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: String,
    firstname: String,
    lastname: String,
    mail: {
        type:String,
        require: true,
        unique: true
    },
    phone: String,
    type: String,
    photo: String,
    status: String,
    sports: [String],
    trener: Boolean
}
);

export default mongoose.model('UserModel', userSchema, 'user');