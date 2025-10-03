import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        default: ''
    },
    images: [{
        type: String  // Array of image URLs
    }],
    tags: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tag'
    },  // Simpler syntax for array of strings
    likes_count: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

// Add validation: must have content OR images
postSchema.pre('save', function(next) {
    if (!this.content && (!this.images || this.images.length === 0)) {
        next(new Error('Post must have either content or images'));
    }
    next();
});

const Post = mongoose.model('Post', postSchema);

export default Post;