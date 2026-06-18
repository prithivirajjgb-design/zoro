/* ===================================
   ZORO GAMING - Main JavaScript
   Full functionality: Games, Cart,
   Pagination, Modals, Effects
   =================================== */

'use strict';

// =====================
// 100 GAMES DATABASE
// =====================
const GAMES = [
  // --- PAGE 1 (1-20) ---
  {
    id: 1, title: "GTA VI", platform: "PS5", genre: "Open World",
    price: 4999, oldPrice: 5999, discount: 17, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
    message: "Welcome to Vice City! Your criminal empire awaits, boss!"
  },
  {
    id: 2, title: "EA Sports FC 26", platform: "PS5", genre: "Sports",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co8jql.jpg",
    message: "Time to dominate the pitch and score legendary goals — the beautiful game awaits!"
  },
  {
    id: 3, title: "Call of Duty: Black Ops 6", platform: "Xbox Series X", genre: "FPS",
    price: 4499, oldPrice: 5499, discount: 18, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co8jqp.jpg",
    message: "Soldier, your mission starts now. No one gets left behind!"
  },
  {
    id: 4, title: "Elden Ring", platform: "PS5", genre: "RPG",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
    message: "The Lands Between await, Tarnished. Rise and claim the Elden Ring!"
  },
  {
    id: 5, title: "Marvel's Spider-Man 2", platform: "PS5", genre: "Action",
    price: 4299, oldPrice: 4999, discount: 14, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi9.jpg",
    message: "Swing into action and save New York! The city needs its hero!"
  },
  {
    id: 6, title: "God of War: Ragnarök", platform: "PS5", genre: "Action",
    price: 3799, oldPrice: 4999, discount: 24, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5s5v.jpg",
    message: "BOY! The fate of the Nine Realms rests in your hands. Fimbulwinter has come!"
  },
  {
    id: 7, title: "Cyberpunk 2077: Ultimate Edition", platform: "PS5", genre: "RPG",
    price: 2999, oldPrice: 4999, discount: 40, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "Welcome to Night City, choom. Live fast, die hard, leave a legend!"
  },
  {
    id: 8, title: "Hogwarts Legacy", platform: "PS5", genre: "RPG",
    price: 3299, oldPrice: 4499, discount: 27, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5w2t.jpg",
    message: "You have been accepted to Hogwarts! Your magical adventure begins!"
  },
  {
    id: 9, title: "Forza Horizon 5", platform: "Xbox Series X", genre: "Racing",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co3oyn.jpg",
    message: "Welcome to Mexico! The open road is yours — push every limit!"
  },
  {
    id: 10, title: "Red Dead Redemption 2", platform: "PS4", genre: "Open World",
    price: 1999, oldPrice: 3999, discount: 50, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1q1f.jpg",
    message: "The frontier awaits, outlaw. Honor or chaos — the choice is yours!"
  },
  {
    id: 11, title: "Assassin's Creed Mirage", platform: "PS5", genre: "Action",
    price: 2799, oldPrice: 3999, discount: 30, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6rns.jpg",
    message: "Nothing is true, everything is permitted. Baghdad awaits your blade!"
  },
  {
    id: 12, title: "The Last of Us Part I", platform: "PS5", genre: "Adventure",
    price: 3299, oldPrice: 4999, discount: 34, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xes.jpg",
    message: "You'll survive this — you have to. Ellie is counting on you, Joel!"
  },
  {
    id: 13, title: "Ghost of Tsushima: Director's Cut", platform: "PS5", genre: "Action",
    price: 3799, oldPrice: 4999, discount: 24, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co3p2d.jpg",
    message: "The Ghost rises. Tsushima will be saved — by any means necessary!"
  },
  {
    id: 14, title: "Mortal Kombat 1", platform: "PS5", genre: "Fighting",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.5, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi8.jpg",
    message: "FINISH HIM! The Mortal Kombat tournament has begun — fight for your realm!"
  },
  {
    id: 15, title: "Tekken 8", platform: "PS5", genre: "Fighting",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6rtv.jpg",
    message: "The King of Iron Fist Tournament awaits! Show them what you're made of!"
  },
  {
    id: 16, title: "Resident Evil 4 Remake", platform: "PS5", genre: "Horror",
    price: 2999, oldPrice: 3999, discount: 25, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6axy.jpg",
    message: "Leon S. Kennedy reporting for duty. The village won't know what hit it!"
  },
  {
    id: 17, title: "Gran Turismo 7", platform: "PS5", genre: "Racing",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4n1d.jpg",
    message: "Start your engines! The ultimate driving simulator experience is yours!"
  },
  {
    id: 18, title: "Halo Infinite", platform: "Xbox Series X", genre: "FPS",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2dto.jpg",
    message: "Spartans never die — they're just missing in action. The ring needs you, Chief!"
  },
  {
    id: 19, title: "The Legend of Zelda: Tears of the Kingdom", platform: "Nintendo Switch", genre: "Adventure",
    price: 4499, oldPrice: 4999, discount: 10, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi3.jpg",
    message: "The skies of Hyrule await, Hero of Hyrule. Time to build, explore, and conquer!"
  },
  {
    id: 20, title: "Super Mario Odyssey", platform: "Nintendo Switch", genre: "Platformer",
    price: 3999, oldPrice: 4499, discount: 11, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tmu.jpg",
    message: "Let's-a go! Jump into a world of adventure with Mario and Cappy!"
  },

  // --- PAGE 2 (21-40) ---
  {
    id: 21, title: "Demon's Souls", platform: "PS5", genre: "RPG",
    price: 2999, oldPrice: 3999, discount: 25, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2uro.jpg",
    message: "Behold the Old One's power! Prepare to die — and rise again stronger!"
  },
  {
    id: 22, title: "Final Fantasy XVI", platform: "PS5", genre: "RPG",
    price: 3999, oldPrice: 5499, discount: 27, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi6.jpg",
    message: "The Eikons are calling. Clive's destiny begins — this is your Final Fantasy!"
  },
  {
    id: 23, title: "Street Fighter 6", platform: "PS5", genre: "Fighting",
    price: 3299, oldPrice: 4499, discount: 27, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1d.jpg",
    message: "Hadouken! The World Tour begins — your fighting legacy is just getting started!"
  },
  {
    id: 24, title: "Starfield", platform: "Xbox Series X", genre: "RPG",
    price: 3499, oldPrice: 5499, discount: 36, rating: 4.2, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi7.jpg",
    message: "The stars await, Constellation member. Space exploration on an epic scale!"
  },
  {
    id: 25, title: "Alan Wake 2", platform: "PS5", genre: "Horror",
    price: 2799, oldPrice: 3999, discount: 30, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi5.jpg",
    message: "The dark place beckons. Alan Wake writes his own reality — and so do you!"
  },
  {
    id: 26, title: "Marvel's Wolverine", platform: "PS5", genre: "Action",
    price: 4999, oldPrice: 5499, discount: 9, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "I'm the best there is at what I do. Snikt! Those claws are ready!"
  },
  {
    id: 27, title: "Baldur's Gate 3", platform: "PS5", genre: "RPG",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yi4.jpg",
    message: "Gather your party and venture forth! Your choices shape the fate of Faerûn!"
  },
  {
    id: 28, title: "Diablo IV", platform: "PS5", genre: "RPG",
    price: 2999, oldPrice: 4499, discount: 33, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1e.jpg",
    message: "Sanctuary needs saving — again. The gates of hell await, Nephalem!"
  },
  {
    id: 29, title: "Returnal", platform: "PS5", genre: "Action",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2qxf.jpg",
    message: "The cycle continues. Break free from Atropos and uncover the dark truth!"
  },
  {
    id: 30, title: "Ratchet & Clank: Rift Apart", platform: "PS5", genre: "Platformer",
    price: 2799, oldPrice: 3999, discount: 30, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2wii.jpg",
    message: "Rift into action across dimensions! Gadgets, guns, and galaxy-sized fun!"
  },
  {
    id: 31, title: "Forspoken", platform: "PS5", genre: "Action",
    price: 1499, oldPrice: 3999, discount: 63, rating: 3.9, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5vnv.jpg",
    message: "Magic has chosen you! Frey's parkour sorcery is unstoppable!"
  },
  {
    id: 32, title: "Ghostwire: Tokyo", platform: "PS5", genre: "Action",
    price: 1999, oldPrice: 3499, discount: 43, rating: 4.2, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2rb2.jpg",
    message: "Tokyo's spirits won't know what hit them! Your ethereal weaving is legendary!"
  },
  {
    id: 33, title: "FIFA 24", platform: "PS5", genre: "Sports",
    price: 1999, oldPrice: 3999, discount: 50, rating: 4.3, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1f.jpg",
    message: "GOAL! Ultimate Team is loaded — now dominate the beautiful game!"
  },
  {
    id: 34, title: "NBA 2K25", platform: "PS5", genre: "Sports",
    price: 3299, oldPrice: 3999, discount: 18, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1g.jpg",
    message: "Ball is life! Build your MyPlayer and dominate the NBA courts!"
  },
  {
    id: 35, title: "WWE 2K24", platform: "PS5", genre: "Sports",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.3, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1h.jpg",
    message: "And his name is... YOU! Step into the ring and claim championship gold!"
  },
  {
    id: 36, title: "Lies of P", platform: "PS5", genre: "RPG",
    price: 2499, oldPrice: 3499, discount: 29, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6rnu.jpg",
    message: "Are you human, Pinocchio? Lies and blades define your fate in Krat!"
  },
  {
    id: 37, title: "Armored Core VI", platform: "PS5", genre: "Action",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6axx.jpg",
    message: "Suit up! Your Armored Core is primed for maximum destruction on Rubicon!"
  },
  {
    id: 38, title: "Dead Space Remake", platform: "PS5", genre: "Horror",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xet.jpg",
    message: "Cut off their limbs! The Ishimura horrors are real — survive or succumb!"
  },
  {
    id: 39, title: "Star Wars Jedi: Survivor", platform: "PS5", genre: "Action",
    price: 2999, oldPrice: 4499, discount: 33, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1i.jpg",
    message: "The Force is strong with you, Cal. The Empire won't stop your survival!"
  },
  {
    id: 40, title: "Atomic Heart", platform: "PS5", genre: "FPS",
    price: 1999, oldPrice: 3499, discount: 43, rating: 4.2, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xeu.jpg",
    message: "Welcome to Facility 3826, Major! Soviet sci-fi madness awaits!"
  },

  // --- PAGE 3 (41-60) ---
  {
    id: 41, title: "The Witcher 3: Wild Hunt – Complete Edition", platform: "PS5", genre: "RPG",
    price: 1999, oldPrice: 3999, discount: 50, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.jpg",
    message: "Toss a coin to your Witcher! Geralt's hunt for Ciri begins now!"
  },
  {
    id: 42, title: "Horizon Forbidden West", platform: "PS5", genre: "RPG",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
    message: "Aloy ventures west! Machines tremble before the Seeker's arrows!"
  },
  {
    id: 43, title: "Suicide Squad: Kill the Justice League", platform: "PS5", genre: "Action",
    price: 1499, oldPrice: 3999, discount: 63, rating: 3.5, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xev.jpg",
    message: "Task Force X reporting for duty! The Justice League doesn't stand a chance!"
  },
  {
    id: 44, title: "Like a Dragon: Infinite Wealth", platform: "PS5", genre: "RPG",
    price: 3799, oldPrice: 4999, discount: 24, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1j.jpg",
    message: "Ichiban's journey to Hawaii starts now! Dreams of infinite wealth await!"
  },
  {
    id: 45, title: "Persona 3 Reload", platform: "PS5", genre: "RPG",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1k.jpg",
    message: "It's time to face your shadow! The Dark Hour has begun — call your Persona!"
  },
  {
    id: 46, title: "Helldivers 2", platform: "PS5", genre: "Action",
    price: 2999, oldPrice: 3499, discount: 14, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1l.jpg",
    message: "For Super Earth! Spread managed democracy — one Hellpod drop at a time!"
  },
  {
    id: 47, title: "Prince of Persia: The Lost Crown", platform: "Nintendo Switch", genre: "Action",
    price: 2499, oldPrice: 3499, discount: 29, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1m.jpg",
    message: "Time bends to your will, Sargon! The sands of Mount Qaf are yours!"
  },
  {
    id: 48, title: "Tekken 7", platform: "PS4", genre: "Fighting",
    price: 999, oldPrice: 2499, discount: 60, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1ekt.jpg",
    message: "The King of Iron Fist must bow! Your combo mastery is unmatched!"
  },
  {
    id: 49, title: "Death Stranding 2", platform: "PS5", genre: "Adventure",
    price: 4499, oldPrice: 5499, discount: 18, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "Sam Bridges delivers again! The bonds of connection stretch across continents!"
  },
  {
    id: 50, title: "Dragon's Dogma 2", platform: "PS5", genre: "RPG",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1n.jpg",
    message: "Arise, Arisen! The Dragon stole your heart — now take back your destiny!"
  },
  {
    id: 51, title: "Super Mario Bros. Wonder", platform: "Nintendo Switch", genre: "Platformer",
    price: 3999, oldPrice: 4499, discount: 11, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1o.jpg",
    message: "WONDER! Mario transforms the Flower Kingdom — pure platforming magic!"
  },
  {
    id: 52, title: "Pikmin 4", platform: "Nintendo Switch", genre: "Strategy",
    price: 3499, oldPrice: 3999, discount: 13, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1p.jpg",
    message: "Olimar's Pikmin are yours to command! Explore, strategize, and rescue!"
  },
  {
    id: 53, title: "Fire Emblem Engage", platform: "Nintendo Switch", genre: "Strategy",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xew.jpg",
    message: "Emblem! Engage the heroes of legend and save the realm from ruin!"
  },
  {
    id: 54, title: "Metroid Prime Remastered", platform: "Nintendo Switch", genre: "FPS",
    price: 3299, oldPrice: 3999, discount: 18, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xex.jpg",
    message: "Samus is back in stunning 4K! The Space Pirates won't know what hit them!"
  },
  {
    id: 55, title: "Bayonetta 3", platform: "Nintendo Switch", genre: "Action",
    price: 2999, oldPrice: 3999, discount: 25, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a7u.jpg",
    message: "Climax! Bayonetta dances through the multiverse with style and fury!"
  },
  {
    id: 56, title: "Splatoon 3", platform: "Nintendo Switch", genre: "Action",
    price: 3499, oldPrice: 3999, discount: 13, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a7v.jpg",
    message: "Ink the turf and claim victory! Splat City is calling your name!"
  },
  {
    id: 57, title: "Monster Hunter Rise: Sunbreak", platform: "Nintendo Switch", genre: "Action",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a7w.jpg",
    message: "The Sunbreak expansion awaits! Hunt legendary monsters across new lands!"
  },
  {
    id: 58, title: "Xenoblade Chronicles 3", platform: "Nintendo Switch", genre: "RPG",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a7x.jpg",
    message: "Moebius falls! The warriors of Keves and Agnus unite for an epic journey!"
  },
  {
    id: 59, title: "F-Zero 99", platform: "Nintendo Switch", genre: "Racing",
    price: 999, oldPrice: 999, discount: 0, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a7y.jpg",
    message: "Captain Falcon shows his moves at 1500 km/h! FALCON PUNCH the finish line!"
  },
  {
    id: 60, title: "Kirby's Return to Dream Land Deluxe", platform: "Nintendo Switch", genre: "Platformer",
    price: 2999, oldPrice: 3499, discount: 14, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a7z.jpg",
    message: "Poyo! Kirby inhales the competition and saves Dream Land once again!"
  },

  // --- PAGE 4 (61-80) ---
  {
    id: 61, title: "Hades II", platform: "PC", genre: "RPG",
    price: 1999, oldPrice: 2499, discount: 20, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1q.jpg",
    message: "Melinoë rises from the Underworld! The Titan of Time will fall!"
  },
  {
    id: 62, title: "Black Myth: Wukong", platform: "PS5", genre: "Action",
    price: 4499, oldPrice: 5499, discount: 18, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1r.jpg",
    message: "The Destined One awakens! Wukong's legend echoes through the heavens!"
  },
  {
    id: 63, title: "Assassin's Creed Shadows", platform: "PS5", genre: "Action",
    price: 4999, oldPrice: 5999, discount: 17, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1s.jpg",
    message: "Feudal Japan awaits, shinobi! The blade of the Assassins cuts through shadow!"
  },
  {
    id: 64, title: "Silent Hill 2 Remake", platform: "PS5", genre: "Horror",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1t.jpg",
    message: "There was a hole here. It's gone now. Silent Hill calls you, James!"
  },
  {
    id: 65, title: "Warhammer 40K: Space Marine 2", platform: "PS5", genre: "Action",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1u.jpg",
    message: "For the Emperor! Titus returns to purge the galaxy of xenos scum!"
  },
  {
    id: 66, title: "Concord", platform: "PS5", genre: "FPS",
    price: 999, oldPrice: 2999, discount: 67, rating: 3.2, stars: 3,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "The Freegunners are assembled! Even the rarest gems find their moment!"
  },
  {
    id: 67, title: "Stellar Blade", platform: "PS5", genre: "Action",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1v.jpg",
    message: "Eve descends from the sky! Naytibas beware — the Airborne Squad strikes!"
  },
  {
    id: 68, title: "Hellblade II: Senua's Saga", platform: "Xbox Series X", genre: "Action",
    price: 2499, oldPrice: 2999, discount: 17, rating: 4.6, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1w.jpg",
    message: "The darkness cannot silence Senua. Her saga continues — louder than ever!"
  },
  {
    id: 69, title: "Indiana Jones: Great Circle", platform: "Xbox Series X", genre: "Adventure",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1x.jpg",
    message: "Fortune and glory! Dr. Jones cracks his whip and unravels ancient mysteries!"
  },
  {
    id: 70, title: "Avowed", platform: "Xbox Series X", genre: "RPG",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1y.jpg",
    message: "The Living Lands reveal their ancient secrets! Your choices echo in eternity!"
  },
  {
    id: 71, title: "Resident Evil Village: Gold Edition", platform: "PS5", genre: "Horror",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4l4e.jpg",
    message: "Welcome to the village, Mr. Winters! Lady Dimitrescu awaits your arrival!"
  },
  {
    id: 72, title: "Kena: Bridge of Spirits", platform: "PS5", genre: "Action",
    price: 1999, oldPrice: 2999, discount: 33, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gnj.jpg",
    message: "The Rot are with you, Kena! Guide lost spirits to their rest in beauty!"
  },
  {
    id: 73, title: "Sackboy: A Big Adventure", platform: "PS5", genre: "Platformer",
    price: 1999, oldPrice: 3499, discount: 43, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gni.jpg",
    message: "Stitch, craft, bounce! Sackboy's colorful adventure is pure platforming joy!"
  },
  {
    id: 74, title: "Ghostbusters: Spirits Unleashed", platform: "PS5", genre: "Action",
    price: 1499, oldPrice: 2999, discount: 50, rating: 4.1, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xey.jpg",
    message: "Who ya gonna call? Your proton pack is charged and ready for ghost busting!"
  },
  {
    id: 75, title: "Sonic Frontiers", platform: "PS5", genre: "Platformer",
    price: 1999, oldPrice: 3999, discount: 50, rating: 4.2, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a80.jpg",
    message: "Gotta go fast! Sonic explores the Starfall Islands at the speed of sound!"
  },
  {
    id: 76, title: "Crash Bandicoot 4: It's About Time", platform: "PS4", genre: "Platformer",
    price: 1499, oldPrice: 2999, discount: 50, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gnh.jpg",
    message: "Whoa! Crash and Coco are back to smash crates across all of time!"
  },
  {
    id: 77, title: "Nioh 2: Complete Edition", platform: "PS5", genre: "Action",
    price: 1999, oldPrice: 3499, discount: 43, rating: 4.7, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gng.jpg",
    message: "Half-yokai warrior, embrace your dark gift! The Sengoku era bows before you!"
  },
  {
    id: 78, title: "Observer: System Redux", platform: "PS5", genre: "Adventure",
    price: 1299, oldPrice: 1999, discount: 35, rating: 4.2, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gne.jpg",
    message: "Neural Detective Daniel Lazarski dives into the minds of the dead!"
  },
  {
    id: 79, title: "Farming Simulator 25", platform: "PS5", genre: "Strategy",
    price: 2999, oldPrice: 3499, discount: 14, rating: 4.3, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l1z.jpg",
    message: "Harvest season is here! Build your farming empire one field at a time!"
  },
  {
    id: 80, title: "EA Sports WRC", platform: "PS5", genre: "Racing",
    price: 3499, oldPrice: 4499, discount: 22, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l20.jpg",
    message: "Rally glory awaits! Conquer every stage, every surface, every condition!"
  },

  // --- PAGE 5 (81-100) ---
  {
    id: 81, title: "Ghost of Yōtei", platform: "PS5", genre: "Action",
    price: 4999, oldPrice: 5999, discount: 17, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "A new Ghost rides the northern winds of Ezo! Legends are reborn in snow!"
  },
  {
    id: 82, title: "Monster Hunter Wilds", platform: "PS5", genre: "Action",
    price: 4499, oldPrice: 5499, discount: 18, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l21.jpg",
    message: "The Forbidden Lands roar with ancient monsters. The hunt of a lifetime begins!"
  },
  {
    id: 83, title: "Mafia: The Old Country", platform: "PS5", genre: "Action",
    price: 3999, oldPrice: 4999, discount: 20, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "Welcome to Sicily, young blood. The Cosa Nostra never forgets loyalty!"
  },
  {
    id: 84, title: "Dying Light 2: Reloaded Edition", platform: "PS5", genre: "Action",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4j2u.jpg",
    message: "Parkour through the infected city! Every choice reshapes the fallen world!"
  },
  {
    id: 85, title: "The Quarry", platform: "PS5", genre: "Horror",
    price: 1799, oldPrice: 3499, discount: 49, rating: 4.3, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a81.jpg",
    message: "Every choice could be your last night at Hackett's Quarry. Who survives?"
  },
  {
    id: 86, title: "Metal Gear Solid Δ: Snake Eater", platform: "PS5", genre: "Action",
    price: 4999, oldPrice: 5999, discount: 17, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "Snake eats the jungle and the Cold War trembles! Naked Snake, reporting!"
  },
  {
    id: 87, title: "Dragon Age: The Veilguard", platform: "PS5", genre: "RPG",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.3, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l22.jpg",
    message: "The Veil tears open! Rook and the companions face the ancient elven gods!"
  },
  {
    id: 88, title: "Tekken 8: Ultimate Edition", platform: "PS5", genre: "Fighting",
    price: 4999, oldPrice: 5999, discount: 17, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6rtv.jpg",
    message: "Ultimate warrior! Every character DLC, every style — your mastery is complete!"
  },
  {
    id: 89, title: "Astro Bot", platform: "PS5", genre: "Platformer",
    price: 3999, oldPrice: 4499, discount: 11, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l23.jpg",
    message: "BEEP BOOP! Astro Bot explores the PS5 galaxy in pure platforming perfection!"
  },
  {
    id: 90, title: "Until Dawn Remake", platform: "PS5", genre: "Horror",
    price: 2999, oldPrice: 3999, discount: 25, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l24.jpg",
    message: "The Butterfly Effect reshapes every fate. Who will survive Until Dawn?"
  },
  {
    id: 91, title: "Borderlands 4", platform: "PS5", genre: "FPS",
    price: 4499, oldPrice: 5499, discount: 18, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hp4.jpg",
    message: "More guns than any sane person could need! Pandora's loot machine is back!"
  },
  {
    id: 92, title: "Cyberpunk 2077: Phantom Liberty", platform: "PS5", genre: "RPG",
    price: 1999, oldPrice: 2999, discount: 33, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l25.jpg",
    message: "Dogtown's dirty streets hold dark secrets, V. Idris Elba awaits your call!"
  },
  {
    id: 93, title: "Callisto Protocol", platform: "PS5", genre: "Horror",
    price: 1499, oldPrice: 3999, discount: 63, rating: 4.0, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a82.jpg",
    message: "Black Iron Prison has no survivors — yet. Jacob Lee will prove them wrong!"
  },
  {
    id: 94, title: "Scarlet Nexus", platform: "PS5", genre: "Action",
    price: 1499, oldPrice: 3499, discount: 57, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2rb3.jpg",
    message: "Psychokinesis power activated! Yuito and Kasane unravel the world's dark truth!"
  },
  {
    id: 95, title: "Deathloop", platform: "PS5", genre: "FPS",
    price: 1999, oldPrice: 3999, discount: 50, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2rb4.jpg",
    message: "Break the loop, Colt! Time is on your side — and then it's not!"
  },
  {
    id: 96, title: "Kunitsu-Gami: Path of the Goddess", platform: "PS5", genre: "Action",
    price: 2499, oldPrice: 2999, discount: 17, rating: 4.5, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l26.jpg",
    message: "Protect the Maiden through sacred ritual and mystical combat — beautiful chaos!"
  },
  {
    id: 97, title: "Forza Motorsport", platform: "Xbox Series X", genre: "Racing",
    price: 3499, oldPrice: 4999, discount: 30, rating: 4.4, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l27.jpg",
    message: "The track is yours! Build the perfect car and dominate every circuit!"
  },
  {
    id: 98, title: "Cities: Skylines II", platform: "Xbox Series X", genre: "Strategy",
    price: 2999, oldPrice: 3999, discount: 25, rating: 4.2, stars: 4,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l28.jpg",
    message: "Mayor, your city awaits! Build, zone, and grow a metropolis from scratch!"
  },
  {
    id: 99, title: "Persona 5 Royal", platform: "Multi-Platform", genre: "RPG",
    price: 2499, oldPrice: 3999, discount: 38, rating: 4.9, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5a83.jpg",
    message: "Thou shalt call upon the name of your Persona! Steal the corrupted hearts!"
  },
  {
    id: 100, title: "Elden Ring: Shadow of the Erdtree", platform: "PS5", genre: "RPG",
    price: 2499, oldPrice: 2999, discount: 17, rating: 4.8, stars: 5,
    img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co6l29.jpg",
    message: "Into the Land of Shadow, Tarnished! Miquella's realm holds untold power!"
  }
];

// =====================
// STATE
// =====================
let cart = JSON.parse(localStorage.getItem('zoroCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('zoroWish')) || [];
let currentPage = 1;
let filteredGames = [...GAMES];
const GAMES_PER_PAGE = 20;

// =====================
// LOADER
// =====================
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('fade-out');
    setTimeout(() => {
      document.getElementById('loader').style.display = 'none';
      animateStats();
    }, 600);
  }, 2200);
});

// =====================
// PARTICLES
// =====================
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const icons = ['⬡', '●', '◆', '▲', '★'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.1;
      this.color = ['#00d4ff','#b44fff','#ff2d55','#0ff','#39ff14'][Math.floor(Math.random()*5)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// =====================
// CURSOR
// =====================
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

(function trailLoop() {
  tx += (mx - tx) * 0.18;
  ty += (my - ty) * 0.18;
  trail.style.left = tx + 'px';
  trail.style.top = ty + 'px';
  requestAnimationFrame(trailLoop);
})();

document.addEventListener('mousedown', () => { cursor.style.transform = 'translate(-50%,-50%) scale(0.7)'; });
document.addEventListener('mouseup', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });

// =====================
// NAVIGATION
// =====================
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('[data-page="' + page + '"]').forEach(l => l.classList.add('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'library') renderLibrary();
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();

  // close mobile nav
  document.getElementById('navLinks').classList.remove('open');
}

function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

// =====================
// THEME TOGGLE
// =====================
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const icon = document.getElementById('themeToggle').querySelector('i');
  icon.className = document.body.classList.contains('light-mode') ? 'fas fa-sun' : 'fas fa-moon';
  showToast('Theme changed!', 'fas fa-palette');
});

// =====================
// BACK TO TOP
// =====================
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  btn.classList.toggle('show', window.scrollY > 300);
});
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// =====================
// TOAST NOTIFICATIONS
// =====================
function showToast(msg, icon = 'fas fa-info-circle', type = '') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = `<i class="${icon}"></i><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// =====================
// STARS RENDERER
// =====================
function renderStars(rating, count) {
  const full = Math.floor(count);
  const half = rating % 1 >= 0.5 && count < 5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '<i class="fas fa-star"></i>';
  if (half) s += '<i class="fas fa-star-half-alt"></i>';
  return s;
}

// =====================
// GAME CARD TEMPLATE
// =====================
function gameCard(g) {
  const wishlisted = wishlist.includes(g.id);
  const discountBadge = g.discount > 0 ? `<div class="discount-badge">-${g.discount}%</div>` : '';
  const oldPriceHtml = g.discount > 0 ? `<span class="game-old-price">₹${g.oldPrice.toLocaleString()}</span>` : '';
  const stars = renderStars(g.rating, g.stars);

  return `
  <div class="game-card" id="card-${g.id}">
    <div class="game-cover-wrap">
      <img src="${g.img}" alt="${g.title}" loading="lazy"
           onerror="this.src='https://via.placeholder.com/300x400/0a0a20/00d4ff?text=${encodeURIComponent(g.title)}'"/>
      ${discountBadge}
      <button class="wishlist-btn ${wishlisted ? 'active' : ''}" onclick="toggleWishlist(${g.id}, this)" title="Wishlist">
        <i class="${wishlisted ? 'fas' : 'far'} fa-heart"></i>
      </button>
      <div class="card-overlay">
        <div class="overlay-btns">
          <button class="btn-add-overlay" onclick="addToCart(${g.id})"><i class="fas fa-cart-plus"></i> Add</button>
          <button class="btn-buy-overlay" onclick="buyNow(${g.id})"><i class="fas fa-bolt"></i> Buy Now</button>
        </div>
      </div>
    </div>
    <div class="game-info">
      <div class="game-platform"><i class="fas fa-gamepad"></i> ${g.platform}</div>
      <div class="game-title">${g.title}</div>
      <div class="game-genre">${g.genre}</div>
      <div class="game-stars">${stars}<span>(${g.rating})</span></div>
      <div class="game-price-row">
        <span class="game-price">₹${g.price.toLocaleString()}</span>
        ${oldPriceHtml}
      </div>
    </div>
    <div class="card-btns">
      <button class="btn-cart" onclick="addToCart(${g.id})"><i class="fas fa-cart-plus"></i> Cart</button>
      <button class="btn-buy" onclick="buyNow(${g.id})"><i class="fas fa-bolt"></i> Buy Now</button>
    </div>
  </div>`;
}

// =====================
// FEATURED GAMES (Home)
// =====================
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = GAMES.slice(0, 8).map(gameCard).join('');
}
renderFeatured();

// =====================
// LIBRARY RENDER
// =====================
function renderLibrary() {
  applyFilters();
}

function applyFilters() {
  const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const platform = document.getElementById('filterPlatform')?.value || '';
  const genre = document.getElementById('filterGenre')?.value || '';
  const sort = document.getElementById('sortBy')?.value || '';

  filteredGames = GAMES.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search) || g.genre.toLowerCase().includes(search);
    const matchPlatform = !platform || g.platform === platform;
    const matchGenre = !genre || g.genre === genre;
    return matchSearch && matchPlatform && matchGenre;
  });

  if (sort === 'price-asc') filteredGames.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filteredGames.sort((a, b) => b.price - a.price);
  else if (sort === 'rating-desc') filteredGames.sort((a, b) => b.rating - a.rating);
  else if (sort === 'name-asc') filteredGames.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === 'discount-desc') filteredGames.sort((a, b) => b.discount - a.discount);

  currentPage = 1;
  renderPage();
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('filterPlatform').value = '';
  document.getElementById('filterGenre').value = '';
  document.getElementById('sortBy').value = '';
  filteredGames = [...GAMES];
  currentPage = 1;
  renderPage();
}

function renderPage() {
  const grid = document.getElementById('libraryGrid');
  const noResults = document.getElementById('noResults');
  const pagination = document.getElementById('pagination');

  if (!grid) return;

  if (filteredGames.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    pagination.style.display = 'none';
    return;
  }

  noResults.style.display = 'none';
  pagination.style.display = 'flex';

  const start = (currentPage - 1) * GAMES_PER_PAGE;
  const pageGames = filteredGames.slice(start, start + GAMES_PER_PAGE);

  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';
  grid.innerHTML = pageGames.map(gameCard).join('');

  setTimeout(() => {
    grid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 30);

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredGames.length / GAMES_PER_PAGE);
  const pgNumbers = document.getElementById('pgNumbers');
  pgNumbers.innerHTML = '';

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'pg-num' + (i === currentPage ? ' active' : '');
    btn.textContent = i;
    btn.onclick = () => goToPage(i);
    pgNumbers.appendChild(btn);
  }

  document.getElementById('prevBtn').disabled = currentPage === 1;
  document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

function changePage(dir) {
  const totalPages = Math.ceil(filteredGames.length / GAMES_PER_PAGE);
  currentPage = Math.max(1, Math.min(totalPages, currentPage + dir));
  renderPage();
  document.querySelector('.library-header')?.scrollIntoView({ behavior: 'smooth' });
}

function goToPage(n) {
  currentPage = n;
  renderPage();
  document.querySelector('.library-header')?.scrollIntoView({ behavior: 'smooth' });
}

// =====================
// CART LOGIC
// =====================
function saveCart() {
  localStorage.setItem('zoroCart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartBadge2').textContent = count;
}
updateCartBadge();

function addToCart(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
    showToast(`+1 ${game.title}`, 'fas fa-cart-plus');
  } else {
    cart.push({ id: game.id, title: game.title, platform: game.platform, price: game.price, img: game.img, qty: 1 });
    showToast(`${game.title} added to cart!`, 'fas fa-cart-plus', 'success');
  }
  saveCart();
  // Animate cart badge
  const badge = document.getElementById('cartBadge2');
  badge.style.transform = 'scale(1.6)';
  setTimeout(() => badge.style.transform = 'scale(1)', 250);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function changeQty(id, dir) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += dir;
  if (item.qty <= 0) return removeFromCart(id);
  saveCart();
  renderCart();
}

function clearCart() {
  if (!cart.length) return;
  cart = [];
  saveCart();
  renderCart();
  showToast('Cart cleared!', 'fas fa-trash', 'error');
}

function renderCart() {
  const list = document.getElementById('cartItemsList');
  const empty = document.getElementById('emptyCart');
  const layout = document.querySelector('.cart-layout');

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    layout.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  layout.style.display = 'grid';

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.title}"
           onerror="this.src='https://via.placeholder.com/70x90/0a0a20/00d4ff?text=Game'"/>
      <div class="cart-item-details">
        <div class="cart-item-platform"><i class="fas fa-gamepad"></i> ${item.platform}</div>
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">
        <i class="fas fa-times"></i>
      </button>
    </div>`).join('');

  updateCartTotals();
}

function updateCartTotals() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const fmt = n => '₹' + n.toLocaleString();
  const setEl = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  setEl('cartSubtotal', fmt(subtotal));
  setEl('cartTax', fmt(tax));
  setEl('cartTotal', fmt(total));
}

// =====================
// WISHLIST
// =====================
function toggleWishlist(id, btn) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="far fa-heart"></i>';
    showToast(`Removed from wishlist`, 'fas fa-heart-broken', 'error');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast(`${game.title} wishlisted!`, 'fas fa-heart', 'wish');
  }
  localStorage.setItem('zoroWish', JSON.stringify(wishlist));
}

// =====================
// BUY NOW
// =====================
function buyNow(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;

  document.getElementById('modalGameTitle').textContent = game.title + ' — ₹' + game.price.toLocaleString();
  document.getElementById('modalMessage').textContent = game.message;
  document.getElementById('buyModal').classList.add('show');

  startConfetti('confettiCanvas');
  playSuccessSound();
}

function closeBuyModal(e) {
  if (e && e.target !== document.getElementById('buyModal')) return;
  document.getElementById('buyModal').classList.remove('show');
  stopConfetti('confettiCanvas');
}

function closeBuyModalBtn() {
  document.getElementById('buyModal').classList.remove('show');
  stopConfetti('confettiCanvas');
}

// =====================
// CHECKOUT
// =====================
function renderCheckout() {
  const itemsEl = document.getElementById('checkoutItems');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p style="color:var(--text-secondary);text-align:center;padding:1rem">Your cart is empty</p>';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.img}" alt="${item.title}"
           onerror="this.src='https://via.placeholder.com/45x58/0a0a20/00d4ff?text=Game'"/>
      <div class="checkout-item-info">
        <p>${item.title}</p>
        <small>${item.platform} × ${item.qty}</small>
      </div>
      <span class="checkout-item-price">₹${(item.price * item.qty).toLocaleString()}</span>
    </div>`).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;
  const fmt = n => '₹' + n.toLocaleString();
  document.getElementById('coSubtotal').textContent = fmt(subtotal);
  document.getElementById('coTax').textContent = fmt(tax);
  document.getElementById('coTotal').textContent = fmt(total);

  // Payment method toggle
  document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const cd = document.getElementById('cardDetails');
      if (cd) cd.style.display = (radio.value === 'credit' || radio.value === 'debit') ? 'grid' : 'none';
    });
  });
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function validateCheckout() {
  let valid = true;
  const fields = [
    { id: 'cName', err: 'errName', msg: 'Full name is required' },
    { id: 'cEmail', err: 'errEmail', msg: 'Valid email is required', email: true },
    { id: 'cPhone', err: 'errPhone', msg: 'Phone number is required' },
    { id: 'cAddress', err: 'errAddress', msg: 'Address is required' },
  ];
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const err = document.getElementById(f.err);
    if (!el || !err) return;
    const val = el.value.trim();
    if (!val || (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))) {
      err.textContent = f.msg;
      el.style.borderColor = 'var(--neon-red)';
      valid = false;
    } else {
      err.textContent = '';
      el.style.borderColor = '';
    }
  });
  return valid;
}

function placeOrder() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'fas fa-exclamation-circle', 'error');
    return;
  }
  if (!validateCheckout()) {
    showToast('Please fill all required fields', 'fas fa-exclamation-circle', 'error');
    return;
  }

  const orderId = 'ZG-' + Date.now().toString(36).toUpperCase();
  const delivery = new Date(Date.now() + 5 * 86400000).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  document.getElementById('orderId').textContent = orderId;
  document.getElementById('deliveryDate').textContent = delivery;
  document.getElementById('orderModal').classList.add('show');

  startConfetti('confettiCanvas2');
  playSuccessSound();
  cart = [];
  saveCart();
}

function closeOrderModal(e) {
  if (e && e.target !== document.getElementById('orderModal')) return;
  document.getElementById('orderModal').classList.remove('show');
  stopConfetti('confettiCanvas2');
}

// =====================
// CONFETTI
// =====================
const confettiAnimations = {};

function startConfetti(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const colors = ['#00d4ff','#b44fff','#ff2d55','#0ff','#39ff14','#ffd700','#ff6b6b','#4ecdc4'];
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 8 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedX: (Math.random() - 0.5) * 4,
    speedY: Math.random() * 4 + 2,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
    shape: Math.random() > 0.5 ? 'rect' : 'circle'
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.85;
      if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
      else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    });
    confettiAnimations[canvasId] = requestAnimationFrame(draw);
  }
  draw();
}

function stopConfetti(canvasId) {
  if (confettiAnimations[canvasId]) {
    cancelAnimationFrame(confettiAnimations[canvasId]);
    delete confettiAnimations[canvasId];
    const canvas = document.getElementById(canvasId);
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }
}

// =====================
// SUCCESS SOUND
// =====================
function playSuccessSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + i * 0.1 + 0.02);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + i * 0.1 + 0.25);
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + i * 0.1 + 0.3);
    });
  } catch (e) { /* Audio not supported */ }
}

// =====================
// STAT COUNTER ANIMATION
// =====================
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// =====================
// PAYMENT METHOD CARD SHOW/HIDE
// =====================
document.addEventListener('change', e => {
  if (e.target.name === 'payment') {
    const cd = document.getElementById('cardDetails');
    if (cd) {
      cd.style.display = (e.target.value === 'credit' || e.target.value === 'debit') ? 'grid' : 'none';
    }
  }
});

// =====================
// CARD NUMBER FORMATTER
// =====================
window.formatCard = function(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
};

// =====================
// SCROLL REVEAL (light)
// =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// =====================
// INIT
// =====================
console.log('%c🎮 ZORO GAMING LOADED!', 'color:#00d4ff;font-family:monospace;font-size:1.5rem;font-weight:bold;text-shadow:0 0 10px #00d4ff');
