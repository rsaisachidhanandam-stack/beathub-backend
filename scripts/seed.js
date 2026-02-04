require('dotenv').config();
console.log('MONGO_URI is:', process.env.MONGO_URI);
const mongoose = require('mongoose');

const Artist = require('../models/Artist');
const Album = require('../models/Album');
const Song = require('../models/Songs');       // <- IMPORTANT: 'Songs' (plural)
const User = require('../models/likedsongs');  // <- if your user file is likedsongs.js
const Playlist = require('../models/Playlist');



async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected!');

    // Clear existing data
    await Promise.all([
      Artist.deleteMany({}),
      Album.deleteMany({}),
      Song.deleteMany({}),
      User.deleteMany({}),
      Playlist.deleteMany({}),
    ]);

    const artist = await Artist.create({
      name: 'Daft Punk',
      genre: 'Electronic',
    });

    const album = await Album.create({
      title: 'Discovery',
      releaseYear: 2001,
      artist: artist._id,
    });

    const song = await Song.create({
      title: 'One More Time',
      duration: 320,
      album: album._id,
      artist: artist._id,
    });

    const user = await User.create({
      username: 'music_fan_01',
      email: 'fan@example.com',
      password: 'password123',
    });

    await Playlist.create({
      name: 'Gym Jams',
      user: user._id,
      songs: [song._id],
    });

    console.log('Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Failed:', error);
    process.exit(1);
  }
}

seed();
