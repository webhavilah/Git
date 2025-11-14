const data = [
    {
        id: 1,
        movieName: "Thunderbolts",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4fLF2QP59cne58yC0tAV8mexRRWO_EMqBbg&s',
        category: 'Hollywood'
    },
    {
        id: 2,
        movieName: "Guardians of the Galaxy",
        genre: "Comedy",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/3/33/Guardians_of_the_Galaxy_%28film%29_poster.jpg',
        category: 'Hollywood'
    },
    {
        id: 3,
        movieName: "The Flash",
        genre: "Action",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/The_Flash_%28film%29_poster.jpg/250px-The_Flash_%28film%29_poster.jpg',
        category: 'Hollywood'
    },
    {
        id: 4,
        movieName: "Fantastic Four",
        genre: "Adventure",
        imgUrl: 'https://lumiere-a.akamaihd.net/v1/images/au_movies_marvel_fantasticfourfirststeps_official_poste_daf083fc.jpeg',
        category: 'Hollywood'
    },
    {
        id: 5,
        movieName: "Black Adam",
        genre: "Fantasy",
        imgUrl: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSnPpH-fjh4jBWgEaQw_xiUy3WQl0088Pl6KcCwFlCZhBkQSPspou7oDQRubwza_hE7_XszIg',
        category: 'Hollywood'
    },
    {
        id: 6,
        movieName: "Justice League",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgBVOe3kNz7j-GG3rB0Q1ylY4LK0v8pOtpMQ&s',
        category: 'Nollywood'
    },
    {
        id: 7,
        movieName: "Doctor Strange",
        genre: "Fantasy",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1K3IhcDoBiyeT3yc7Uxr8fhVRCZNKF2FDaQ&s',
        category: 'Nollywood'
    },
    {
        id: 8,
        movieName: "Iron Man",
        genre: "Action",
        imgUrl: 'https://i.ebayimg.com/images/g/qA0AAOSwZItkaZE3/s-l400.jpg',
        category: 'Nollywood'
    },
    {
        id: 9,
        movieName: "Captain America",
        genre: "Adventure",
        imgUrl: 'https://m.media-amazon.com/images/I/71R4mjH9+qL._AC_SL1200_.jpg',
        category: 'Nollywood'
    },
    {
        id: 10,
        movieName: "The Batman",
        genre: "Crime",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg',
        category: 'Nollywood'
    },
    {
        id: 11,
        movieName: "Captain Marvel",
        genre: "Adventure",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4e/Captain_Marvel_%28film%29_poster.jpg',
        category: 'Hollywood'
    },
    {
        id: 12,
        movieName: "Aquaman",
        genre: "Fantasy",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQep8NP__KKaR4dubchVV8KPMxeaWRZusc1aA&s',
        category: 'Hollywood'
    },
    {
        id: 13,
        movieName: "Shazam!",
        genre: "Comedy",
        imgUrl: 'https://resizing.flixster.com/Hm4c08vS5kceTzWphzzqJN2FtNY=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzUxMDhmN2IxLTE0OWYtNDIwYy05ZjVlLTk1MWUwNzJhYjEwMi53ZWJw',
        category: 'Hollywood'
    },
    {
        id: 14,
        movieName: "Eternals",
        genre: "Fantasy",
        imgUrl: 'https://lumiere-a.akamaihd.net/v1/images/eternals_genavailposter_v3_jan12_lg_a0c7298d.jpeg',
        category: 'Hollywood'
    },
    {
        id: 15,
        movieName: "Mission Impossibe",
        genre: "Action",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Mission-_Impossible_%E2%80%93_Dead_Reckoning_Part_One_poster.jpg/250px-Mission-_Impossible_%E2%80%93_Dead_Reckoning_Part_One_poster.jpg',
        category: 'Hollywood'
    },
    {
        id: 16,
        movieName: "Spider-Man: Homecoming",
        genre: "Adventure",
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BODY2MTAzOTQ4M15BMl5BanBnXkFtZTgwNzg5MTE0MjI@._V1_FMjpg_UX1000_.jpg',
        category: 'Nollywood'
    },
    {
        id: 17,
        movieName: "Venom",
        genre: "Thriller",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxreORHNiRp7GA-vqRqD-M94pUf2_wvWPuhA&s',
        category: 'Nollywood'
    },
    {
        id: 18,
        movieName: "Ant-Man",
        genre: "Comedy",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/30/Ant-Man_and_the_Wasp_Quantumania_poster.jpg/250px-Ant-Man_and_the_Wasp_Quantumania_poster.jpg',
        category: 'Nollywood'
    },
    {
        id: 19,
        movieName: "Man of Steel",
        genre: "Action",
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsAC0vVxP6YiCwJMjuA0T10YB4ExMB9CtdOw&s',
        category: 'Nollywood'
    },
    {
        id: 20,
        movieName: "Deadpool",
        genre: "Comedy",
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/250px-Deadpool_%26_Wolverine_poster.jpg',
        category: 'Nollywood'
    },
];
export default data;