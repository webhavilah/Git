const movies = [
    {
        id: 1,
        movieName: "Inception",
        genre: "Drama",
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
        category: 'Hollywood'
    },
    {
        id: 2,
        movieName: "The Dark Knight",
        genre: "Action",
        imgUrl: 'https://play-lh.googleusercontent.com/auIs5tjWlLYaFPGClZOJ7m5YVbnX6uBvz0X02r8TkwFKdzE53ww2MqWSS9gU0YNqoYwvpg',
        category: 'Hollywood'
    },
    {
        id: 3,
        movieName: "Titanic",
        genre: "Drama",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iBYpS2QINu90zfaPkBehB9gA-9SwEKyTtg&s',
        category: 'Hollywood'
    },
    {
        id: 4,
        movieName: "Avengers: Endgame",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaw6QTsDE3d6-qOL5xMa4-JDdBNTa3uspCrg&s',
        category: 'Hollywood'
    },
    {
        id: 5,
        movieName: "Thunderbolts",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHwW25lnlRJI4kiwVOcIIzSpq95EpDLajAe4WEeZ-vcbyozX-IU4rXlm0UB623pRccoGGz',
        category: 'Hollywood'
    },
    {
        id: 6,
        movieName: "Joker",
        genre: "Crime",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg',
        category: 'Bollywood'
    },
    {
        id: 7,
        movieName: "La La Land",
        genre: "Romance",
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_FMjpg_UX1000_.jpg',
        category: 'Bollywood'
    },
    {
        id: 8,
        movieName: "John Wick",
        genre: "Action",
        imgUrl: 'https://lh3.googleusercontent.com/proxy/uf15trKwIK4J1qlY07SYr6fVVkgck3L1PuftSJYnfd3PR_jNQaOgaYfLCvAejdckWY2NLpIwnawX5jve9LZoPn_Ys1d8TH_uaJBj',
        category: 'Bollywood'
    },
    {
        id: 9,
        movieName: "Interstellar",
        genre: "Drama",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkshzpfsh566sD5Im2qzFxaxfNFFqSQAFZgg&s',
        category: 'Bollywood'
    },
    {
        id: 10,
        movieName: "Frozen",
        genre: "Adventure",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZgWN-byJv0U0Tc8_FfJxw0VtcQ0cS-cx4ZQ&s',
        category: 'Bollywood'
    },
    {
        id: 11,
        movieName: "The Shawshank Redemption",
        genre: "Drama",
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        category: 'Hollywood'
    },
    {
        id: 12,
        movieName: "The Fantastic Four: First Steps",
        genre: "Crime",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0cWo6_Btx2PN0NszQINDJAxapI_JwLPpWwg&s',
        category: 'Hollywood'
    },
    {
        id: 13,
        movieName: "The Matrix",
        genre: "Action",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/db/The_Matrix.png/250px-The_Matrix.png',
        category: 'Hollywood'
    },
    {
        id: 14,
        movieName: "Spider-Man: No Way Home",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTNIDW6bW7qRndn9lJ4XA7BcvaXRWvYg9dERa7dMTevG4JcLv0ee9koYPg9ay_5cq65pj_4QG_qU5Q8rvvo3B8pzyaKkMZM7o4TCqLBog',
        category: 'Hollywood'
    },
    {
        id: 15,
        movieName: "Stranger Things",
        genre: "Adventure",
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BMjg2NmM0MTEtYWY2Yy00NmFlLTllNTMtMjVkZjEwMGVlNzdjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        category: 'Hollywood'
    },
    {
        id: 16,
        movieName: "Sonic the Hedgehog",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdwh3HQvVkJnkMSw8TTKsLBu04SBOmRzeNhA&s',
        category: 'Nollywood'
    },
    {
        id: 17,
        movieName: "Guardians of the Galaxy",
        genre: "Action",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/7/74/Guardians_of_the_Galaxy_Vol._3_poster.jpg',
        category: 'Hollywood'
    },
    {
        id: 18,
        movieName: "Doctor Strange in the Multiverse of Madness",
        genre: "Drama",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Ig38XB77wBepUPm-k7M6hbVWtArBiElr0w&s',
        category: 'Hollywood'
    },
    {
        id: 19,
        movieName: "Wonder Woman",
        genre: "Action",
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BMjEzYmZkNjktODBmYi00NzNkLWIzMjItMjhkMWZiZTZlN2MwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        category: 'Hollywood'
    },
    {
        id: 20,
        movieName: "Black Panther",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1MSjVz4AlBMvl3RD0eXqenCdZbowXC-2uGUcgYGSrtuOdsVAGWVYmJ24_wB54zLkMxaVU',
        category: 'Hollywood'
    }
];

export default movies;
