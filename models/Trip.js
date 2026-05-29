import mongoose from 'mongoose'

const TripSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      required: false,
    },

    description: {
      type: String,
      required: false,
      default: '',
    },

    imageUrl: {
      type: String,
      required: false,
      default: '',
    },
  },
  {
    timestamps: true,
  }
)

const Trip = mongoose.models.Trip || mongoose.model('Trip', TripSchema)

export default Trip