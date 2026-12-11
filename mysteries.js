// CLUE CLUB — ALL GAMES AND MYSTERIES
// =====================================================
// HOW TO ADD A MYSTERY:
//   find the game below, copy one { answer, accepted, clues } block,
//   paste it into the same list and change the texts.
//   - "accepted": every way of writing the answer, in small letters
//   - "level": "easy", "medium" or "hard"
//   - "clues": exactly 6, from the hardest to the easiest
//
// HOW TO ADD A NEW GAME:
//   copy a whole game block (from its name to its closing },)
//   and change the name, icon, color, texts and mysteries.
//   The game card appears on the website automatically!
// =====================================================

const games = {

    // ---------- 01 / POP CULTURE ----------

    "Pop Culture": {
        icon: "🎬",
        color: "#f5b2d5",
        tagline: "Music superstars from every era and corner of the world.",
        question: "Who am I?",
        description: "Guess the mystery artist using six clues.",
        placeholder: "Who do you think it is?",

        mysteries: [
            {
                answer: "The Weeknd",
                level: "hard",
                accepted: ["the weeknd", "weeknd", "abel tesfaye"],
                clues: [
                    "I was born in Toronto in 1990 to parents who emigrated from Ethiopia.",
                    "I first got noticed by anonymously posting songs on YouTube in 2010.",
                    "My three 2011 mixtapes were later released together as Trilogy.",
                    "My album Starboy featured the French duo Daft Punk on its title track.",
                    "I headlined the Super Bowl halftime show in 2021.",
                    "My 2019 single Blinding Lights became one of the biggest hits ever."
                ]
            },

            {
                answer: "Taylor Swift",
                level: "easy",
                accepted: ["taylor swift", "swift"],
                clues: [
                    "I was born in Pennsylvania in 1989 and grew up on a Christmas tree farm.",
                    "I moved to Nashville as a teenager to chase a career in country music.",
                    "My 2006 debut single was named after country star Tim McGraw.",
                    "Later I switched to pop and re-recorded my early albums to own my music.",
                    "One of my albums is named after the year I was born.",
                    "My hits include Love Story, Shake It Off and Anti-Hero."
                ]
            },

            {
                answer: "Billie Eilish",
                level: "medium",
                accepted: ["billie eilish", "billie", "eilish"],
                clues: [
                    "I was born in Los Angeles in 2001 and was homeschooled.",
                    "My song Ocean Eyes went viral on SoundCloud in 2015.",
                    "My older brother FINNEAS produces and co-writes my music with me.",
                    "In 2020 I won all four main Grammy categories in a single night.",
                    "I sang the theme for the James Bond film No Time to Die.",
                    "My breakout hit was bad guy, and I wrote What Was I Made For? for Barbie."
                ]
            },

            {
                answer: "Drake",
                level: "medium",
                accepted: ["drake", "aubrey graham", "drizzy"],
                clues: [
                    "I was born in Toronto in 1986.",
                    "Before music, I acted in the Canadian teen drama Degrassi: The Next Generation.",
                    "I signed to Lil Wayne's label Young Money.",
                    "I popularised 'The 6ix' as a nickname for my hometown.",
                    "My hits include Hotline Bling, God's Plan and One Dance.",
                    "My one-word stage name is also the word for a male duck."
                ]
            },

            {
                answer: "Rihanna",
                level: "easy",
                accepted: ["rihanna", "robyn rihanna fenty", "robyn fenty", "riri"],
                clues: [
                    "I was born in 1988 on a Caribbean island.",
                    "As a teenager I was discovered by American producer Evan Rogers.",
                    "My first hit single was Pon de Replay in 2005.",
                    "In 2017 I launched a makeup brand famous for its 40 foundation shades.",
                    "In 2021 I was officially named a National Hero of Barbados.",
                    "My hits include Umbrella, Diamonds and We Found Love."
                ]
            },

            {
                answer: "Michael Jackson",
                level: "easy",
                accepted: ["michael jackson", "jackson", "mj"],
                clues: [
                    "I was born in Gary, Indiana, in 1958, the eighth of ten children.",
                    "I started performing as a child in a group with my brothers.",
                    "I first showed off the moonwalk on TV in 1983.",
                    "My 1982 album is widely called the best-selling album of all time.",
                    "I am known around the world as the King of Pop.",
                    "My hits include Thriller, Billie Jean and Beat It."
                ]
            },

            {
                answer: "Beyoncé",
                level: "medium",
                accepted: ["beyonce", "beyonce knowles", "queen bey"],
                clues: [
                    "I was born in Houston, Texas, in 1981.",
                    "I first found fame in a girl group in the late 1990s.",
                    "Early in my solo career I performed as an alter ego called Sasha Fierce.",
                    "My 2016 visual album Lemonade came out with a full-length film.",
                    "I am married to the rapper and music mogul Jay-Z.",
                    "My hits include Crazy in Love, Single Ladies and Halo."
                ]
            },

            {
                answer: "BTS",
                level: "medium",
                accepted: ["bts", "bangtan boys", "bangtan sonyeondan", "bangtan"],
                clues: [
                    "We are a seven-member music group.",
                    "We debuted in Seoul in 2013 under Big Hit Entertainment.",
                    "We gave a speech at the United Nations in 2018.",
                    "Our fans are known as ARMY.",
                    "Our English-language single Dynamite topped the US Billboard Hot 100 in 2020.",
                    "We are the K-pop boy band behind Butter, Dynamite and Boy With Luv."
                ]
            },

            {
                answer: "BLACKPINK",
                level: "medium",
                accepted: ["blackpink", "black pink"],
                clues: [
                    "We are a four-member girl group.",
                    "We debuted in South Korea in 2016 under YG Entertainment.",
                    "In 2019 we became the first K-pop girl group to perform at Coachella.",
                    "Our fans are called BLINKs.",
                    "Our hits include DDU-DU DDU-DU, Kill This Love and How You Like That.",
                    "Our members are Jisoo, Jennie, Rosé and Lisa."
                ]
            },

            {
                answer: "Shakira",
                level: "easy",
                accepted: ["shakira", "shakira mebarak"],
                clues: [
                    "I was born in 1977 in a coastal city in South America.",
                    "My father's family has Lebanese roots, which inspired my belly dancing.",
                    "My first big English-language album was Laundry Service in 2001.",
                    "I co-headlined the 2020 Super Bowl halftime show with Jennifer Lopez.",
                    "I sang Waka Waka, the official song of the 2010 FIFA World Cup.",
                    "I'm the Colombian star behind Hips Don't Lie and Whenever, Wherever."
                ]
            },

            {
                answer: "Bad Bunny",
                level: "hard",
                accepted: ["bad bunny", "benito antonio martinez ocasio", "benito martinez"],
                clues: [
                    "I was born in Puerto Rico in 1994.",
                    "I bagged groceries at a supermarket while uploading songs to SoundCloud.",
                    "I sing mostly in Spanish and am a leading star of Latin trap and reggaeton.",
                    "I have even competed in WWE wrestling matches.",
                    "My 2022 album Un Verano Sin Ti was a massive worldwide hit.",
                    "I featured with Cardi B and J Balvin on the 2018 hit I Like It."
                ]
            },

            {
                answer: "Bob Marley",
                level: "hard",
                accepted: ["bob marley", "marley", "robert nesta marley"],
                clues: [
                    "I was born in 1945 in the small Jamaican village of Nine Mile.",
                    "As a teenager in Kingston I formed a group called The Wailers.",
                    "In 1978 I headlined the One Love Peace Concert to ease political tensions.",
                    "Time magazine named my 1977 album Exodus the album of the century.",
                    "I am the most famous ambassador of reggae music.",
                    "My songs include No Woman, No Cry, One Love and Three Little Birds."
                ]
            },

            {
                answer: "Elvis Presley",
                level: "hard",
                accepted: ["elvis presley", "elvis", "presley"],
                clues: [
                    "I was born in Tupelo, Mississippi, in 1935.",
                    "I recorded my first songs at Sun Records in Memphis.",
                    "I served in the US Army in Germany from 1958 to 1960.",
                    "My Memphis mansion, Graceland, is now a famous museum.",
                    "My hip-shaking dance moves shocked TV audiences in the 1950s.",
                    "I'm the King of Rock and Roll, famous for Hound Dog and Jailhouse Rock."
                ]
            },

            {
                answer: "The Beatles",
                level: "easy",
                accepted: ["the beatles", "beatles"],
                clues: [
                    "We were a four-member band formed in Liverpool in 1960.",
                    "We built our early reputation playing clubs in Hamburg, Germany.",
                    "Our 1964 appearance on The Ed Sullivan Show caused a craze in America.",
                    "Our last public performance was on a London rooftop in 1969.",
                    "One album cover shows us walking across a zebra crossing on Abbey Road.",
                    "Our members were John, Paul, George and Ringo."
                ]
            },

            {
                answer: "Queen",
                level: "hard",
                accepted: ["queen"],
                clues: [
                    "We were a British rock band formed in London in 1970.",
                    "Our guitarist built his own guitar with his dad and later earned a PhD in astrophysics.",
                    "Our 1985 Live Aid set at Wembley is often called the greatest live show ever.",
                    "Our six-minute 1975 single mixes a ballad, opera and hard rock.",
                    "A 2018 biopic about our lead singer won Rami Malek an Oscar.",
                    "Our frontman was Freddie Mercury, and we sang We Will Rock You."
                ]
            },

            {
                answer: "Adele",
                level: "medium",
                accepted: ["adele", "adele adkins"],
                clues: [
                    "I was born in Tottenham, London, in 1988.",
                    "I studied at the BRIT School, a performing arts school in London.",
                    "My albums are named after the age I was when I made them.",
                    "My album 21 became one of the best-selling albums of the 21st century.",
                    "I won an Oscar for the theme song of the James Bond film Skyfall.",
                    "My hits include Rolling in the Deep, Someone Like You and Hello."
                ]
            },

            {
                answer: "Ed Sheeran",
                level: "easy",
                accepted: ["ed sheeran", "sheeran", "edward sheeran"],
                clues: [
                    "I was born in 1991 and grew up in Suffolk, England.",
                    "I often perform completely alone, using just a guitar and a loop pedal.",
                    "Many of my album titles are mathematical symbols.",
                    "I made a cameo appearance in Game of Thrones in 2017.",
                    "I'm a red-haired English singer-songwriter.",
                    "My hits include Shape of You, Perfect and Thinking Out Loud."
                ]
            },

            {
                answer: "Bruno Mars",
                level: "easy",
                accepted: ["bruno mars", "peter hernandez", "peter gene hernandez"],
                clues: [
                    "I was born in Honolulu, Hawaii, in 1985.",
                    "As a little boy I performed as an Elvis impersonator.",
                    "I sang the hooks on B.o.B's Nothin' on You and Travie McCoy's Billionaire.",
                    "I headlined the Super Bowl halftime show in 2014.",
                    "I formed the duo Silk Sonic with Anderson .Paak.",
                    "My hits include Just the Way You Are, Uptown Funk and 24K Magic."
                ]
            },

            {
                answer: "Eminem",
                level: "medium",
                accepted: ["eminem", "marshall mathers", "slim shady"],
                clues: [
                    "I was born in Missouri in 1972 but grew up mostly in Detroit.",
                    "I was signed by Dr. Dre in the late 1990s.",
                    "I starred in the 2002 film 8 Mile, loosely based on my life.",
                    "Lose Yourself was the first rap song to win the Oscar for Best Original Song.",
                    "I'm known for super-fast, complex rhymes and an alter ego with bleached hair.",
                    "I'm the Detroit rapper famous for the songs Stan, Without Me and Mockingbird."
                ]
            },

            {
                answer: "ABBA",
                level: "hard",
                accepted: ["abba"],
                clues: [
                    "We were a pop group from Stockholm, formed in the early 1970s.",
                    "We won the Eurovision Song Contest in 1974.",
                    "Our songs inspired a hit stage musical and two films.",
                    "In 2022 digital avatars of us began starring in a concert show in London.",
                    "Our band name is made from the first letters of our four first names.",
                    "Our hits include Dancing Queen, Waterloo and Mamma Mia."
                ]
            }
        ]
    },

    // ---------- 02 / BRAND DETECTIVE ----------

    "Brand Detective": {
        icon: "👜",
        color: "#b5c7fa",
        tagline: "Recognize the brands behind the biggest names.",
        question: "Which brand am I?",
        description: "Guess the mystery brand using six clues.",
        placeholder: "Which brand is it?",

        mysteries: [
            {
                answer: "Nike",
                level: "easy",
                accepted: ["nike", "nike inc"],
                clues: [
                    "I am one of the biggest sportswear brands in the world.",
                    "I was founded in the USA in the 1960s and my home is in Oregon.",
                    "Michael Jordan has his own famous line of shoes with me.",
                    "I am named after the Greek goddess of victory.",
                    "My logo is a simple curved tick called the Swoosh.",
                    "My slogan is 'Just Do It'."
                ]
            },

            {
                answer: "Apple",
                level: "easy",
                accepted: ["apple", "apple inc"],
                clues: [
                    "I am a technology company from California.",
                    "I was founded in a garage in 1976.",
                    "Steve Jobs and Steve Wozniak were two of my founders.",
                    "My computers are called Macs and my laptops are called MacBooks.",
                    "I created the iPhone and the iPad.",
                    "My logo is a fruit with a bite taken out of it."
                ]
            },

            {
                answer: "Starbucks",
                level: "medium",
                accepted: ["starbucks", "starbucks coffee"],
                clues: [
                    "You can find me in almost every big city.",
                    "I opened my first store in Seattle in 1971.",
                    "My name comes from a character in the novel Moby-Dick.",
                    "I am famous for my Frappuccino and my Pumpkin Spice Latte.",
                    "My logo is a green two-tailed siren with long hair.",
                    "Baristas often write your name on my coffee cups."
                ]
            },

            {
                answer: "McDonald's",
                level: "easy",
                accepted: ["mcdonald's", "mcdonalds", "mcdonald", "macdonalds", "mcd", "mcdo", "maccas"],
                clues: [
                    "I am one of the biggest restaurant chains in the world.",
                    "I was started by two brothers in California in 1940.",
                    "My mascot is a clown named Ronald.",
                    "My slogan is 'I'm lovin' it'.",
                    "My most famous burgers are the Big Mac and the Quarter Pounder.",
                    "My logo is the Golden Arches, a yellow letter M."
                ]
            },

            {
                answer: "Chanel",
                level: "hard",
                accepted: ["chanel"],
                clues: [
                    "I am a luxury fashion house from France.",
                    "I was founded more than 100 years ago in Paris.",
                    "I made the little black dress and the tweed jacket famous.",
                    "My most famous perfume is simply called No. 5.",
                    "My founder's nickname was Coco.",
                    "My logo is two interlocking letters C, back to back."
                ]
            },

            {
                answer: "Coca-Cola",
                level: "easy",
                accepted: ["coca-cola", "coca cola", "cocacola", "coke", "coca"],
                clues: [
                    "I was created by a pharmacist in Atlanta, USA, in 1886.",
                    "My exact recipe is one of the most famous secrets in business.",
                    "Santa Claus often appears in my Christmas adverts.",
                    "My classic glass bottle has a curvy shape.",
                    "My logo is red and white, written in flowing handwriting.",
                    "I am the world's most famous fizzy brown soft drink."
                ]
            },

            {
                answer: "IKEA",
                level: "hard",
                accepted: ["ikea"],
                clues: [
                    "I was founded in Sweden in 1943.",
                    "My name is made from my founder's initials and his home area.",
                    "My big blue and yellow stores are designed like a maze.",
                    "You usually have to assemble my products yourself with an Allen key.",
                    "My restaurants are famous for Swedish meatballs.",
                    "I am the world's best-known flat-pack furniture store."
                ]
            },

            {
                answer: "LEGO",
                level: "medium",
                accepted: ["lego", "legos", "lego group"],
                clues: [
                    "I am a family-owned company from Denmark.",
                    "My name comes from Danish words meaning 'play well'.",
                    "My products are made of colourful plastic.",
                    "I have theme parks, films and sets for Star Wars and Harry Potter.",
                    "My little yellow figures are called minifigures.",
                    "Stepping barefoot on my interlocking bricks really hurts!"
                ]
            },

            {
                answer: "Google",
                level: "easy",
                accepted: ["google", "google llc", "alphabet"],
                clues: [
                    "I was founded by two Stanford students in 1998.",
                    "My name comes from a mathematical term for a huge number.",
                    "I own YouTube and created the Android system.",
                    "My logo is written in blue, red, yellow and green letters.",
                    "My special logo drawings for holidays are called Doodles.",
                    "I am the world's most popular search engine."
                ]
            },

            {
                answer: "Samsung",
                level: "medium",
                accepted: ["samsung", "samsung electronics"],
                clues: [
                    "I started in 1938 as a small trading company.",
                    "My name means 'three stars' in Korean.",
                    "I am the largest company in South Korea.",
                    "I make TVs, fridges, washing machines and memory chips.",
                    "My smartphones are called Galaxy.",
                    "I am the main Android rival of Apple's iPhone."
                ]
            },

            {
                answer: "Disney",
                level: "medium",
                accepted: ["disney", "walt disney", "the walt disney company", "walt disney company"],
                clues: [
                    "I was founded in Hollywood in 1923 by two brothers.",
                    "I own Pixar, Marvel Studios and Lucasfilm.",
                    "My theme parks are in places like Florida, Paris, Tokyo and Hong Kong.",
                    "My films include The Lion King, Frozen and Aladdin.",
                    "My logo shows a fairytale castle.",
                    "My most famous character is Mickey Mouse."
                ]
            },

            {
                answer: "Adidas",
                level: "medium",
                accepted: ["adidas"],
                clues: [
                    "I am a sportswear company from Germany.",
                    "My founder's brother started my rival, Puma.",
                    "My name comes from my founder's nickname, Adi, and his surname.",
                    "I have made the official match ball for many FIFA World Cups.",
                    "My classic sneakers include the Superstar and the Stan Smith.",
                    "My logo is famous for its three stripes."
                ]
            },

            {
                answer: "Toyota",
                level: "hard",
                accepted: ["toyota", "toyota motor"],
                clues: [
                    "I started as a company making weaving looms.",
                    "I come from Japan and was named after my founding family.",
                    "I am famous for the 'just-in-time' way of manufacturing.",
                    "My Prius was one of the first mass-produced hybrid cars.",
                    "My popular models include the Corolla, Camry and Land Cruiser.",
                    "My logo is three overlapping ovals that form a letter T."
                ]
            },

            {
                answer: "Ferrari",
                level: "hard",
                accepted: ["ferrari"],
                clues: [
                    "I was founded in Maranello, Italy.",
                    "My founder, Enzo, was a racing driver first.",
                    "I am the oldest team still racing in Formula 1.",
                    "Michael Schumacher won five world titles driving for me.",
                    "My cars are most famous in bright red.",
                    "My logo is a black prancing horse on a yellow shield."
                ]
            },

            {
                answer: "Netflix",
                level: "easy",
                accepted: ["netflix"],
                clues: [
                    "I was founded in California in 1997.",
                    "I started by renting DVDs sent through the post.",
                    "My famous original shows include Stranger Things and Squid Game.",
                    "My intro sound is a short 'ta-dum'.",
                    "People talk about '... and chill' when they mention me.",
                    "My red logo is a single letter N on a black screen."
                ]
            },

            {
                answer: "Louis Vuitton",
                level: "hard",
                accepted: ["louis vuitton", "lv", "louis vitton", "vuitton"],
                clues: [
                    "I started in Paris in 1854 as a maker of travel trunks.",
                    "I belong to a giant French luxury group.",
                    "My famous bags include the Speedy and the Neverfull.",
                    "My brown canvas pattern is covered in flowers and initials.",
                    "My founder's first and last names are my brand name.",
                    "My monogram logo is my two initials overlapping."
                ]
            },

            {
                answer: "Red Bull",
                level: "hard",
                accepted: ["red bull", "redbull"],
                clues: [
                    "I was inspired by a Thai drink called Krating Daeng.",
                    "I come from Austria and was launched in 1987.",
                    "I own Formula 1 teams and football clubs such as RB Leipzig.",
                    "I sponsored a famous skydive from the edge of space in 2012.",
                    "My slogan says I 'give you wings'.",
                    "I am an energy drink with two charging animals in my logo."
                ]
            },

            {
                answer: "KFC",
                level: "medium",
                accepted: ["kfc", "kentucky fried chicken"],
                clues: [
                    "I am a fast-food chain from the USA.",
                    "My founder started selling food at a roadside service station.",
                    "My recipe uses a secret mix of 11 herbs and spices.",
                    "I sell my food in buckets.",
                    "My logo shows an old man with a white beard, Colonel Sanders.",
                    "My slogan is 'Finger Lickin' Good'."
                ]
            },

            {
                answer: "Amazon",
                level: "medium",
                accepted: ["amazon", "amazon.com", "amazon com"],
                clues: [
                    "I was founded in 1994 by Jeff Bezos.",
                    "I started as an online bookstore.",
                    "My voice assistant is called Alexa and my e-reader is the Kindle.",
                    "My paid membership with fast delivery is called Prime.",
                    "My logo has an arrow from A to Z that looks like a smile.",
                    "I share my name with the biggest rainforest in the world."
                ]
            },

            {
                answer: "Instagram",
                level: "easy",
                accepted: ["instagram", "insta", "ig"],
                clues: [
                    "I was launched in 2010 and was bought by Facebook in 2012.",
                    "At first all my pictures had to be square.",
                    "I am famous for photo filters and influencers.",
                    "My short videos are called Reels.",
                    "My Stories disappear after 24 hours.",
                    "My logo is a camera on a purple, pink and orange background."
                ]
            }
        ]
    },

    // ---------- 03 / MYSTERY BOX ----------

    "Mystery Box": {
        icon: "🔍",
        color: "#f8dc91",
        tagline: "Everyday objects hidden behind tricky riddles.",
        question: "What am I?",
        description: "Guess the mystery object using six clues.",
        placeholder: "What do you think it is?",

        mysteries: [
            {
                answer: "Umbrella",
                level: "easy",
                accepted: ["umbrella", "an umbrella", "umbrellas", "brolly"],
                clues: [
                    "Most of the time I just wait quietly by the door.",
                    "When the sky changes, suddenly everyone wants me.",
                    "I have a curved handle and a pointy tip.",
                    "I open wide and fold up small again.",
                    "Strong wind can turn me inside out and bend my thin metal ribs.",
                    "I keep you dry when it rains."
                ]
            },

            {
                answer: "Clock",
                level: "easy",
                accepted: ["clock", "a clock", "watch", "wall clock", "alarm clock"],
                clues: [
                    "I work all day and all night without a break.",
                    "I have a face, but no eyes.",
                    "I have hands, but I can't hold anything.",
                    "Some of me go 'tick-tock'.",
                    "I often hang on a wall, and some of me ring to wake you up.",
                    "I tell you what time it is."
                ]
            },

            {
                answer: "Candle",
                level: "medium",
                accepted: ["candle", "a candle", "candles"],
                clues: [
                    "I bring a cosy mood to a room.",
                    "The longer I stand, the shorter I get.",
                    "I am often made of wax.",
                    "I have a wick in my middle.",
                    "You light me with a match when the power goes out.",
                    "You blow me out on your birthday cake."
                ]
            },

            {
                answer: "Mirror",
                level: "easy",
                accepted: ["mirror", "a mirror", "looking glass"],
                clues: [
                    "I show you everything, but I keep nothing.",
                    "You can find me in almost every bathroom.",
                    "I am usually made of glass with a shiny coating behind it.",
                    "I swap your left and right.",
                    "An evil queen asked me who was the fairest of them all.",
                    "You look into me to check your hair and see your reflection."
                ]
            },

            {
                answer: "Key",
                level: "easy",
                accepted: ["key", "a key", "keys"],
                clues: [
                    "I am small and very easy to lose.",
                    "I have teeth, but I can't bite.",
                    "I often hang on a ring with my friends.",
                    "I am usually made of metal and fit in your pocket.",
                    "I fit perfectly into a lock.",
                    "Without me, you can't open your front door."
                ]
            },

            {
                answer: "Scissors",
                level: "medium",
                accepted: ["scissors", "a pair of scissors", "pair of scissors", "scissor"],
                clues: [
                    "I always come as a pair, even though I'm one thing.",
                    "I have two loops for your fingers.",
                    "My two blades are joined by a small screw in the middle.",
                    "Children use a safe, round-tipped version of me in art class.",
                    "In a famous hand game, I beat paper but lose to rock.",
                    "You use me to cut paper, fabric or hair."
                ]
            },

            {
                answer: "Comb",
                level: "hard",
                accepted: ["comb", "a comb", "hair comb"],
                clues: [
                    "I have many teeth, but I never eat.",
                    "I'm usually flat and often made of plastic.",
                    "I can fit in a pocket or a small bag.",
                    "I'm a cheaper, simpler cousin of the hairbrush.",
                    "I help create a neat side parting.",
                    "You pull me through your hair to untangle it."
                ]
            },

            {
                answer: "Toothbrush",
                level: "easy",
                accepted: ["toothbrush", "a toothbrush", "tooth brush", "electric toothbrush"],
                clues: [
                    "I live in the bathroom, often standing in a cup.",
                    "Dentists say you should replace me every three months or so.",
                    "I have a long handle and a small head.",
                    "My head is covered with soft bristles.",
                    "You put a little minty paste on me.",
                    "You use me twice a day to clean your teeth."
                ]
            },

            {
                answer: "Pillow",
                level: "easy",
                accepted: ["pillow", "a pillow", "pillows", "cushion"],
                clues: [
                    "I spend every night with you, but I never talk.",
                    "I'm soft and can be filled with feathers or foam.",
                    "I usually wear a removable cotton cover.",
                    "Kids sometimes use me as a weapon in a playful fight.",
                    "I live on your bed.",
                    "You rest your head on me when you sleep."
                ]
            },

            {
                answer: "Book",
                level: "medium",
                accepted: ["book", "a book", "books", "novel"],
                clues: [
                    "I can take you to another world without moving.",
                    "I have a spine, but no bones.",
                    "I have many leaves, but I'm not a tree.",
                    "I have a cover and lots of pages.",
                    "You can borrow me from a library.",
                    "You read me from the first chapter to the last."
                ]
            },

            {
                answer: "Sponge",
                level: "hard",
                accepted: ["sponge", "a sponge", "kitchen sponge"],
                clues: [
                    "I'm full of holes, but I can still hold water.",
                    "I'm soft and squishy, and I get thirsty very fast.",
                    "Some of me are actually simple sea animals.",
                    "A famous yellow cartoon character living in a pineapple is one of me.",
                    "I often have a rough green side and a soft yellow side.",
                    "You squeeze me and use me to wash the dishes."
                ]
            },

            {
                answer: "Backpack",
                level: "medium",
                accepted: ["backpack", "a backpack", "rucksack", "schoolbag", "school bag", "knapsack"],
                clues: [
                    "I go almost everywhere with you, but I never walk on my own.",
                    "I have zips, pockets and sometimes a little water-bottle holder.",
                    "Hikers and travellers love me because I keep their hands free.",
                    "Books, laptops and snacks all fit inside me.",
                    "I have two straps that sit on your shoulders.",
                    "Students carry me on their back to school every day."
                ]
            },

            {
                answer: "Ladder",
                level: "hard",
                accepted: ["ladder", "a ladder", "stepladder", "step ladder"],
                clues: [
                    "Some people think walking under me brings bad luck.",
                    "I'm tall, but I'm happy to lean on a wall.",
                    "I have two long sides joined by many short bars.",
                    "Firefighters keep a very long version of me on their truck.",
                    "Each of my rungs takes you a little higher.",
                    "You climb me to change a bulb or reach the roof."
                ]
            },

            {
                answer: "Needle",
                level: "hard",
                accepted: ["needle", "a needle", "sewing needle"],
                clues: [
                    "I have an eye, but I cannot see.",
                    "I'm very thin and very sharp.",
                    "People say finding me in a haystack is impossible.",
                    "A thread must pass through my tiny hole before I can work.",
                    "I'm usually made of steel and I'm smaller than your finger.",
                    "You use me with thread to sew clothes and buttons."
                ]
            },

            {
                answer: "Pencil",
                level: "medium",
                accepted: ["pencil", "a pencil", "pencils"],
                clues: [
                    "I get shorter the more you use me.",
                    "People say I contain lead, but it's really graphite.",
                    "I'm often painted yellow and made of wood.",
                    "Sometimes I have a small pink eraser on my end.",
                    "I need a sharpener when my tip gets blunt.",
                    "You write or draw with me, and you can erase my marks."
                ]
            },

            {
                answer: "Towel",
                level: "medium",
                accepted: ["towel", "a towel", "towels", "bath towel"],
                clues: [
                    "The more I dry, the wetter I get.",
                    "I'm usually made of soft, fluffy cotton.",
                    "I hang on a hook or a rail in the bathroom.",
                    "Tourists use me to reserve sun loungers by the pool.",
                    "You can wrap me around your hair or your body.",
                    "You use me to dry yourself after a shower."
                ]
            },

            {
                answer: "Map",
                level: "hard",
                accepted: ["map", "a map", "maps", "atlas"],
                clues: [
                    "I have cities, but no houses, and rivers, but no water.",
                    "I'm usually flat, even though the world is round.",
                    "I often have a compass rose and a scale in my corner.",
                    "Pirates use me to find buried treasure, marked with an X.",
                    "Today you mostly see me on your phone's GPS app.",
                    "You use me to find your way to a place."
                ]
            },

            {
                answer: "Coin",
                level: "medium",
                accepted: ["coin", "a coin", "coins"],
                clues: [
                    "I have a head and a tail, but no body.",
                    "I'm small, round and usually made of metal.",
                    "My face often shows a famous leader or a national symbol.",
                    "People throw me into fountains and make a wish.",
                    "You flip me to decide something fairly.",
                    "I'm money you keep in your pocket, not a paper note."
                ]
            },

            {
                answer: "Envelope",
                level: "hard",
                accepted: ["envelope", "an envelope", "envelopes"],
                clues: [
                    "I keep secrets, but only until someone tears me open.",
                    "I'm usually a flat paper rectangle.",
                    "I have a flap that you lick or peel to seal me.",
                    "I need an address on my front.",
                    "A stamp goes in my top right corner.",
                    "You put a letter or a card inside me before posting it."
                ]
            },

            {
                answer: "Shoe",
                level: "easy",
                accepted: ["shoe", "shoes", "a shoe", "sneaker", "sneakers", "trainers"],
                clues: [
                    "I have a tongue, but I can't taste anything.",
                    "I have a sole, but no soul.",
                    "I always come with a partner, one for the left and one for the right.",
                    "Many of me have laces that you tie in a bow.",
                    "Cinderella lost a glass one of me at the ball.",
                    "You wear me on your foot when you go outside."
                ]
            }
        ]
    },

    // ---------- 04 / RANDOM KNOWLEDGE ----------

    "Random Knowledge": {
        icon: "🧠",
        color: "#b7ddc1",
        tagline: "Planets, instruments, languages and much more.",
        question: "What am I?",
        description: "Guess the mystery thing using six clues.",
        placeholder: "What do you think it is?",

        mysteries: [
            {
                answer: "Saturn",
                level: "hard",
                accepted: ["saturn", "planet saturn"],
                clues: [
                    "I was named after a Roman god of farming and time.",
                    "I am so light for my size that I would float in a giant bathtub.",
                    "My largest moon, Titan, has a thick atmosphere.",
                    "I am a gas giant and the sixth planet from the Sun.",
                    "I am the second-largest planet in our Solar System.",
                    "I am famous for my beautiful bright rings."
                ]
            },

            {
                answer: "Mars",
                level: "medium",
                accepted: ["mars", "planet mars"],
                clues: [
                    "I have two small moons called Phobos and Deimos.",
                    "I have the tallest volcano in the Solar System, Olympus Mons.",
                    "NASA rovers like Curiosity and Perseverance explore me.",
                    "I am the fourth planet from the Sun.",
                    "I am named after the Roman god of war.",
                    "I am known as the Red Planet."
                ]
            },

            {
                answer: "Gold",
                level: "medium",
                accepted: ["gold", "au"],
                clues: [
                    "I am a chemical element with atomic number 79.",
                    "I almost never rust or tarnish.",
                    "My chemical symbol comes from the Latin word 'aurum'.",
                    "Banks keep me as bars in their vaults.",
                    "Olympic winners receive medals coloured like me.",
                    "I am a shiny yellow precious metal used in jewellery."
                ]
            },

            {
                answer: "Oxygen",
                level: "hard",
                accepted: ["oxygen", "o2"],
                clues: [
                    "I am a chemical element with atomic number 8.",
                    "I am the most common element in the Earth's crust.",
                    "I make up about 21% of the air.",
                    "Ozone is a form of me with three atoms.",
                    "Plants release me during photosynthesis.",
                    "I am the gas you need to breathe to stay alive."
                ]
            },

            {
                answer: "Piano",
                level: "easy",
                accepted: ["piano", "the piano", "pianoforte", "grand piano"],
                clues: [
                    "I was invented in Italy around 1700 by Bartolomeo Cristofori.",
                    "My full name means 'soft-loud' in Italian.",
                    "Inside me, small hammers hit strings.",
                    "Mozart, Beethoven and Chopin wrote famous music for me.",
                    "I usually have 88 keys.",
                    "My keys are black and white."
                ]
            },

            {
                answer: "Violin",
                level: "hard",
                accepted: ["violin", "the violin", "fiddle", "violins"],
                clues: [
                    "I developed in Italy in the 1500s.",
                    "Stradivari made the most valuable versions of me.",
                    "I have four strings and no frets.",
                    "I am the smallest and highest-pitched of my string family.",
                    "I am played with a bow made of horsehair.",
                    "You hold me under your chin to play me."
                ]
            },

            {
                answer: "Guitar",
                level: "easy",
                accepted: ["guitar", "the guitar", "guitars", "electric guitar", "acoustic guitar"],
                clues: [
                    "My modern shape developed in Spain.",
                    "I usually have six strings.",
                    "I have frets along my long neck.",
                    "Flamenco music is played on me.",
                    "Jimi Hendrix was a legend at playing my electric version.",
                    "Rock bands usually have a bass and a lead version of me."
                ]
            },

            {
                answer: "Spanish",
                level: "hard",
                accepted: ["spanish", "spanish language", "castilian", "espanol", "español"],
                clues: [
                    "I developed from Latin on the Iberian Peninsula.",
                    "I am spoken by more native speakers than English.",
                    "I use an upside-down question mark at the start of questions.",
                    "My alphabet includes the letter ñ.",
                    "I am the main language of Mexico, Argentina and Colombia.",
                    "I am spoken in Madrid, and 'hola' means hello in me."
                ]
            },

            {
                answer: "Football",
                level: "easy",
                accepted: ["football", "soccer", "association football", "the football"],
                clues: [
                    "My modern rules were written in England in 1863.",
                    "I am the most popular sport in the world.",
                    "My matches last 90 minutes plus stoppage time.",
                    "Only the goalkeeper may use their hands.",
                    "My biggest tournament is the FIFA World Cup.",
                    "Messi and Ronaldo are among my greatest players."
                ]
            },

            {
                answer: "Basketball",
                level: "medium",
                accepted: ["basketball", "the basketball"],
                clues: [
                    "I was invented in 1891 by a Canadian teacher, James Naismith.",
                    "My first hoops were fruit containers nailed to a balcony.",
                    "Each team has five players on the court.",
                    "Shots from far away are worth three points.",
                    "Michael Jordan and LeBron James are my superstars.",
                    "I am the main sport of the NBA."
                ]
            },

            {
                answer: "Heart",
                level: "easy",
                accepted: ["heart", "the heart", "human heart"],
                clues: [
                    "I am about the size of your fist.",
                    "I have four chambers: two atria and two ventricles.",
                    "I work non-stop from before birth until death.",
                    "Doctors listen to me with a stethoscope.",
                    "I am the shape on Valentine's Day cards.",
                    "I pump blood around your body and you can feel me beat."
                ]
            },

            {
                answer: "Brain",
                level: "medium",
                accepted: ["brain", "the brain", "human brain"],
                clues: [
                    "I use about a fifth of your body's energy.",
                    "I contain billions of nerve cells called neurons.",
                    "I have two hemispheres, left and right.",
                    "I am protected by your skull.",
                    "I store your memories and control your thoughts.",
                    "I am the organ you think with, in your head."
                ]
            },

            {
                answer: "Rainbow",
                level: "easy",
                accepted: ["rainbow", "a rainbow", "the rainbow", "rainbows"],
                clues: [
                    "I appear opposite the Sun in the sky.",
                    "I form when sunlight is bent and reflected inside water drops.",
                    "Sometimes a fainter double of me appears above me.",
                    "Legend says a pot of gold waits at my end.",
                    "I have seven colours, from red to violet.",
                    "You often see me in the sky after rain when the Sun comes out."
                ]
            },

            {
                answer: "Tornado",
                level: "hard",
                accepted: ["tornado", "tornadoes", "tornados", "a tornado", "twister"],
                clues: [
                    "I am one of nature's most violent weather events.",
                    "I form from powerful thunderstorms.",
                    "The USA has a region nicknamed after me, in the Great Plains.",
                    "In The Wizard of Oz, I carry Dorothy away.",
                    "My winds can spin faster than 300 km per hour.",
                    "I am a spinning funnel of air reaching down from a cloud."
                ]
            },

            {
                answer: "Diamond",
                level: "easy",
                accepted: ["diamond", "diamonds", "a diamond"],
                clues: [
                    "I form deep underground under huge heat and pressure.",
                    "I am made of pure carbon, just like pencil graphite.",
                    "I am the hardest natural material on Earth.",
                    "Marilyn Monroe sang that I am 'a girl's best friend'.",
                    "I am traditionally set into engagement rings.",
                    "I am a sparkling, usually clear gemstone."
                ]
            },

            {
                answer: "Pacific Ocean",
                level: "medium",
                accepted: ["pacific ocean", "pacific", "the pacific", "the pacific ocean"],
                clues: [
                    "I cover about a third of the Earth's surface.",
                    "My name means 'peaceful', given by Magellan.",
                    "The deepest point on Earth, the Mariana Trench, is in me.",
                    "The 'Ring of Fire' of volcanoes surrounds me.",
                    "I lie between Asia and Australia on one side and the Americas on the other.",
                    "I am the largest and deepest body of salt water on Earth."
                ]
            },

            {
                answer: "Sahara",
                level: "hard",
                accepted: ["sahara", "sahara desert", "the sahara", "the sahara desert"],
                clues: [
                    "Thousands of years ago, I was green with lakes and grass.",
                    "Winds carry my dust across the Atlantic all the way to the Amazon.",
                    "I stretch across about ten countries.",
                    "Camels carry goods across my sand dunes.",
                    "No hot, dry land on Earth is bigger than me.",
                    "I cover much of North Africa."
                ]
            },

            {
                answer: "Moon",
                level: "easy",
                accepted: ["moon", "the moon", "luna"],
                clues: [
                    "I probably formed after a huge collision with the young Earth.",
                    "I always show the same side to the Earth.",
                    "My pull on the Earth causes ocean tides.",
                    "Neil Armstrong walked on me in 1969.",
                    "I appear full, half or as a crescent.",
                    "I am Earth's only natural satellite and shine at night."
                ]
            },

            {
                answer: "Chess",
                level: "medium",
                accepted: ["chess", "the game of chess"],
                clues: [
                    "I probably came from an Indian game called chaturanga.",
                    "I am played on a board of 64 squares.",
                    "In 1997, a computer called Deep Blue beat my world champion.",
                    "Magnus Carlsen is one of my greatest players.",
                    "My pieces include knights, bishops, rooks and pawns.",
                    "I end with 'checkmate', when a king is trapped."
                ]
            },

            {
                answer: "Olympic Games",
                level: "medium",
                accepted: ["olympic games", "olympics", "the olympics", "the olympic games"],
                clues: [
                    "My ancient version began in Greece in 776 BC.",
                    "Pierre de Coubertin revived me in 1896.",
                    "I am held every four years, in summer and in winter versions.",
                    "A flame is carried in a torch relay before I start.",
                    "Winners receive gold, silver and bronze medals.",
                    "My symbol is five coloured interlocking rings."
                ]
            }
        ]
    },

    // ---------- 05 / COUNTRIES ----------

    "Countries": {
        icon: "🌍",
        color: "#c9b8f5",
        tagline: "Travel the world one clue at a time.",
        question: "Where am I?",
        description: "Guess the mystery country using six clues.",
        placeholder: "Which country is it?",

        mysteries: [
            {
                answer: "Japan",
                level: "easy",
                accepted: ["japan", "nippon", "nihon"],
                clues: [
                    "I am an island nation in the Pacific Ocean.",
                    "I have more than 100 active volcanoes.",
                    "Bullet trains speed across my land.",
                    "Sushi, ramen and anime all come from here.",
                    "My flag is white with a red circle.",
                    "My capital is Tokyo."
                ]
            },

            {
                answer: "Italy",
                level: "easy",
                accepted: ["italy", "italia"],
                clues: [
                    "I am a country in Southern Europe.",
                    "Two tiny independent countries are located inside me.",
                    "The Leaning Tower is here.",
                    "Pizza and pasta are famous here.",
                    "My shape looks like a boot.",
                    "My capital is Rome."
                ]
            },

            {
                answer: "Egypt",
                level: "easy",
                accepted: ["egypt"],
                clues: [
                    "I am a country in Africa.",
                    "Most of my land is desert.",
                    "The Nile river flows through me.",
                    "Cleopatra once ruled here.",
                    "The Great Pyramids of Giza are here.",
                    "My capital is Cairo."
                ]
            },

            {
                answer: "Brazil",
                level: "easy",
                accepted: ["brazil", "brasil"],
                clues: [
                    "I am the largest country in South America.",
                    "My official language is Portuguese.",
                    "Most of the Amazon rainforest is here.",
                    "My Carnival is one of the biggest parties in the world.",
                    "Football legend Pelé was born here.",
                    "Rio de Janeiro is my most famous city."
                ]
            },

            {
                answer: "Kazakhstan",
                level: "hard",
                accepted: ["kazakhstan", "kazakstan", "qazaqstan"],
                clues: [
                    "I am a country in Central Asia.",
                    "I am the largest landlocked country in the world.",
                    "Wild apples are believed to come from my mountains.",
                    "Rockets fly to space from my Baikonur Cosmodrome.",
                    "My biggest city is Almaty.",
                    "My capital is Astana."
                ]
            },

            {
                answer: "Malaysia",
                level: "medium",
                accepted: ["malaysia"],
                clues: [
                    "I am a country in Southeast Asia.",
                    "The South China Sea splits my land into two parts.",
                    "I share the island of Borneo with two other countries.",
                    "Nasi lemak is often called my national dish.",
                    "My flag has 14 red and white stripes, a moon and a star.",
                    "My capital is Kuala Lumpur."
                ]
            },

            {
                answer: "India",
                level: "easy",
                accepted: ["india", "bharat"],
                clues: [
                    "I am a country in South Asia.",
                    "Hundreds of languages are spoken here.",
                    "The Ganges river is sacred to many of my people.",
                    "Cricket is by far my most popular sport.",
                    "The Taj Mahal is here.",
                    "My capital is New Delhi."
                ]
            },

            {
                answer: "Thailand",
                level: "medium",
                accepted: ["thailand", "siam"],
                clues: [
                    "I am a country in Southeast Asia.",
                    "I was never colonised by a European power.",
                    "My currency is the baht.",
                    "Tom yum soup and mango sticky rice come from here.",
                    "Elephants are a national symbol and Phuket is my famous island.",
                    "My capital is Bangkok."
                ]
            },

            {
                answer: "France",
                level: "easy",
                accepted: ["france"],
                clues: [
                    "I am a country in Western Europe.",
                    "Thanks to my overseas lands, I have more time zones than any country.",
                    "My people make hundreds of kinds of cheese.",
                    "The world's most famous cycling race loops around me every summer.",
                    "The Louvre museum and the Eiffel Tower are here.",
                    "My capital is Paris."
                ]
            },

            {
                answer: "Spain",
                level: "medium",
                accepted: ["spain", "espana"],
                clues: [
                    "I share a peninsula in Europe with one neighbour.",
                    "The Canary and Balearic Islands belong to me.",
                    "Flamenco dancing comes from my south.",
                    "Paella is one of my most famous dishes.",
                    "Gaudí designed many buildings in my city Barcelona.",
                    "My capital is Madrid."
                ]
            },

            {
                answer: "Greece",
                level: "medium",
                accepted: ["greece", "hellas"],
                clues: [
                    "I am a country in Southern Europe.",
                    "More than a thousand islands belong to me.",
                    "Democracy and theatre were born here in ancient times.",
                    "Mount Olympus was said to be the home of my ancient gods.",
                    "The Parthenon stands on my Acropolis.",
                    "My capital is Athens."
                ]
            },

            {
                answer: "Netherlands",
                level: "hard",
                accepted: ["netherlands", "the netherlands", "holland"],
                clues: [
                    "I am a small country in Western Europe.",
                    "About a quarter of my land lies below sea level.",
                    "I have more bicycles than people.",
                    "Windmills and tulip fields are my famous symbols.",
                    "My fans wear orange to cheer for my teams.",
                    "My capital is Amsterdam."
                ]
            },

            {
                answer: "Kenya",
                level: "hard",
                accepted: ["kenya"],
                clues: [
                    "I am a country in East Africa.",
                    "The equator runs right through me.",
                    "Many of the world's best marathon runners come from here.",
                    "Safaris here show lions, elephants and giraffes.",
                    "The Great Migration crosses my Maasai Mara reserve.",
                    "My capital is Nairobi."
                ]
            },

            {
                answer: "Morocco",
                level: "hard",
                accepted: ["morocco", "marocco", "maroc"],
                clues: [
                    "I am a country in North Africa.",
                    "I have coasts on both the Atlantic and the Mediterranean.",
                    "The Atlas Mountains cross my land.",
                    "Tagine and sweet mint tea are famous here.",
                    "Marrakesh and Casablanca are two of my cities.",
                    "My capital is Rabat."
                ]
            },

            {
                answer: "South Africa",
                level: "medium",
                accepted: ["south africa", "rsa"],
                clues: [
                    "I sit at the very southern tip of a continent.",
                    "I have three capital cities, not just one.",
                    "Kruger National Park is home to my Big Five animals.",
                    "My national rugby team is called the Springboks.",
                    "Nelson Mandela was born here and became my president.",
                    "Cape Town and Pretoria are two of my capitals."
                ]
            },

            {
                answer: "Canada",
                level: "medium",
                accepted: ["canada"],
                clues: [
                    "I am a country in North America.",
                    "I have the longest coastline in the world.",
                    "English and French are my two official languages.",
                    "Ice hockey and maple syrup are national loves here.",
                    "A red maple leaf is on my flag.",
                    "My capital is Ottawa."
                ]
            },

            {
                answer: "Mexico",
                level: "medium",
                accepted: ["mexico"],
                clues: [
                    "I am a country in North America.",
                    "Most of my people speak Spanish.",
                    "The Aztec and Maya civilisations flourished here.",
                    "Mariachi bands play music in my plazas.",
                    "The Day of the Dead is one of my biggest celebrations.",
                    "Tacos come from here, and my capital city shares my name."
                ]
            },

            {
                answer: "Peru",
                level: "hard",
                accepted: ["peru"],
                clues: [
                    "I am a country in South America.",
                    "I share Lake Titicaca with my neighbour Bolivia.",
                    "The Amazon River begins high in my mountains.",
                    "Ceviche is my national dish.",
                    "Machu Picchu is here.",
                    "My capital is Lima."
                ]
            },

            {
                answer: "Australia",
                level: "easy",
                accepted: ["australia"],
                clues: [
                    "I am a country in the Southern Hemisphere.",
                    "Most of my people live near the coast, far from my desert interior.",
                    "The Great Barrier Reef lies off my coast.",
                    "The giant red rock Uluru is in my centre.",
                    "Kangaroos and koalas live here.",
                    "My capital is Canberra."
                ]
            },

            {
                answer: "New Zealand",
                level: "hard",
                accepted: ["new zealand", "newzealand", "aotearoa", "nz"],
                clues: [
                    "I am an island country in the Pacific Ocean.",
                    "I was one of the last large lands on Earth settled by humans.",
                    "The Māori are my Indigenous people.",
                    "The Lord of the Rings films were shot here.",
                    "My national symbol is the kiwi, a bird that cannot fly.",
                    "My capital is Wellington."
                ]
            }
        ]
    },

    // ---------- 06 / MOVIES & TV ----------

    "Movies & TV": {
        icon: "🎞️",
        color: "#ffc9a8",
        tagline: "Blockbusters, classics and binge-worthy series.",
        question: "Which movie or show am I?",
        description: "Guess the mystery movie or TV show using six clues.",
        placeholder: "Which movie or show is it?",

        mysteries: [
            {
                answer: "Titanic",
                level: "easy",
                accepted: ["titanic"],
                clues: [
                    "I am a 1997 film that was one of the most expensive ever made at the time.",
                    "My story is told by an elderly woman remembering her youth.",
                    "My director also made The Terminator.",
                    "I won 11 Oscars, including Best Picture.",
                    "My theme song is Celine Dion's My Heart Will Go On.",
                    "Jack and Rose fall in love aboard a doomed ocean liner in 1912."
                ]
            },

            {
                answer: "Harry Potter",
                level: "easy",
                accepted: ["harry potter", "harry potter films"],
                clues: [
                    "I am a series of eight films released between 2001 and 2011.",
                    "I'm based on seven books by the British author J.K. Rowling.",
                    "My characters catch a train from King's Cross, platform 9¾.",
                    "My villain is a dark wizard whose name most people are afraid to say.",
                    "Sports in my world include Quidditch, played on flying broomsticks.",
                    "My hero is a boy wizard with a lightning-shaped scar who goes to Hogwarts."
                ]
            },

            {
                answer: "The Lion King",
                level: "easy",
                accepted: ["the lion king", "lion king"],
                clues: [
                    "I'm a 1994 animated film.",
                    "My story was partly inspired by Shakespeare's Hamlet.",
                    "Elton John and Tim Rice wrote my songs.",
                    "My villain is a jealous uncle named Scar.",
                    "My songs include Circle of Life and Hakuna Matata.",
                    "A young cub named Simba must reclaim his place at Pride Rock."
                ]
            },

            {
                answer: "Friends",
                level: "medium",
                accepted: ["friends"],
                clues: [
                    "I'm an American sitcom that ran for ten seasons from 1994 to 2004.",
                    "I'm set mostly in New York City.",
                    "My theme song is I'll Be There for You by The Rembrandts.",
                    "My characters hang out at a coffee shop called Central Perk.",
                    "One of my most famous lines is 'We were on a break!'",
                    "I follow Rachel, Ross, Monica, Chandler, Joey and Phoebe."
                ]
            },

            {
                answer: "Game of Thrones",
                level: "medium",
                accepted: ["game of thrones"],
                clues: [
                    "I'm an HBO series that ran from 2011 to 2019.",
                    "I'm based on novels by George R. R. Martin.",
                    "Parts of me were filmed in Northern Ireland, Croatia and Iceland.",
                    "'Winter is coming' became my famous catchphrase.",
                    "One of my heroines is called the Mother of Dragons.",
                    "Noble families fight for the Iron Throne of Westeros in my story."
                ]
            },

            {
                answer: "Stranger Things",
                level: "medium",
                accepted: ["stranger things"],
                clues: [
                    "I'm a Netflix series first released in 2016.",
                    "I was created by twin brothers known as the Duffer Brothers.",
                    "I'm set in the 1980s in the fictional town of Hawkins, Indiana.",
                    "My 2022 season made Kate Bush's Running Up That Hill a hit again.",
                    "My characters face a dark parallel world called the Upside Down.",
                    "A girl called Eleven with psychic powers helps her friends fight monsters."
                ]
            },

            {
                answer: "Breaking Bad",
                level: "hard",
                accepted: ["breaking bad"],
                clues: [
                    "I'm an American TV drama that aired from 2008 to 2013.",
                    "I'm set in Albuquerque, New Mexico.",
                    "My spin-off series is called Better Call Saul.",
                    "My lead actor Bryan Cranston won four Emmys for the role.",
                    "My main character uses the alias Heisenberg.",
                    "A chemistry teacher named Walter White turns to a life of crime."
                ]
            },

            {
                answer: "Squid Game",
                level: "medium",
                accepted: ["squid game"],
                clues: [
                    "I'm a South Korean series released in 2021.",
                    "My creator Hwang Dong-hyuk wrote me more than a decade before I was made.",
                    "I became one of Netflix's most-watched shows ever.",
                    "My players wear green tracksuits and the guards wear pink.",
                    "A giant robot doll plays 'Red Light, Green Light' with the players.",
                    "Players in debt compete in deadly children's games for a huge cash prize."
                ]
            },

            {
                answer: "Avatar",
                level: "medium",
                accepted: ["avatar"],
                clues: [
                    "I'm a 2009 science-fiction film.",
                    "My director also made Titanic.",
                    "I pushed 3D and motion-capture filmmaking to a new level.",
                    "My story takes place on a lush moon called Pandora.",
                    "Tall, blue-skinned beings called the Na'vi live in my world.",
                    "A paralysed marine named Jake Sully controls a Na'vi body with his mind."
                ]
            },

            {
                answer: "Frozen",
                level: "easy",
                accepted: ["frozen"],
                clues: [
                    "I'm a 2013 Disney animated film.",
                    "I was loosely inspired by Hans Christian Andersen's The Snow Queen.",
                    "My song Let It Go won an Oscar.",
                    "A talking snowman named Olaf dreams of summer.",
                    "Two royal sisters from the kingdom of Arendelle are at my heart.",
                    "Elsa's icy powers accidentally plunge her kingdom into endless winter."
                ]
            },

            {
                answer: "Star Wars",
                level: "easy",
                accepted: ["star wars"],
                clues: [
                    "I'm a film saga that began in 1977.",
                    "I was created by George Lucas.",
                    "My music by John Williams opens with a famous fanfare.",
                    "My opening text begins 'A long time ago in a galaxy far, far away...'",
                    "One of my most famous lines is 'I am your father'.",
                    "Jedi knights fight Darth Vader with lightsabers in my galaxy."
                ]
            },

            {
                answer: "The Godfather",
                level: "hard",
                accepted: ["the godfather", "godfather"],
                clues: [
                    "I'm a 1972 crime film based on a novel by Mario Puzo.",
                    "My director is Francis Ford Coppola.",
                    "Marlon Brando won an Oscar for playing my title character.",
                    "My famous line is 'I'm gonna make him an offer he can't refuse.'",
                    "I follow the powerful Corleone family of New York.",
                    "Al Pacino plays Michael, the son who takes over the family business."
                ]
            },

            {
                answer: "Spirited Away",
                level: "hard",
                accepted: ["spirited away"],
                clues: [
                    "I'm a 2001 animated film from Japan.",
                    "I was made by Studio Ghibli.",
                    "My director is Hayao Miyazaki.",
                    "I won the Oscar for Best Animated Feature in 2003.",
                    "A masked spirit called No-Face follows my heroine around.",
                    "A 10-year-old girl named Chihiro works in a bathhouse for spirits."
                ]
            },

            {
                answer: "The Simpsons",
                level: "medium",
                accepted: ["the simpsons", "simpsons"],
                clues: [
                    "I'm an animated TV series that began in 1989.",
                    "I was created by Matt Groening.",
                    "My characters have bright yellow skin.",
                    "I'm set in a town called Springfield.",
                    "My dad's famous catchphrase is 'D'oh!'",
                    "My family is Homer, Marge, Bart, Lisa and Maggie."
                ]
            },

            {
                answer: "Jurassic Park",
                level: "hard",
                accepted: ["jurassic park"],
                clues: [
                    "I'm a 1993 film directed by Steven Spielberg.",
                    "I'm based on a novel by Michael Crichton.",
                    "My groundbreaking computer effects won an Oscar.",
                    "My story is set on a fictional island off Costa Rica.",
                    "A rippling glass of water warns that a T. rex is coming.",
                    "A theme park full of cloned dinosaurs goes terribly wrong."
                ]
            },

            {
                answer: "Money Heist",
                level: "hard",
                accepted: ["money heist", "la casa de papel", "casa de papel"],
                clues: [
                    "I'm a Spanish series first broadcast in 2017.",
                    "I became a global hit after Netflix picked me up.",
                    "My characters use city names like Tokyo, Berlin and Nairobi.",
                    "My robbers wear red jumpsuits and Salvador Dalí masks.",
                    "I made the Italian song Bella Ciao popular all over again.",
                    "A mastermind called the Professor plans a raid on Spain's Royal Mint."
                ]
            },

            {
                answer: "The Office",
                level: "hard",
                accepted: ["the office", "office"],
                clues: [
                    "I'm an American mockumentary sitcom that ran from 2005 to 2013.",
                    "I'm adapted from a British series created by Ricky Gervais.",
                    "My characters often look straight into the camera.",
                    "I'm set at a paper company in Scranton, Pennsylvania.",
                    "Steve Carell plays the awkward boss, Michael Scott.",
                    "Jim constantly pranks Dwight at Dunder Mifflin."
                ]
            },

            {
                answer: "Toy Story",
                level: "easy",
                accepted: ["toy story"],
                clues: [
                    "I'm a film released in 1995.",
                    "I was the first feature film made entirely with computer animation.",
                    "I was made by Pixar.",
                    "My song You've Got a Friend in Me is by Randy Newman.",
                    "A space ranger in my story believes he can really fly.",
                    "Woody and Buzz Lightyear are playthings that come alive when no one's looking."
                ]
            },

            {
                answer: "Avengers: Endgame",
                level: "medium",
                accepted: ["avengers endgame", "endgame", "the avengers endgame"],
                clues: [
                    "I'm a 2019 superhero film.",
                    "I was the 22nd film in a huge connected movie universe.",
                    "My directors are the Russo brothers.",
                    "When my story begins, half of all life has been wiped out.",
                    "My heroes travel back in time to collect the Infinity Stones.",
                    "Iron Man says 'I am Iron Man' and snaps his fingers to defeat Thanos."
                ]
            },

            {
                answer: "Shrek",
                level: "easy",
                accepted: ["shrek"],
                clues: [
                    "I'm a 2001 animated film.",
                    "I won the first-ever Oscar for Best Animated Feature.",
                    "I was made by DreamWorks.",
                    "My soundtrack opens with All Star by Smash Mouth.",
                    "A talking donkey is my hero's chatty sidekick.",
                    "A grumpy green ogre rescues Princess Fiona."
                ]
            }
        ]
    },

    // ---------- 07 / SPORTS STARS ----------

    "Sports Stars": {
        icon: "⚽",
        color: "#a8e0e8",
        tagline: "Legends of the pitch, court, track and pool.",
        question: "Who am I?",
        description: "Guess the mystery athlete using six clues.",
        placeholder: "Who is the athlete?",

        mysteries: [
            {
                answer: "Lionel Messi",
                level: "easy",
                accepted: ["lionel messi", "messi", "leo messi"],
                clues: [
                    "I was born in Rosario, Argentina, in 1987.",
                    "As a child I needed treatment for a growth hormone deficiency.",
                    "I moved to Spain at 13 and came through Barcelona's La Masia academy.",
                    "I won my first Ballon d'Or in 2009.",
                    "I captained Argentina to the 2022 FIFA World Cup title in Qatar.",
                    "I'm a left-footed football genius nicknamed 'La Pulga' (The Flea)."
                ]
            },

            {
                answer: "Cristiano Ronaldo",
                level: "easy",
                accepted: ["cristiano ronaldo", "ronaldo", "cristiano", "cr7"],
                clues: [
                    "I was born in 1985 on the Portuguese island of Madeira.",
                    "I joined Manchester United from Sporting Lisbon in 2003.",
                    "In 2009 I moved to Real Madrid for a then world-record transfer fee.",
                    "I won the European Championship with my national team in 2016.",
                    "My famous goal celebration ends with a jump and a shout of 'Siuuu!'",
                    "I'm Portugal's superstar forward, famous for wearing the number 7."
                ]
            },

            {
                answer: "Serena Williams",
                level: "easy",
                accepted: ["serena williams", "serena"],
                clues: [
                    "I was born in Michigan in 1981 and learned my sport on public courts in Compton.",
                    "My father coached me and my older sister from a very young age.",
                    "I won my first Grand Slam singles title at the 1999 US Open.",
                    "I won the 2017 Australian Open while pregnant.",
                    "I won 23 Grand Slam singles titles in the Open Era.",
                    "I'm an American tennis legend, and my older sister Venus is a champion too."
                ]
            },

            {
                answer: "Usain Bolt",
                level: "easy",
                accepted: ["usain bolt", "bolt", "usain"],
                clues: [
                    "I was born in rural Jamaica in 1986.",
                    "As a boy I loved cricket before switching to track.",
                    "In Berlin in 2009 I ran the 100 metres in 9.58 seconds.",
                    "I won Olympic sprint gold at three Games in a row: 2008, 2012 and 2016.",
                    "My signature celebration is a pose like an archer aiming at the sky.",
                    "I'm the Jamaican sprinter often called the fastest man in history."
                ]
            },

            {
                answer: "Michael Jordan",
                level: "easy",
                accepted: ["michael jordan", "jordan", "mj"],
                clues: [
                    "I was born in Brooklyn in 1963 and grew up in North Carolina.",
                    "As a freshman I hit the winning shot in the 1982 college championship game.",
                    "Nike launched a hugely famous sneaker line built around me in 1985.",
                    "I briefly left my sport in the 1990s to play minor league baseball.",
                    "I won six NBA championships with the Chicago Bulls.",
                    "I wore number 23 and starred alongside the Looney Tunes in Space Jam."
                ]
            },

            {
                answer: "Muhammad Ali",
                level: "medium",
                accepted: ["muhammad ali", "ali", "cassius clay", "mohammed ali", "mohammad ali"],
                clues: [
                    "I was born in Louisville, Kentucky, in 1942.",
                    "I took up boxing at 12 after my bicycle was stolen.",
                    "I won Olympic gold in Rome in 1960.",
                    "I changed my birth name in 1964.",
                    "I fought the 'Rumble in the Jungle' and the 'Thrilla in Manila'.",
                    "I boasted that I could 'float like a butterfly, sting like a bee'."
                ]
            },

            {
                answer: "Roger Federer",
                level: "easy",
                accepted: ["roger federer", "federer"],
                clues: [
                    "I was born in Basel in 1981.",
                    "As a kid I was a ball boy at my hometown tennis tournament.",
                    "I won my first Grand Slam title at Wimbledon in 2003.",
                    "I won eight Wimbledon singles titles in total.",
                    "I played my final match in 2022 in doubles alongside my rival Rafael Nadal.",
                    "I'm the elegant Swiss tennis legend known by the initials RF."
                ]
            },

            {
                answer: "Simone Biles",
                level: "medium",
                accepted: ["simone biles", "biles", "simone"],
                clues: [
                    "I was born in Ohio in 1997 and raised in Texas by my grandparents.",
                    "I discovered my sport at age six on a daycare field trip.",
                    "I won four gold medals at the 2016 Rio Olympics.",
                    "Several skills in my sport are officially named after me.",
                    "I won the Olympic all-around gold again at Paris 2024.",
                    "I'm the American gymnast often called the greatest of all time."
                ]
            },

            {
                answer: "Pelé",
                level: "medium",
                accepted: ["pele", "edson arantes do nascimento", "edson"],
                clues: [
                    "I was born in Três Corações in 1940.",
                    "As a poor boy I practised with a sock stuffed with newspaper.",
                    "I won the World Cup in 1958 when I was just 17.",
                    "I spent most of my career at Santos, then played for the New York Cosmos.",
                    "I won three World Cups with my country: 1958, 1962 and 1970.",
                    "I'm Brazil's most famous football legend, nicknamed 'The King'."
                ]
            },

            {
                answer: "Lewis Hamilton",
                level: "medium",
                accepted: ["lewis hamilton", "hamilton"],
                clues: [
                    "I was born in Stevenage, England, in 1985.",
                    "At age 10 I told McLaren's boss I wanted to race for him one day.",
                    "I became the first Black driver to race in Formula 1.",
                    "I won my first F1 world title with McLaren in 2008.",
                    "I won world titles with Mercedes in 2014, 2015 and 2017 to 2020.",
                    "I'm Britain's most famous F1 driver, knighted in 2021, racing as No. 44."
                ]
            },

            {
                answer: "Tiger Woods",
                level: "hard",
                accepted: ["tiger woods", "tiger", "woods", "eldrick woods"],
                clues: [
                    "I was born in California in 1975.",
                    "I showed off my golf swing on national TV at age two.",
                    "In 1997, aged 21, I won the Masters by a record 12 shots.",
                    "I held all four major golf titles at the same time in 2000–01.",
                    "I won the Masters again in 2019 after several back surgeries.",
                    "My nickname is a big cat, and I'm the most famous golfer in history."
                ]
            },

            {
                answer: "Rafael Nadal",
                level: "medium",
                accepted: ["rafael nadal", "nadal", "rafa nadal", "rafa"],
                clues: [
                    "I was born on the Spanish island of Mallorca in 1986.",
                    "My uncle Toni coached me for most of my career.",
                    "I play tennis left-handed, even though I do most other things right-handed.",
                    "My 2008 Wimbledon final against Roger Federer is called one of the greatest ever.",
                    "I won the French Open 14 times.",
                    "I'm the Spanish tennis legend nicknamed the 'King of Clay'."
                ]
            },

            {
                answer: "LeBron James",
                level: "easy",
                accepted: ["lebron james", "lebron", "king james"],
                clues: [
                    "I was born in Akron, Ohio, in 1984.",
                    "I appeared on the cover of Sports Illustrated while still in high school.",
                    "I was the first overall pick in the 2003 NBA Draft.",
                    "In 2016 I led Cleveland back from 3–1 down to win the NBA Finals.",
                    "I won NBA titles with Miami, Cleveland and the Los Angeles Lakers.",
                    "I'm the basketball star nicknamed 'The Chosen One', star of Space Jam 2."
                ]
            },

            {
                answer: "Michael Phelps",
                level: "medium",
                accepted: ["michael phelps", "phelps"],
                clues: [
                    "I was born in Baltimore in 1985.",
                    "I started my sport at age seven, partly to burn off extra energy.",
                    "I competed at my first Olympics aged 15 in Sydney 2000.",
                    "I won eight gold medals at the 2008 Beijing Olympics.",
                    "I won 28 Olympic medals in total, 23 of them gold.",
                    "I'm the American swimmer known as the most decorated Olympian ever."
                ]
            },

            {
                answer: "Naomi Osaka",
                level: "hard",
                accepted: ["naomi osaka", "osaka"],
                clues: [
                    "I was born in Japan in 1997 to a Japanese mother and a Haitian father.",
                    "My family moved to the United States when I was three.",
                    "I beat Serena Williams in the 2018 US Open final for my first Grand Slam.",
                    "In 2019 I became the first Asian player ranked world No. 1 in singles.",
                    "I lit the Olympic cauldron at the Tokyo 2020 Games.",
                    "I'm a Japanese tennis star whose surname is also a big Japanese city."
                ]
            },

            {
                answer: "Sachin Tendulkar",
                level: "hard",
                accepted: ["sachin tendulkar", "tendulkar", "sachin"],
                clues: [
                    "I was born in Mumbai in 1973.",
                    "I made my international debut at just 16, against Pakistan in 1989.",
                    "I was the first man to score a double century in a one-day international.",
                    "I won the World Cup with my country on home soil in 2011.",
                    "I am the only player with 100 international centuries.",
                    "I'm the Indian cricket legend nicknamed the 'Little Master'."
                ]
            },

            {
                answer: "Mohamed Salah",
                level: "hard",
                accepted: ["mohamed salah", "salah", "mo salah", "mohammed salah"],
                clues: [
                    "I was born in 1992 in a small village in North Africa.",
                    "As a teenager I travelled hours by bus to train in Cairo.",
                    "In Europe I played for Basel, Chelsea, Fiorentina and Roma.",
                    "I scored 32 Premier League goals in my first season at Liverpool, 2017–18.",
                    "I won the Champions League with Liverpool in 2019.",
                    "I'm Egypt's football superstar, nicknamed the 'Egyptian King'."
                ]
            },

            {
                answer: "Stephen Curry",
                level: "medium",
                accepted: ["stephen curry", "curry", "steph curry"],
                clues: [
                    "I was born in Akron, Ohio, in 1988.",
                    "My father Dell also played in the NBA.",
                    "I starred in college basketball for little Davidson College.",
                    "In 2016 I became the first unanimous MVP in NBA history.",
                    "I won NBA titles with Golden State in 2015, 2017, 2018 and 2022.",
                    "I'm the point guard who changed basketball with long-range three-pointers."
                ]
            },

            {
                answer: "Eliud Kipchoge",
                level: "hard",
                accepted: ["eliud kipchoge", "kipchoge", "eliud"],
                clues: [
                    "I was born in Kenya in 1984.",
                    "As an 18-year-old I won the 5000m world title in Paris in 2003.",
                    "My motto is 'No human is limited'.",
                    "I won Olympic marathon gold at Rio 2016 and Tokyo 2020.",
                    "In Vienna in 2019 I became the first person to run a marathon in under 2 hours.",
                    "I'm the Kenyan runner widely called the greatest marathoner ever."
                ]
            },

            {
                answer: "Nadia Comăneci",
                level: "hard",
                accepted: ["nadia comaneci", "comaneci", "nadia"],
                clues: [
                    "I was born in Romania in 1961.",
                    "Coach Béla Károlyi spotted me doing cartwheels in a schoolyard.",
                    "I was only 14 when I competed at the 1976 Montreal Olympics.",
                    "The scoreboard showed 1.00 because it couldn't display my score.",
                    "I scored the first perfect 10 in Olympic gymnastics history.",
                    "I'm the Romanian gymnast famous for that perfect 10."
                ]
            }
        ]
    },

    // ---------- 08 / ANIMAL KINGDOM ----------

    "Animal Kingdom": {
        icon: "🐾",
        color: "#d4e8a0",
        tagline: "Wild facts about the creatures we share the planet with.",
        question: "What animal am I?",
        description: "Guess the mystery animal using six clues.",
        placeholder: "Which animal is it?",

        mysteries: [
            {
                answer: "Elephant",
                level: "easy",
                accepted: ["elephant", "an elephant", "elephants"],
                clues: [
                    "My family is led by the oldest female.",
                    "I'm one of the few mammals that can't jump.",
                    "My nose has tens of thousands of muscles and can pick up a peanut.",
                    "I flap my huge ears to cool down.",
                    "My tusks are actually giant teeth.",
                    "I'm the largest land animal, and I have a long trunk."
                ]
            },

            {
                answer: "Giraffe",
                level: "easy",
                accepted: ["giraffe", "a giraffe", "giraffes"],
                clues: [
                    "My tongue is dark blue-black and about half a metre long.",
                    "I sleep only a few hours a day, often standing up.",
                    "My neck has seven bones, the same number as yours.",
                    "I love eating leaves from acacia trees in Africa.",
                    "My coat is covered in brown patches, like a puzzle.",
                    "I'm the tallest animal in the world, with a very long neck."
                ]
            },

            {
                answer: "Penguin",
                level: "easy",
                accepted: ["penguin", "a penguin", "penguins", "emperor penguin"],
                clues: [
                    "Almost all of my kind live in the Southern Hemisphere.",
                    "I have wings, but I use them like flippers.",
                    "In one of my species, the dad keeps the egg warm on his feet.",
                    "I'm a great swimmer and I love eating fish.",
                    "I waddle on land and slide on my belly over ice.",
                    "I'm a black and white bird that looks like I'm wearing a tuxedo."
                ]
            },

            {
                answer: "Kangaroo",
                level: "easy",
                accepted: ["kangaroo", "a kangaroo", "kangaroos", "roo"],
                clues: [
                    "When I'm born, I'm only about the size of a jellybean.",
                    "My baby is called a joey.",
                    "My strong tail helps me balance like a third leg.",
                    "I appear on my country's coat of arms.",
                    "I carry my baby in a pouch on my belly.",
                    "I'm an Australian animal that moves by hopping on big back legs."
                ]
            },

            {
                answer: "Octopus",
                level: "hard",
                accepted: ["octopus", "an octopus", "octopuses", "octopi"],
                clues: [
                    "I have three hearts and blue blood.",
                    "I have no bones, so I can squeeze through tiny gaps.",
                    "I can change my colour and skin texture in a second.",
                    "I'm famous for being clever and can even open jars.",
                    "I squirt ink to escape from danger.",
                    "I live in the sea and have eight arms covered in suckers."
                ]
            },

            {
                answer: "Owl",
                level: "medium",
                accepted: ["owl", "an owl", "owls"],
                clues: [
                    "A group of us is sometimes called a parliament.",
                    "My eyes can't move, so I turn my head instead, up to 270 degrees.",
                    "Special feathers let me fly almost silently.",
                    "I'm a symbol of wisdom in many stories.",
                    "In Harry Potter, I deliver letters.",
                    "I'm a bird that hunts at night and says 'hoot'."
                ]
            },

            {
                answer: "Dolphin",
                level: "medium",
                accepted: ["dolphin", "a dolphin", "dolphins", "bottlenose dolphin"],
                clues: [
                    "I sleep with only half of my brain at a time.",
                    "Each of us has a signature whistle, a bit like a name.",
                    "I find food by sending out clicks and listening to the echoes.",
                    "I live in water but I'm a mammal, so I breathe through a blowhole.",
                    "I'm very playful and love jumping above the waves.",
                    "I'm a smart, friendly sea animal, often seen in marine shows."
                ]
            },

            {
                answer: "Panda",
                level: "easy",
                accepted: ["panda", "giant panda", "a panda", "pandas"],
                clues: [
                    "I'm classified as a carnivore, but I almost never eat meat.",
                    "A special wrist bone works like an extra thumb for me.",
                    "I spend up to 14 hours a day eating.",
                    "I live in the mountain forests of China.",
                    "I'm a chubby bear with black patches around my eyes.",
                    "I'm black and white and I mostly eat bamboo."
                ]
            },

            {
                answer: "Camel",
                level: "medium",
                accepted: ["camel", "a camel", "camels", "dromedary"],
                clues: [
                    "I have three eyelids and can close my nostrils.",
                    "I can drink a huge amount of water in just a few minutes.",
                    "My hump stores fat, not water.",
                    "People call me the 'ship of the desert'.",
                    "Some of my kind have one hump, others have two.",
                    "I carry people and goods across the sandy desert."
                ]
            },

            {
                answer: "Chameleon",
                level: "hard",
                accepted: ["chameleon", "a chameleon", "chameleons"],
                clues: [
                    "About half of my species live on the island of Madagascar.",
                    "My eyes can move separately and look in two directions at once.",
                    "My tongue can be longer than my whole body.",
                    "My feet grip branches like tongs, and my tail can curl around them.",
                    "I'm a slow-moving lizard.",
                    "I'm famous for changing my colour."
                ]
            },

            {
                answer: "Koala",
                level: "medium",
                accepted: ["koala", "a koala", "koalas", "koala bear"],
                clues: [
                    "My fingerprints look almost like human fingerprints.",
                    "I sleep up to 20 hours a day.",
                    "People call me a bear, but I'm actually a marsupial.",
                    "My baby rides in a pouch and later on my back.",
                    "I eat almost nothing but eucalyptus leaves.",
                    "I'm a fluffy grey Australian animal that hugs trees."
                ]
            },

            {
                answer: "Shark",
                level: "easy",
                accepted: ["shark", "a shark", "sharks", "great white shark"],
                clues: [
                    "My ancestors existed before the first trees.",
                    "My skeleton is made of cartilage, not bone.",
                    "I lose teeth all my life and grow new ones.",
                    "I can smell a tiny amount of blood in the water.",
                    "A famous 1975 film made people scared of me at the beach.",
                    "I'm a big fish with a fin on my back and rows of sharp teeth."
                ]
            },

            {
                answer: "Bee",
                level: "medium",
                accepted: ["bee", "a bee", "bees", "honeybee", "honey bee", "honeybees"],
                clues: [
                    "I have five eyes.",
                    "I tell my friends where food is by doing a dance.",
                    "Almost everyone in my home is female; the few males do no work.",
                    "I help plants by carrying pollen from flower to flower.",
                    "I'm striped yellow and black, and I buzz and sting.",
                    "I live in a hive and make honey."
                ]
            },

            {
                answer: "Zebra",
                level: "easy",
                accepted: ["zebra", "a zebra", "zebras"],
                clues: [
                    "Scientists think my pattern may help keep biting flies away.",
                    "No two of us have exactly the same pattern.",
                    "I'm a close relative of the horse.",
                    "I live in herds on the African savannah.",
                    "A pedestrian crossing in the street is named after me.",
                    "I look like a horse with black and white stripes."
                ]
            },

            {
                answer: "Flamingo",
                level: "hard",
                accepted: ["flamingo", "a flamingo", "flamingos", "flamingoes"],
                clues: [
                    "What looks like my backward knee is actually my ankle.",
                    "I eat with my head upside down.",
                    "My chicks are born grey, not colourful.",
                    "I often rest standing on just one leg.",
                    "I get my colour from the shrimp and algae I eat.",
                    "I'm a tall pink bird with long thin legs."
                ]
            },

            {
                answer: "Orangutan",
                level: "hard",
                accepted: ["orangutan", "orang utan", "orangutans", "orangutang", "an orangutan"],
                clues: [
                    "I build a new nest of leaves to sleep in almost every night.",
                    "My arms are much longer than my legs.",
                    "I'm a great ape and spend most of my life in the trees.",
                    "My name means 'person of the forest' in Malay.",
                    "I live only in the rainforests of Borneo and Sumatra.",
                    "I'm a big ape with long reddish-orange hair."
                ]
            },

            {
                answer: "Polar Bear",
                level: "medium",
                accepted: ["polar bear", "a polar bear", "polar bears", "ice bear"],
                clues: [
                    "My skin is black, and my fur isn't really white.",
                    "I'm the largest land carnivore on Earth.",
                    "I can swim for days through freezing water.",
                    "My favourite food is seals.",
                    "Melting sea ice is my biggest threat.",
                    "I'm the huge white hunter of the Arctic ice."
                ]
            },

            {
                answer: "Cheetah",
                level: "medium",
                accepted: ["cheetah", "a cheetah", "cheetahs"],
                clues: [
                    "I can't roar, but I can purr and chirp like a bird.",
                    "Black lines run from my eyes like tear marks.",
                    "I hunt during the day on the African plains.",
                    "My claws don't fully pull in, so they grip like running spikes.",
                    "I'm a spotted big cat with a slim body.",
                    "I'm the fastest land animal in the world."
                ]
            },

            {
                answer: "Bat",
                level: "hard",
                accepted: ["bat", "a bat", "bats", "fruit bat"],
                clues: [
                    "Some of my kind help pollinate bananas and durians.",
                    "Many of us find insects in the dark using echoes.",
                    "I'm the only mammal that can truly fly.",
                    "My wings are made of skin stretched between long fingers.",
                    "I sleep hanging upside down in caves.",
                    "I'm a night animal linked to Halloween and Dracula."
                ]
            },

            {
                answer: "Sloth",
                level: "hard",
                accepted: ["sloth", "a sloth", "sloths"],
                clues: [
                    "Tiny green algae can grow in my fur.",
                    "I come down from my tree only about once a week to go to the toilet.",
                    "Surprisingly, I'm a good swimmer.",
                    "I live in the rainforests of Central and South America.",
                    "I hang upside down from branches using long curved claws.",
                    "I'm famous for being the slowest, laziest-looking animal."
                ]
            }
        ]
    },

    // ---------- 09 / FOOD AROUND THE WORLD ----------

    "Food Around the World": {
        icon: "🍜",
        color: "#ffd6a5",
        tagline: "Famous dishes from kitchens all over the globe.",
        question: "What dish am I?",
        description: "Guess the mystery dish using six clues.",
        placeholder: "Which dish is it?",

        mysteries: [
            {
                answer: "Sushi",
                level: "easy",
                accepted: ["sushi", "maki", "nigiri"],
                clues: [
                    "I began long ago as a way of preserving fish in fermented rice.",
                    "My name actually refers to my rice, which is seasoned with vinegar.",
                    "I often come with pickled ginger and a green paste called wasabi.",
                    "Some of my forms are wrapped in a sheet of dried seaweed called nori.",
                    "You can eat me with chopsticks, dipped in soy sauce.",
                    "I'm Japanese bite-sized rice topped or rolled with raw fish."
                ]
            },

            {
                answer: "Paella",
                level: "medium",
                accepted: ["paella", "paelia"],
                clues: [
                    "My name comes from the wide, shallow pan I'm cooked in.",
                    "The original version of me used rabbit, chicken and green beans.",
                    "The crispy rice stuck to my bottom is called socarrat.",
                    "Saffron gives me my golden-yellow colour.",
                    "My home is Valencia, on the east coast of Spain.",
                    "I'm a famous Spanish rice dish, often full of seafood."
                ]
            },

            {
                answer: "Croissant",
                level: "easy",
                accepted: ["croissant", "a croissant", "croissants"],
                clues: [
                    "My ancestor is an Austrian pastry called the kipferl.",
                    "I'm made by folding butter into dough again and again.",
                    "That folding gives me dozens of thin, flaky layers.",
                    "My name means 'crescent' in French.",
                    "You'll find me in every Paris bakery, often next to a coffee.",
                    "I'm a buttery, flaky, crescent-shaped French breakfast pastry."
                ]
            },

            {
                answer: "Plov",
                level: "hard",
                accepted: ["plov", "pilaf", "pilau", "palov", "osh", "pilav"],
                clues: [
                    "UNESCO lists the culture and traditions around me as world heritage.",
                    "I'm traditionally cooked by men in a huge cast-iron pot called a kazan.",
                    "Cumin, onions and a whole head of garlic give me my flavour.",
                    "I'm made with lots of yellow and orange carrots, lamb or beef.",
                    "I'm served at weddings and big celebrations across Central Asia.",
                    "I'm Uzbekistan's national rice dish with meat and carrots."
                ]
            },

            {
                answer: "Nasi Lemak",
                level: "medium",
                accepted: ["nasi lemak"],
                clues: [
                    "My name refers to the creamy richness of my main ingredient.",
                    "I'm often sold wrapped in a banana leaf.",
                    "My rice is cooked in coconut milk with pandan leaves.",
                    "I come with crispy anchovies, peanuts, cucumber and a boiled egg.",
                    "My spicy sambal is the star of the plate.",
                    "I'm often called Malaysia's national dish."
                ]
            },

            {
                answer: "Tacos",
                level: "easy",
                accepted: ["tacos", "taco", "a taco"],
                clues: [
                    "One of my popular versions was inspired by Lebanese immigrants' shawarma.",
                    "My al pastor version uses pork cooked on a vertical spit.",
                    "I'm often topped with onion, coriander and a squeeze of lime.",
                    "I'm sold at street stands all over Mexico.",
                    "In the US, many people eat me every 'Tuesday'.",
                    "I'm a folded corn tortilla filled with meat and salsa."
                ]
            },

            {
                answer: "Pizza",
                level: "easy",
                accepted: ["pizza", "a pizza", "margherita", "pizza margherita"],
                clues: [
                    "The art of making me in Naples is on UNESCO's heritage list.",
                    "My most classic version is named after a 19th-century Italian queen.",
                    "That version shows the colours of the Italian flag: red, white and green.",
                    "I'm often baked in a very hot wood-fired oven.",
                    "I'm usually cut into triangular slices.",
                    "I'm a flat Italian bread topped with tomato sauce and cheese."
                ]
            },

            {
                answer: "Ramen",
                level: "easy",
                accepted: ["ramen", "ramen noodles"],
                clues: [
                    "Although I'm famous in Japan, I came there from China.",
                    "My instant version was invented in 1958 by Momofuku Ando.",
                    "My broth can be shoyu, miso, salt or rich pork bone.",
                    "I'm often topped with a soft egg, nori and sliced pork.",
                    "In Japan, slurping me loudly is perfectly polite.",
                    "I'm a Japanese noodle soup served in a big bowl."
                ]
            },

            {
                answer: "Kimchi",
                level: "hard",
                accepted: ["kimchi", "kimchee", "gimchi"],
                clues: [
                    "Families gather each autumn to make huge batches of me together.",
                    "That tradition, called kimjang, is on UNESCO's heritage list.",
                    "Many homes in my country have a special fridge just for me.",
                    "I'm made by fermenting vegetables with chilli, garlic and fish sauce.",
                    "I'm usually made with napa cabbage and turn red and spicy.",
                    "I'm the famous fermented side dish served with every Korean meal."
                ]
            },

            {
                answer: "Pad Thai",
                level: "medium",
                accepted: ["pad thai", "phad thai", "phat thai"],
                clues: [
                    "A prime minister promoted me in the 1930s-40s as a national dish.",
                    "My sweet and sour taste comes from tamarind and palm sugar.",
                    "I'm topped with crushed peanuts, bean sprouts and a lime wedge.",
                    "Bangkok street vendors stir-fry me in a hot wok.",
                    "I'm made with flat rice noodles, egg, tofu or shrimp.",
                    "I'm stir-fried noodles with peanuts and lime from the 'Land of Smiles'."
                ]
            },

            {
                answer: "Hummus",
                level: "medium",
                accepted: ["hummus", "houmous", "humus", "hommus"],
                clues: [
                    "My name is simply the Arabic word for my main ingredient.",
                    "Several countries in the Middle East argue about who invented me.",
                    "I'm made with tahini, lemon juice and garlic.",
                    "I'm often drizzled with olive oil and sprinkled with paprika.",
                    "People scoop me up with warm pita bread.",
                    "I'm a creamy dip made from mashed chickpeas."
                ]
            },

            {
                answer: "Borscht",
                level: "hard",
                accepted: ["borscht", "borsch", "borshch", "borsht", "borshch soup"],
                clues: [
                    "In 2022, UNESCO listed a Ukrainian tradition of cooking me.",
                    "I'm loved in Ukraine, Russia, Poland and across Eastern Europe.",
                    "I often contain cabbage, potatoes, carrots and meat.",
                    "I'm served with a spoon of sour cream and fresh dill.",
                    "My deep red-purple colour comes from beetroot.",
                    "I'm a famous Eastern European beetroot soup."
                ]
            },

            {
                answer: "Fish and Chips",
                level: "easy",
                accepted: ["fish and chips", "fish n chips", "fish chips"],
                clues: [
                    "I was once commonly wrapped in old newspaper.",
                    "I'm often eaten at the seaside, sometimes with mushy peas.",
                    "People sprinkle me with salt and malt vinegar.",
                    "My main part is usually cod or haddock.",
                    "I'm fried in a crispy batter and served with thick-cut fries.",
                    "I'm the classic British takeaway of battered seafood and potatoes."
                ]
            },

            {
                answer: "Biryani",
                level: "medium",
                accepted: ["biryani", "biriyani", "briyani", "biriani", "beriani"],
                clues: [
                    "I'm linked to the royal Mughal kitchens.",
                    "Hyderabad and Lucknow each have a famous version of me.",
                    "I'm often sealed in a pot and cooked slowly on low heat, called dum.",
                    "Saffron gives some of my grains a yellow-orange colour.",
                    "I'm made from layers of long basmati rice and spicy meat.",
                    "I'm a famous South Asian spiced rice dish with chicken or mutton."
                ]
            },

            {
                answer: "Pho",
                level: "hard",
                accepted: ["pho", "pho bo", "pho ga"],
                clues: [
                    "I became popular in Hanoi in the early 20th century.",
                    "My broth simmers for hours with star anise, cinnamon and charred onion.",
                    "I'm served with fresh herbs, bean sprouts, lime and chilli on the side.",
                    "Thin slices of raw beef cook right in my hot broth.",
                    "I'm full of soft, flat rice noodles.",
                    "I'm Vietnam's most famous noodle soup."
                ]
            },

            {
                answer: "Goulash",
                level: "hard",
                accepted: ["goulash", "gulyas", "gulash", "gulasch"],
                clues: [
                    "My name comes from a word for cattle herdsmen.",
                    "Those herdsmen cooked me in a pot over an open fire.",
                    "I'm made with beef, onions, potatoes and peppers.",
                    "Lots of paprika gives me my deep red colour.",
                    "Different versions of me are popular across Central Europe.",
                    "I'm Hungary's most famous meat soup or stew."
                ]
            },

            {
                answer: "Baklava",
                level: "hard",
                accepted: ["baklava", "baklawa", "paklava"],
                clues: [
                    "One Turkish city's version of me has EU protected status.",
                    "I'm made from many paper-thin layers of filo pastry.",
                    "Between those layers are chopped walnuts or pistachios.",
                    "I'm soaked in sweet syrup or honey after baking.",
                    "I'm usually cut into diamond or square shapes.",
                    "I'm a very sweet nut pastry from Turkey, Greece and the Middle East."
                ]
            },

            {
                answer: "Churros",
                level: "easy",
                accepted: ["churros", "churro", "a churro"],
                clues: [
                    "My ridged shape comes from being piped through a star-shaped nozzle.",
                    "I'm made from a simple dough of flour, water and salt.",
                    "I'm deep-fried until golden and crispy.",
                    "I'm often rolled in sugar and cinnamon.",
                    "People dip me in thick hot chocolate.",
                    "I'm a long fried dough snack from Spain and Latin America."
                ]
            },

            {
                answer: "Peking Duck",
                level: "medium",
                accepted: ["peking duck", "beijing duck", "beijing roast duck"],
                clues: [
                    "Air is pumped under my skin before cooking.",
                    "I'm roasted until my skin becomes shiny and very crispy.",
                    "A chef often carves me into thin slices right at your table.",
                    "I'm wrapped in thin pancakes with cucumber and spring onion.",
                    "I'm eaten with a dark, sweet hoisin or bean sauce.",
                    "I'm a famous roast bird dish from China's capital city."
                ]
            },

            {
                answer: "Tiramisu",
                level: "medium",
                accepted: ["tiramisu", "tiramisù"],
                clues: [
                    "My name means 'pick me up' in Italian.",
                    "I come from northeastern Italy.",
                    "I'm made from ladyfinger biscuits soaked in coffee.",
                    "My creamy layers are made with mascarpone cheese.",
                    "I'm finished with a dusting of cocoa powder on top.",
                    "I'm a famous Italian coffee-flavoured layered dessert."
                ]
            }
        ]
    },

    // ---------- 10 / FAMOUS LANDMARKS ----------

    "Famous Landmarks": {
        icon: "🏛️",
        color: "#b5d8fa",
        tagline: "Wonders built by people and by nature.",
        question: "Where am I?",
        description: "Guess the mystery landmark using six clues.",
        placeholder: "Which landmark is it?",

        mysteries: [
            {
                answer: "Eiffel Tower",
                level: "easy",
                accepted: ["eiffel tower", "the eiffel tower", "eiffel", "tour eiffel", "la tour eiffel", "eifel tower"],
                clues: [
                    "I am made of wrought iron.",
                    "I was built for a World's Fair in 1889.",
                    "Many artists protested against me before I was finished.",
                    "I was meant to stand for only 20 years.",
                    "I sparkle with thousands of lights after dark.",
                    "I am the most famous symbol of Paris."
                ]
            },

            {
                answer: "Colosseum",
                level: "medium",
                accepted: ["colosseum", "the colosseum", "coliseum", "colosseo", "flavian amphitheatre"],
                clues: [
                    "I was completed in the year 80 AD.",
                    "I could hold around 50,000 spectators.",
                    "I am the largest amphitheatre ever built.",
                    "Gladiators fought here in front of huge crowds.",
                    "Earthquakes and stone robbers left part of my outer wall missing.",
                    "I stand in the centre of Rome."
                ]
            },

            {
                answer: "Machu Picchu",
                level: "hard",
                accepted: ["machu picchu", "machu pichu", "machupicchu", "machu picchu citadel"],
                clues: [
                    "I sit high on a mountain ridge, about 2,400 metres up.",
                    "I was built in the 15th century.",
                    "My builders fitted stones together without mortar.",
                    "I became world-famous after Hiram Bingham's visit in 1911.",
                    "I am the most famous city of the Inca Empire.",
                    "Tourists reach me from Cusco in Peru."
                ]
            },

            {
                answer: "Petronas Towers",
                level: "medium",
                accepted: ["petronas towers", "petronas twin towers", "petronas", "the petronas towers", "klcc"],
                clues: [
                    "I was finished in the late 1990s.",
                    "My floor plan is based on an eight-pointed Islamic star.",
                    "I was the tallest building in the world from 1998 to 2004.",
                    "A skybridge links my two halves high above the ground.",
                    "I am made of two identical 88-storey skyscrapers.",
                    "I am the most famous sight of Kuala Lumpur."
                ]
            },

            {
                answer: "Great Wall",
                level: "easy",
                accepted: ["great wall", "the great wall", "great wall of china", "the great wall of china"],
                clues: [
                    "Parts of me are more than 2,000 years old.",
                    "Counting all my sections, I stretch for over 20,000 kilometres.",
                    "Most of my best-preserved parts were built by the Ming dynasty.",
                    "I was built to protect against invaders from the north.",
                    "A myth says I can be seen from space with the naked eye.",
                    "Tourists often visit my Badaling section near Beijing."
                ]
            },

            {
                answer: "Taj Mahal",
                level: "easy",
                accepted: ["taj mahal", "the taj mahal", "taj", "tajmahal"],
                clues: [
                    "I was built in the 17th century.",
                    "I am a tomb, not a palace.",
                    "I am made of white marble that changes colour with the light.",
                    "An emperor built me in memory of his beloved wife.",
                    "Emperor Shah Jahan ordered my construction.",
                    "I stand on the Yamuna River in Agra, India."
                ]
            },

            {
                answer: "Statue of Liberty",
                level: "easy",
                accepted: ["statue of liberty", "the statue of liberty", "lady liberty", "liberty statue", "liberty enlightening the world"],
                clues: [
                    "I was dedicated in 1886.",
                    "My copper skin turned green over time.",
                    "Gustave Eiffel designed my inner iron frame.",
                    "I was a gift from France.",
                    "I hold a torch high and a tablet in my other arm.",
                    "I stand on an island in New York Harbor."
                ]
            },

            {
                answer: "Big Ben",
                level: "easy",
                accepted: ["big ben", "the big ben", "elizabeth tower", "bigben"],
                clues: [
                    "I was completed in 1859.",
                    "My name officially belongs to a giant bell inside me.",
                    "I was renamed in 2012 to honour a queen's Diamond Jubilee.",
                    "My four clock faces are among the most famous in the world.",
                    "I stand at the Palace of Westminster beside the Thames.",
                    "I am the famous clock tower of London."
                ]
            },

            {
                answer: "Sydney Opera House",
                level: "medium",
                accepted: ["sydney opera house", "the sydney opera house", "opera house", "sydney opera"],
                clues: [
                    "I opened in 1973.",
                    "A Danish architect, Jørn Utzon, designed me.",
                    "I became a UNESCO World Heritage Site in 2007.",
                    "My roof looks like a set of white sails or shells.",
                    "I sit on Bennelong Point beside a famous harbour bridge.",
                    "I am the most famous building in Australia."
                ]
            },

            {
                answer: "Christ the Redeemer",
                level: "hard",
                accepted: ["christ the redeemer", "cristo redentor", "christ redeemer", "the christ the redeemer", "statue of christ"],
                clues: [
                    "I was completed in 1931.",
                    "I am covered in a mosaic of soapstone tiles.",
                    "I am about 30 metres tall, not counting my base.",
                    "I stand on top of Corcovado mountain.",
                    "I stretch my arms wide over the city below.",
                    "I look down on Rio de Janeiro in Brazil."
                ]
            },

            {
                answer: "Pyramids of Giza",
                level: "easy",
                accepted: ["pyramids of giza", "the pyramids of giza", "giza pyramids", "great pyramid", "great pyramid of giza", "the pyramids", "pyramids", "giza"],
                clues: [
                    "I am more than 4,500 years old.",
                    "My largest part was the tallest human-made structure for thousands of years.",
                    "I am the only one of the Seven Wonders of the Ancient World still standing.",
                    "Pharaohs Khufu, Khafre and Menkaure built me as tombs.",
                    "The Great Sphinx guards me.",
                    "I stand at the edge of Cairo in Egypt."
                ]
            },

            {
                answer: "Stonehenge",
                level: "hard",
                accepted: ["stonehenge", "stone henge", "stonhenge"],
                clues: [
                    "I was built in stages around 5,000 years ago.",
                    "Nobody knows for sure why I was built.",
                    "Some of my stones were brought from Wales, over 200 km away.",
                    "I line up with the sunrise on the summer solstice.",
                    "I am a ring of giant standing stones.",
                    "I stand on Salisbury Plain in England."
                ]
            },

            {
                answer: "Leaning Tower of Pisa",
                level: "easy",
                accepted: ["leaning tower of pisa", "the leaning tower of pisa", "tower of pisa", "leaning tower", "pisa tower", "pisa"],
                clues: [
                    "Building me began in 1173 and took about 200 years.",
                    "I am a bell tower for a cathedral.",
                    "Soft ground made me start to tilt while I was being built.",
                    "Engineers stopped me from falling over around the year 2000.",
                    "Tourists love to take photos pretending to hold me up.",
                    "I stand on the Square of Miracles in a city in Tuscany, Italy."
                ]
            },

            {
                answer: "Mount Everest",
                level: "medium",
                accepted: ["mount everest", "everest", "mt everest", "mt. everest", "sagarmatha", "chomolungma"],
                clues: [
                    "I keep growing a few millimetres every year.",
                    "I sit on the border between Nepal and China.",
                    "I am part of the Himalayas.",
                    "Edmund Hillary and Tenzing Norgay first reached my top in 1953.",
                    "My summit is about 8,849 metres above sea level.",
                    "I am the highest mountain on Earth."
                ]
            },

            {
                answer: "Grand Canyon",
                level: "medium",
                accepted: ["grand canyon", "the grand canyon"],
                clues: [
                    "My oldest rocks are almost two billion years old.",
                    "I became a national park in 1919.",
                    "I am about 1.8 kilometres deep at my deepest point.",
                    "The Colorado River carved me over millions of years.",
                    "I am a giant gorge of red and orange rock.",
                    "I am the most famous natural wonder of Arizona, USA."
                ]
            },

            {
                answer: "Niagara Falls",
                level: "hard",
                accepted: ["niagara falls", "niagara", "the niagara falls", "niagra falls"],
                clues: [
                    "I was shaped by glaciers at the end of the last Ice Age.",
                    "I am made up of three parts.",
                    "My biggest part is shaped like a horseshoe.",
                    "The Maid of the Mist boats take visitors close to me.",
                    "I sit on the border of Canada and the USA.",
                    "I am a huge waterfall between Lake Erie and Lake Ontario."
                ]
            },

            {
                answer: "Angkor Wat",
                level: "hard",
                accepted: ["angkor wat", "angkor", "angkor vat", "ankor wat"],
                clues: [
                    "I was built in the early 12th century.",
                    "I was first a Hindu temple and later became Buddhist.",
                    "I am the largest religious monument in the world.",
                    "King Suryavarman II built me to honour the god Vishnu.",
                    "My image appears on my country's national flag.",
                    "I stand near the city of Siem Reap in Cambodia."
                ]
            },

            {
                answer: "Burj Khalifa",
                level: "medium",
                accepted: ["burj khalifa", "the burj khalifa", "burj dubai", "burj", "burj kalifa"],
                clues: [
                    "I opened in 2010.",
                    "My shape was inspired by a desert flower.",
                    "I am more than 800 metres tall.",
                    "Tom Cruise climbed my outside in a Mission: Impossible film.",
                    "A giant dancing fountain plays at my feet.",
                    "I am the record-breaking skyscraper of Dubai."
                ]
            },

            {
                answer: "Sagrada Familia",
                level: "hard",
                accepted: ["sagrada familia", "la sagrada familia", "sagrada família", "sagrada"],
                clues: [
                    "My construction began in 1882.",
                    "I am still not finished after well over 100 years.",
                    "My architect worked on me until he died in 1926.",
                    "Antoni Gaudí designed me.",
                    "I am a giant basilica with many tall, decorated spires.",
                    "I am the most famous church in Barcelona, Spain."
                ]
            },

            {
                answer: "Golden Gate Bridge",
                level: "medium",
                accepted: ["golden gate bridge", "the golden gate bridge", "golden gate"],
                clues: [
                    "I opened in 1937.",
                    "I am a suspension bridge.",
                    "When I opened, I had the longest main span in the world.",
                    "My famous colour is called International Orange.",
                    "Fog often rolls in and hides my towers.",
                    "I connect San Francisco to Marin County in California."
                ]
            }
        ]
    },

    // ---------- 11 / HISTORY LEGENDS ----------

    "History Legends": {
        icon: "👑",
        color: "#f5c6c6",
        tagline: "People who changed the course of history.",
        question: "Who am I?",
        description: "Guess the historical figure using six clues.",
        placeholder: "Who is it?",

        mysteries: [
            {
                answer: "Cleopatra",
                level: "easy",
                accepted: ["cleopatra", "cleopatra vii"],
                clues: [
                    "I was born around 69 BC in a city famous for its great library.",
                    "My family were Macedonian Greeks who ruled a land along the Nile for about 300 years.",
                    "I was reportedly the first ruler of my dynasty to learn to speak Egyptian.",
                    "I formed alliances with Julius Caesar and later with Mark Antony.",
                    "I was the last active pharaoh of the Ptolemaic Kingdom of Egypt.",
                    "I'm the Egyptian queen played by Elizabeth Taylor in a famous 1963 film."
                ]
            },

            {
                answer: "Albert Einstein",
                level: "easy",
                accepted: ["albert einstein", "einstein"],
                clues: [
                    "I was born in Ulm in 1879 and later gave up my German citizenship.",
                    "I worked as a patent clerk in Bern while doing physics in my spare time.",
                    "In 1905, my 'miracle year', I published four groundbreaking papers.",
                    "I won the 1921 Nobel Prize in Physics for explaining the photoelectric effect.",
                    "I developed the theories of special and general relativity.",
                    "My most famous equation is E = mc², and my name has become a word for genius."
                ]
            },

            {
                answer: "William Shakespeare",
                level: "easy",
                accepted: ["william shakespeare", "shakespeare"],
                clues: [
                    "I was born in 1564 in a market town on the River Avon in England.",
                    "I married Anne Hathaway when I was just 18 years old.",
                    "I was an actor and part-owner of a London company, the Lord Chamberlain's Men.",
                    "Many of my plays were first performed at the Globe Theatre.",
                    "I wrote 154 sonnets and around 39 plays, including Macbeth and Othello.",
                    "I wrote 'Romeo and Juliet' and 'Hamlet', with its line 'To be, or not to be'."
                ]
            },

            {
                answer: "Marie Curie",
                level: "medium",
                accepted: ["marie curie", "curie", "madame curie", "marie sklodowska curie", "maria sklodowska"],
                clues: [
                    "I was born in Warsaw in 1867 and studied at a secret 'Flying University'.",
                    "I moved to Paris to study physics and mathematics at the Sorbonne.",
                    "I married a French physicist, and we worked side by side in our laboratory.",
                    "I discovered two new elements and named one, polonium, after my homeland.",
                    "I was the first woman to win a Nobel Prize, and I later won a second one.",
                    "I'm the famous Polish-French scientist who pioneered research on radioactivity."
                ]
            },

            {
                answer: "Genghis Khan",
                level: "hard",
                accepted: ["genghis khan", "chinggis khan", "genghis", "chingis khan"],
                clues: [
                    "I was born around 1162 on the windswept steppes of Central Asia.",
                    "My birth name was Temüjin, and my father was a tribal chief.",
                    "In 1206 I united the nomadic tribes of my homeland under one rule.",
                    "I founded an empire that became the largest contiguous land empire in history.",
                    "My grandson Kublai Khan founded the Yuan dynasty in China.",
                    "I'm the founder and first Great Khan of the Mongol Empire."
                ]
            },

            {
                answer: "Isaac Newton",
                level: "easy",
                accepted: ["isaac newton", "newton", "sir isaac newton"],
                clues: [
                    "I was born on Christmas Day 1642 (old calendar) in Lincolnshire, England.",
                    "I studied at Trinity College, Cambridge, and later became a professor there.",
                    "I built the first practical reflecting telescope.",
                    "I later served as Warden and then Master of the Royal Mint in London.",
                    "My book 'Principia' set out my three laws of motion.",
                    "Legend says a falling apple inspired my law of universal gravitation."
                ]
            },

            {
                answer: "Napoleon Bonaparte",
                level: "easy",
                accepted: ["napoleon bonaparte", "napoleon", "bonaparte", "napoleon i"],
                clues: [
                    "I was born in 1769 on the Mediterranean island of Corsica.",
                    "I rose quickly as an artillery officer during the French Revolution.",
                    "My civil code of laws still influences legal systems around the world.",
                    "I crowned myself Emperor of the French in 1804 at Notre-Dame.",
                    "I was exiled first to Elba and finally to Saint Helena.",
                    "My final defeat came at the Battle of Waterloo in 1815."
                ]
            },

            {
                answer: "Confucius",
                level: "hard",
                accepted: ["confucius", "kongzi", "kong fuzi", "kong qiu"],
                clues: [
                    "I lived around 551–479 BC in the state of Lu, in today's Shandong.",
                    "I worked as an official and a teacher, and I had many devoted disciples.",
                    "I taught that rulers should govern by moral example rather than by force.",
                    "My followers collected my sayings in a book called the Analects.",
                    "I taught: what you do not wish for yourself, do not do to others.",
                    "I'm China's most famous philosopher; my ideas shaped all of East Asia."
                ]
            },

            {
                answer: "Mahatma Gandhi",
                level: "easy",
                accepted: ["mahatma gandhi", "gandhi", "mohandas gandhi", "mohandas karamchand gandhi", "bapu"],
                clues: [
                    "I was born in 1869 in Porbandar, a coastal town in western India.",
                    "I studied law in London, then worked as a lawyer in South Africa for 20 years.",
                    "I developed 'satyagraha', a method of nonviolent resistance.",
                    "In 1930 I led the Salt March to protest the British tax on salt.",
                    "I spun my own thread and wore simple homespun cloth.",
                    "I'm called the 'Father of the Nation' in India; my birthday is a national holiday."
                ]
            },

            {
                answer: "Nelson Mandela",
                level: "medium",
                accepted: ["nelson mandela", "mandela", "madiba"],
                clues: [
                    "I was born in 1918 in the Eastern Cape; my birth name means 'troublemaker'.",
                    "I trained as a lawyer and opened my country's first Black law firm with Oliver Tambo.",
                    "I spent 27 years in prison, many of them on Robben Island.",
                    "I shared the 1993 Nobel Peace Prize with F. W. de Klerk.",
                    "In 1994 I became my country's first Black president.",
                    "I'm South Africa's anti-apartheid hero, and 18 July is my international day."
                ]
            },

            {
                answer: "Abraham Lincoln",
                level: "easy",
                accepted: ["abraham lincoln", "lincoln", "abe lincoln"],
                clues: [
                    "I was born in 1809 in a one-room log cabin in Kentucky.",
                    "I was largely self-taught and became a lawyer in Illinois.",
                    "I became nationally known through my 1858 debates with Stephen Douglas.",
                    "I led my country through its Civil War.",
                    "I issued the Emancipation Proclamation and gave the Gettysburg Address.",
                    "I was the 16th US president; my face is on the penny and the $5 bill."
                ]
            },

            {
                answer: "Julius Caesar",
                level: "medium",
                accepted: ["julius caesar", "caesar", "gaius julius caesar"],
                clues: [
                    "I was born around 100 BC into an old patrician family in Rome.",
                    "As a young man I was kidnapped by pirates and held for ransom.",
                    "I formed the First Triumvirate with Pompey and Crassus.",
                    "I conquered Gaul and wrote my own account of those wars.",
                    "In 49 BC I crossed the Rubicon River, starting a civil war.",
                    "I'm the Roman dictator who said 'Veni, vidi, vici'; July is named after me."
                ]
            },

            {
                answer: "Joan of Arc",
                level: "hard",
                accepted: ["joan of arc", "jeanne d'arc", "saint joan", "joan"],
                clues: [
                    "I was born around 1412 to a farming family in Domrémy, in north-east France.",
                    "As a teenager I said I heard the voices of saints guiding me.",
                    "I persuaded the uncrowned Charles VII to let me join his army.",
                    "In 1429 I helped lift the siege of Orléans in the Hundred Years' War.",
                    "I stood beside Charles VII when he was crowned at Reims Cathedral.",
                    "I'm a patron saint of France, nicknamed 'the Maid of Orléans'."
                ]
            },

            {
                answer: "Charles Darwin",
                level: "medium",
                accepted: ["charles darwin", "darwin"],
                clues: [
                    "I was born in Shrewsbury, England, on the very same day as Abraham Lincoln.",
                    "I began studying medicine in Edinburgh but disliked it and left.",
                    "I sailed around the world for five years aboard HMS Beagle.",
                    "Finches and tortoises of the Galápagos Islands helped shape my ideas.",
                    "In 1859 I published 'On the Origin of Species'.",
                    "I'm the naturalist behind the theory of evolution by natural selection."
                ]
            },

            {
                answer: "Galileo Galilei",
                level: "hard",
                accepted: ["galileo galilei", "galileo", "galilei"],
                clues: [
                    "I was born in Pisa in 1564, the same year as William Shakespeare.",
                    "I studied how pendulums swing and how objects fall.",
                    "In 1609 I built an improved telescope and turned it to the night sky.",
                    "I discovered the four largest moons of Jupiter.",
                    "I defended the idea that Earth orbits the Sun and was tried by the Inquisition.",
                    "I'm the Italian astronomer often called the 'father of modern science'."
                ]
            },

            {
                answer: "Queen Victoria",
                level: "hard",
                accepted: ["queen victoria", "victoria"],
                clues: [
                    "I was born in 1819 at Kensington Palace in London.",
                    "I came to the throne at just 18 years old, in 1837.",
                    "I married my cousin, Prince Albert, and we had nine children.",
                    "With grandchildren on many thrones, I was called the 'grandmother of Europe'.",
                    "In 1876 I was also given the title Empress of India.",
                    "I reigned for 63 years, and a whole era of British history is named after me."
                ]
            },

            {
                answer: "Marco Polo",
                level: "hard",
                accepted: ["marco polo"],
                clues: [
                    "I was born around 1254 into a merchant family in Venice.",
                    "As a teenager I set out on a long journey east with my father and uncle.",
                    "I traveled along the Silk Road across Asia.",
                    "I served at the court of Kublai Khan for about 17 years.",
                    "While held prisoner in Genoa, I dictated my adventures to a fellow prisoner.",
                    "A pool game is named after me: one player calls my first name, others my surname."
                ]
            },

            {
                answer: "Martin Luther King Jr.",
                level: "medium",
                accepted: ["martin luther king jr", "martin luther king", "mlk", "dr king", "mlk jr"],
                clues: [
                    "I was born in Atlanta in 1929 and became a Baptist minister like my father.",
                    "I earned a doctorate in theology from Boston University.",
                    "I led the Montgomery bus boycott after Rosa Parks was arrested.",
                    "In 1964 I became the youngest man to win the Nobel Peace Prize up to that time.",
                    "I gave a famous speech at the 1963 March on Washington.",
                    "The most famous words of my speech were 'I have a dream'."
                ]
            },

            {
                answer: "Nikola Tesla",
                level: "medium",
                accepted: ["nikola tesla", "tesla"],
                clues: [
                    "I was born in 1856 to Serbian parents in a village in today's Croatia.",
                    "I moved to New York in 1884 and briefly worked for Thomas Edison.",
                    "I invented an induction motor powered by alternating current.",
                    "I teamed up with George Westinghouse to promote AC power over Edison's DC.",
                    "I dreamed of wireless power and built a giant tower on Long Island.",
                    "A unit of magnetic flux density and a famous electric-car company bear my name."
                ]
            },

            {
                answer: "Alexander the Great",
                level: "medium",
                accepted: ["alexander the great", "alexander", "alexander iii of macedon"],
                clues: [
                    "I was born in Pella in 356 BC, the son of King Philip II.",
                    "As a boy, I was tutored by the philosopher Aristotle.",
                    "I tamed a wild horse named Bucephalus that no one else could ride.",
                    "I became king at 20 and was never defeated in battle.",
                    "I founded many cities; the most famous, in Egypt, still carries my name.",
                    "I'm the Macedonian king whose empire stretched from Greece to India."
                ]
            }
        ]
    },

    // ---------- 12 / INVENTIONS & SCIENCE ----------

    "Inventions & Science": {
        icon: "💡",
        color: "#fff0a0",
        tagline: "Big ideas that changed everyday life.",
        question: "What invention am I?",
        description: "Guess the invention or discovery using six clues.",
        placeholder: "What is it?",

        mysteries: [
            {
                answer: "Light Bulb",
                level: "easy",
                accepted: ["light bulb", "the light bulb", "lightbulb", "electric light", "incandescent light bulb", "bulb", "light bulbs"],
                clues: [
                    "Many inventors worked on me during the 1800s.",
                    "Inside my glass, a thin filament heats up.",
                    "My early versions needed air removed from inside the glass.",
                    "Thomas Edison made a long-lasting, practical version of me around 1879.",
                    "In cartoons, I appear above a head when someone has an idea.",
                    "You screw me into a lamp to brighten a dark room."
                ]
            },

            {
                answer: "Penicillin",
                level: "hard",
                accepted: ["penicillin", "penicilin"],
                clues: [
                    "I was discovered partly by accident in a London laboratory.",
                    "I come from a mould.",
                    "Alexander Fleming noticed me in 1928.",
                    "I was mass-produced during World War II and saved many soldiers.",
                    "I kill bacteria, and some people are allergic to me.",
                    "I was the first widely used antibiotic."
                ]
            },

            {
                answer: "Internet",
                level: "easy",
                accepted: ["internet", "the internet", "the net"],
                clues: [
                    "I grew out of a US military research network called ARPANET.",
                    "I rely on rules called TCP/IP to send data in small packets.",
                    "Undersea cables carry most of my traffic between continents.",
                    "The World Wide Web runs on top of me.",
                    "You connect to me with Wi-Fi or mobile data.",
                    "Without me, there would be no email, websites or social media."
                ]
            },

            {
                answer: "Telephone",
                level: "easy",
                accepted: ["telephone", "the telephone", "phone", "landline", "the phone"],
                clues: [
                    "I was patented in the USA in 1876.",
                    "I turned sound into electrical signals sent through wires.",
                    "Alexander Graham Bell is credited with inventing me.",
                    "My first words were said to be 'Mr Watson, come here'.",
                    "For a long time I had a rotary dial or number buttons and a cord.",
                    "You pick me up and say 'Hello?' to talk to someone far away."
                ]
            },

            {
                answer: "Printing Press",
                level: "hard",
                accepted: ["printing press", "the printing press", "printing", "press", "movable type"],
                clues: [
                    "I was developed in Europe around 1440.",
                    "An earlier version of my idea already existed in China and Korea.",
                    "I used small metal letters that could be moved and reused.",
                    "My inventor, Johannes Gutenberg, used me to make a famous Bible.",
                    "I helped spread books and ideas across Europe very quickly.",
                    "I put ink on paper mechanically, long before office machines existed."
                ]
            },

            {
                answer: "Vaccine",
                level: "medium",
                accepted: ["vaccine", "vaccines", "a vaccine", "vaccination", "the vaccine", "jab"],
                clues: [
                    "I teach your body to defend itself before it meets an enemy.",
                    "Edward Jenner developed my first version in 1796.",
                    "His work used cowpox to protect people from smallpox.",
                    "Thanks to me, smallpox was completely wiped out.",
                    "I am usually given as an injection, often to babies and children.",
                    "Doctors give me to protect you from diseases like measles and polio."
                ]
            },

            {
                answer: "Wheel",
                level: "easy",
                accepted: ["wheel", "the wheel", "wheels"],
                clues: [
                    "I was invented about 5,500 years ago in Mesopotamia.",
                    "Potters may have used me before anyone used me for transport.",
                    "I work best with an axle through my centre.",
                    "Ancient armies rode into battle on chariots that used me.",
                    "People say 'don't reinvent me' when something already works.",
                    "I am round and help carts, cars and bicycles roll."
                ]
            },

            {
                answer: "Airplane",
                level: "easy",
                accepted: ["airplane", "aeroplane", "plane", "the airplane", "the aeroplane", "aircraft"],
                clues: [
                    "My first successful powered flight lasted only 12 seconds.",
                    "It happened in 1903 at Kitty Hawk, North Carolina.",
                    "The Wright brothers built me.",
                    "My wings create lift as I speed forward.",
                    "Today I carry millions of passengers around the world.",
                    "You fly in me when you go on holiday abroad."
                ]
            },

            {
                answer: "Electricity",
                level: "medium",
                accepted: ["electricity", "electric power", "electrical energy"],
                clues: [
                    "Ancient Greeks noticed my effects by rubbing amber.",
                    "Benjamin Franklin studied me with a kite in a storm.",
                    "Michael Faraday found ways to generate me with magnets.",
                    "I am measured in volts, amps and watts.",
                    "Lightning is a natural form of me.",
                    "I flow through wires to power your lights and charge your phone."
                ]
            },

            {
                answer: "Steam Engine",
                level: "hard",
                accepted: ["steam engine", "the steam engine", "steam engines"],
                clues: [
                    "I was first used to pump water out of mines.",
                    "Thomas Newcomen built an early version of me in 1712.",
                    "James Watt greatly improved me in the 1760s and 1770s.",
                    "I powered the factories of the Industrial Revolution.",
                    "I burn coal to boil water and use the pressure to move pistons.",
                    "I powered old trains that went 'choo-choo' and puffed clouds."
                ]
            },

            {
                answer: "Computer",
                level: "medium",
                accepted: ["computer", "the computer", "computers", "pc", "personal computer"],
                clues: [
                    "Charles Babbage designed a mechanical version of me in the 1800s.",
                    "Alan Turing described the theory behind me in 1936.",
                    "My early electronic versions filled whole rooms.",
                    "I work by processing ones and zeros.",
                    "I have a processor, memory and usually a keyboard and screen.",
                    "Laptops and desktops are both types of me."
                ]
            },

            {
                answer: "Television",
                level: "easy",
                accepted: ["television", "tv", "the television", "the tv", "telly"],
                clues: [
                    "John Logie Baird demonstrated an early version of me in 1926.",
                    "My early pictures were only in black and white.",
                    "I became popular in homes in the 1950s.",
                    "About 600 million people watched the 1969 Moon landing on me.",
                    "You change my channels with a remote control.",
                    "Families sit on the sofa and watch shows and the news on me."
                ]
            },

            {
                answer: "Camera",
                level: "easy",
                accepted: ["camera", "the camera", "cameras", "photo camera"],
                clues: [
                    "My ancestor was a dark room where a tiny hole projected an image.",
                    "The oldest surviving photo taken with me dates from the 1820s.",
                    "Kodak made me popular with ordinary people.",
                    "I have a lens, a shutter and a flash.",
                    "Today almost every smartphone has me built in.",
                    "You use me to take photos and selfies."
                ]
            },

            {
                answer: "Radio",
                level: "medium",
                accepted: ["radio", "the radio", "wireless"],
                clues: [
                    "Heinrich Hertz proved my invisible waves exist.",
                    "Guglielmo Marconi sent signals with me across the Atlantic in 1901.",
                    "I was used to call for help from the Titanic.",
                    "I am tuned to frequencies called AM and FM.",
                    "DJs play music and talk on me.",
                    "Many people listen to me in the car."
                ]
            },

            {
                answer: "Telescope",
                level: "medium",
                accepted: ["telescope", "the telescope", "telescopes"],
                clues: [
                    "I first appeared in the Netherlands around 1608.",
                    "I use lenses or mirrors to collect light.",
                    "Galileo used me to discover four moons of Jupiter.",
                    "Isaac Newton built a version of me with a curved mirror.",
                    "A famous one named Hubble orbits the Earth.",
                    "Astronomers use me to see faraway stars and planets."
                ]
            },

            {
                answer: "Microscope",
                level: "medium",
                accepted: ["microscope", "the microscope", "microscopes"],
                clues: [
                    "Dutch spectacle makers built my early versions around 1600.",
                    "Antonie van Leeuwenhoek used me to see bacteria in the 1670s.",
                    "Robert Hooke used me and named the 'cells' he saw.",
                    "I use lenses to magnify tiny things.",
                    "Biology students put glass slides under me.",
                    "I let you see things too small for the naked eye."
                ]
            },

            {
                answer: "Battery",
                level: "hard",
                accepted: ["electric battery", "battery", "batteries", "the battery", "a battery"],
                clues: [
                    "Alessandro Volta built my first version around 1800.",
                    "My first version was a stack of metal discs and soaked cardboard.",
                    "A unit of electricity, the volt, is named after my inventor.",
                    "I turn chemical energy into electrical energy.",
                    "I have a plus end and a minus end.",
                    "I power your TV remote, and your phone needs me recharged daily."
                ]
            },

            {
                answer: "DNA Double Helix",
                level: "hard",
                accepted: ["dna double helix", "dna", "double helix", "the double helix", "dna structure"],
                clues: [
                    "My structure was revealed in 1953.",
                    "Rosalind Franklin's X-ray photos were key to finding me.",
                    "Watson and Crick described my twisted shape.",
                    "My shape looks like a spiral ladder.",
                    "My rungs are pairs of bases: A with T, and C with G.",
                    "I carry the genetic code inside the cells of all living things."
                ]
            },

            {
                answer: "Gravity",
                level: "medium",
                accepted: ["gravity", "law of gravity", "gravitation", "theory of gravity", "universal gravitation"],
                clues: [
                    "Einstein later explained me as the bending of space and time.",
                    "Isaac Newton wrote my famous law in 1687.",
                    "Legend says a falling apple inspired Newton to think about me.",
                    "I keep the Moon going around the Earth.",
                    "Astronauts in orbit float because they are in free fall around me.",
                    "I am the force that pulls everything down to the ground."
                ]
            },

            {
                answer: "Compass",
                level: "hard",
                accepted: ["compass", "the compass", "magnetic compass"],
                clues: [
                    "I was first invented in ancient China.",
                    "Early versions of me used a naturally magnetic stone called lodestone.",
                    "Sailors used me during the Age of Exploration.",
                    "My needle lines up with the Earth's magnetic field.",
                    "I show the four directions: N, E, S and W.",
                    "Hikers use me with a map to find north."
                ]
            }
        ]
    },

    // ---------- 13 / ART & ARTISTS ----------

    "Art & Artists": {
        icon: "🎨",
        color: "#e5c6f5",
        tagline: "Masterpieces and the minds behind them.",
        question: "Who or what am I?",
        description: "Guess the artist or artwork using six clues.",
        placeholder: "Which artist or artwork?",

        mysteries: [
            {
                answer: "Vincent van Gogh",
                level: "easy",
                accepted: ["vincent van gogh", "van gogh", "vincent"],
                clues: [
                    "I was born in 1853 in the Netherlands, the son of a pastor.",
                    "Before painting, I worked for an art dealer and as a preacher.",
                    "My brother Theo supported me with money and hundreds of letters.",
                    "In Arles, in the south of France, I painted my famous sunflowers.",
                    "I sold very few paintings while alive; today my works sell for millions.",
                    "I painted 'The Starry Night', and a museum in Amsterdam is dedicated to me."
                ]
            },

            {
                answer: "Frida Kahlo",
                level: "easy",
                accepted: ["frida kahlo", "frida", "kahlo"],
                clues: [
                    "I was born in 1907 in Coyoacán, near Mexico City.",
                    "I started painting while recovering from a bus accident as a teenager.",
                    "I married the famous muralist Diego Rivera — twice.",
                    "Most of my works are self-portraits, often with monkeys, parrots and flowers.",
                    "My portraits show my striking unibrow and traditional Tehuana dresses.",
                    "I'm Mexico's most famous female painter; my Blue House is now a museum."
                ]
            },

            {
                answer: "Pablo Picasso",
                level: "easy",
                accepted: ["pablo picasso", "picasso"],
                clues: [
                    "I was born in Málaga, Spain, in 1881 and spent most of my life in France.",
                    "My early 'Blue Period' paintings show sad figures in shades of blue.",
                    "Together with Georges Braque, I founded Cubism.",
                    "My 1907 painting 'Les Demoiselles d'Avignon' shocked the art world.",
                    "I created tens of thousands of works: paintings, sculptures, ceramics and more.",
                    "I'm the Spanish artist known by my first name, Pablo, and my mother's surname."
                ]
            },

            {
                answer: "Leonardo da Vinci",
                level: "easy",
                accepted: ["leonardo da vinci", "leonardo", "da vinci"],
                clues: [
                    "I was born in 1452 near a small town in Tuscany, Italy.",
                    "I trained in Florence in the workshop of Andrea del Verrocchio.",
                    "My notebooks, written in mirror script, are full of flying machines.",
                    "I drew the 'Vitruvian Man', showing the proportions of the human body.",
                    "I painted 'The Last Supper' on a monastery wall in Milan.",
                    "I'm the Renaissance genius who painted the 'Mona Lisa'."
                ]
            },

            {
                answer: "Michelangelo",
                level: "medium",
                accepted: ["michelangelo", "michelangelo buonarroti", "buonarroti"],
                clues: [
                    "I was born in 1475 in Caprese, a village in Tuscany.",
                    "I saw myself as a sculptor first, though I was also a painter and architect.",
                    "As a young man I carved the 'Pietà', now in St. Peter's Basilica.",
                    "My marble statue of David stands over five metres tall in Florence.",
                    "I became chief architect of St. Peter's Basilica and designed its dome.",
                    "I spent four years painting the ceiling of the Sistine Chapel."
                ]
            },

            {
                answer: "Claude Monet",
                level: "medium",
                accepted: ["claude monet", "monet"],
                clues: [
                    "I was born in Paris in 1840 but grew up in Le Havre, in Normandy.",
                    "I loved painting outdoors to capture changing light and weather.",
                    "My painting 'Impression, Sunrise' gave a whole art movement its name.",
                    "I painted series of haystacks and Rouen Cathedral at different times of day.",
                    "I built a Japanese-style bridge and a pond in my garden at Giverny.",
                    "I'm the French Impressionist famous for my huge 'Water Lilies' paintings."
                ]
            },

            {
                answer: "Salvador Dalí",
                level: "medium",
                accepted: ["salvador dali", "dali"],
                clues: [
                    "I was born in 1904 in Figueres, in Catalonia, Spain.",
                    "I studied at the Royal Academy of Fine Arts in Madrid but was expelled.",
                    "I joined the Surrealist movement in Paris around 1929.",
                    "I worked with Walt Disney on a short film called 'Destino'.",
                    "My long, upturned moustache was my famous trademark.",
                    "I painted 'The Persistence of Memory', with its melting clocks."
                ]
            },

            {
                answer: "Rembrandt",
                level: "hard",
                accepted: ["rembrandt", "rembrandt van rijn"],
                clues: [
                    "I was born in Leiden in 1606, the son of a miller.",
                    "I worked mostly in Amsterdam during the Dutch Golden Age.",
                    "I was a master of dramatic light and shadow, known as chiaroscuro.",
                    "I painted, drew and etched dozens of self-portraits during my life.",
                    "My famous group portrait 'The Night Watch' hangs in the Rijksmuseum.",
                    "I'm the Dutch master surnamed van Rijn, but everyone uses my first name."
                ]
            },

            {
                answer: "Andy Warhol",
                level: "medium",
                accepted: ["andy warhol", "warhol"],
                clues: [
                    "I was born in Pittsburgh in 1928 to parents from today's Slovakia.",
                    "I first worked as a successful commercial illustrator in New York.",
                    "My New York studio was called The Factory.",
                    "I made colorful silkscreen portraits of Marilyn Monroe and other celebrities.",
                    "I'm credited with saying everyone will be world-famous for 15 minutes.",
                    "I'm the king of Pop Art, famous for my paintings of Campbell's soup cans."
                ]
            },

            {
                answer: "Mona Lisa",
                level: "easy",
                accepted: ["mona lisa", "la gioconda", "gioconda", "la joconde"],
                clues: [
                    "I'm a portrait painted in oil on a poplar wood panel in the early 1500s.",
                    "I'm believed to show Lisa Gherardini, wife of a Florentine silk merchant.",
                    "In 1911 I was stolen from my museum and missing for two years.",
                    "I sit behind bulletproof glass and draw millions of visitors a year.",
                    "I hang in the Louvre in Paris, and my smile is famously mysterious.",
                    "I'm Leonardo da Vinci's most famous portrait."
                ]
            },

            {
                answer: "The Starry Night",
                level: "easy",
                accepted: ["the starry night", "starry night"],
                clues: [
                    "I was painted in June 1889 in the south of France.",
                    "My artist painted me at Saint-Rémy, inspired by the view from his window.",
                    "A dark, flame-like cypress tree rises in my foreground.",
                    "Above a sleeping village, my night sky swirls in dramatic curls.",
                    "I hang in the Museum of Modern Art (MoMA) in New York.",
                    "I'm Van Gogh's most famous painting, full of glowing stars and a crescent moon."
                ]
            },

            {
                answer: "The Scream",
                level: "easy",
                accepted: ["the scream", "scream"],
                clues: [
                    "I was first made in 1893, and several painted and pastel versions of me exist.",
                    "My artist described sensing an endless cry passing through nature at sunset.",
                    "My background shows a fiery orange sky over a fjord near Oslo.",
                    "One of my pastel versions sold for about $120 million in 2012.",
                    "I was created by the Norwegian artist Edvard Munch.",
                    "I show a figure on a bridge clutching its face, mouth wide open in horror."
                ]
            },

            {
                answer: "The Creation of Adam",
                level: "medium",
                accepted: ["the creation of adam", "creation of adam"],
                clues: [
                    "I was painted in fresco around 1511 in Rome.",
                    "I'm one scene from a series telling stories from the Book of Genesis.",
                    "I show a reclining man reaching toward an elderly bearded figure.",
                    "The almost-touching fingers at my center are endlessly copied and parodied.",
                    "I'm part of the ceiling of the Sistine Chapel in Vatican City.",
                    "Michelangelo painted me, showing God giving life to the first man."
                ]
            },

            {
                answer: "The Last Supper",
                level: "medium",
                accepted: ["the last supper", "last supper", "il cenacolo"],
                clues: [
                    "I was painted in the 1490s directly on a wall, not on canvas.",
                    "My artist experimented with paint on dry plaster, so I began flaking early.",
                    "I'm in the dining hall of the Santa Maria delle Grazie convent in Milan.",
                    "I show thirteen men seated along one side of a long table.",
                    "I capture the moment Jesus says one of his apostles will betray him.",
                    "I'm Leonardo da Vinci's famous mural of Jesus's final meal."
                ]
            },

            {
                answer: "Guernica",
                level: "hard",
                accepted: ["guernica", "gernika"],
                clues: [
                    "I was painted in 1937 for the Spanish pavilion at a world's fair in Paris.",
                    "I'm huge, over 7 metres wide, and painted only in black, white and grey.",
                    "I show a screaming horse, a bull and a grieving mother.",
                    "I'm a protest against the bombing of a Basque town in the Spanish Civil War.",
                    "I hang in the Reina Sofía museum in Madrid.",
                    "I'm Picasso's most famous anti-war painting, named after that town."
                ]
            },

            {
                answer: "The Birth of Venus",
                level: "hard",
                accepted: ["the birth of venus", "birth of venus"],
                clues: [
                    "I was painted in the mid-1480s in Florence, on canvas, unusual at the time.",
                    "I may have been made for a member of the powerful Medici family.",
                    "I show a goddess arriving at the shore, standing on a giant scallop shell.",
                    "Wind gods blow her to land while a nymph waits with a flowery cloak.",
                    "I hang in the Uffizi Gallery in Florence.",
                    "I'm Botticelli's masterpiece showing the Roman goddess of love."
                ]
            },

            {
                answer: "The Great Wave",
                level: "hard",
                accepted: ["the great wave", "great wave", "the great wave off kanagawa", "great wave off kanagawa"],
                clues: [
                    "I'm a Japanese woodblock print made around 1831.",
                    "I belong to a series called 'Thirty-Six Views of Mount Fuji'.",
                    "My bold blue came from a newly imported pigment, Prussian blue.",
                    "Three fishing boats struggle beneath my towering, claw-like crest.",
                    "Snow-capped Mount Fuji looks tiny in my background.",
                    "I'm Hokusai's most famous print: a huge curling wave off Kanagawa."
                ]
            },

            {
                answer: "The Thinker",
                level: "medium",
                accepted: ["the thinker", "thinker", "le penseur"],
                clues: [
                    "I was first designed around 1880 as part of a huge bronze door.",
                    "That door, 'The Gates of Hell', was inspired by Dante's 'Divine Comedy'.",
                    "I was originally meant to represent the poet Dante himself.",
                    "I'm a bronze man sitting with my chin resting on my hand.",
                    "Many casts of me exist; a famous one sits at the Musée Rodin in Paris.",
                    "I'm Auguste Rodin's famous sculpture of a man lost in deep thought."
                ]
            },

            {
                answer: "The Kiss",
                level: "hard",
                accepted: ["the kiss", "kiss", "der kuss"],
                clues: [
                    "I was painted in 1907–1908 in Vienna.",
                    "I'm the high point of my artist's 'Golden Period'.",
                    "Real gold leaf shimmers across my surface.",
                    "I show a couple in a tender embrace at the edge of a flowery meadow.",
                    "I'm displayed at the Belvedere museum in Vienna.",
                    "I'm Gustav Klimt's most famous painting, a symbol of romantic love."
                ]
            },

            {
                answer: "American Gothic",
                level: "hard",
                accepted: ["american gothic"],
                clues: [
                    "I was painted in 1930 by an artist from Iowa.",
                    "My background shows a small white house with a pointed upper window.",
                    "That window's architectural style inspired my title.",
                    "I show a stern farmer holding a pitchfork beside a woman.",
                    "My models were the artist's sister and his dentist.",
                    "I'm Grant Wood's famous painting at the Art Institute of Chicago."
                ]
            }
        ]
    }

};
