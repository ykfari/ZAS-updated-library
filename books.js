// ZAS Library Book Collection (554 books)
const books = [
    {
        "title": "Harry Potter and the Philosopher's Stone",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "Eleven-year-old Harry Potter discovers he's a wizard and begins an adventure at Hogwarts School of Witchcraft and Wizardry, learning about his magical heritage and facing dangerous secrets.",
        "coverImage": "images/stone.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Philosopher%27s_Stone",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1FjXJTzRrvNsNiP0dA8WE2S_-mbYjSGxr"
    },
    {
        "title": "Harry Potter and the Chamber of Secrets",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "In his second year at Hogwarts, Harry investigates a mysterious message about the Chamber of Secrets being opened, endangering students with a hidden monster inside the school.",
        "coverImage": "images/chamber.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Chamber_of_Secrets",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1o9BQx53WemT1DKW1WFo7JREHtEXpKxc5"
    },
    {
        "title": "Harry Potter and the Prisoner of Azkaban",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "Harry's third year at Hogwarts is threatened by escaped murderer Sirius Black. As sinister prison guards patrol the school, Harry uncovers shocking truths about his past.",
        "coverImage": "images/prison.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Prisoner_of_Azkaban",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1KIAMZQ8eklLjalukZ13p-Nz2Y8OVvSHg"
    },
    {
        "title": "Harry Potter and the Goblet of Fire",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "Harry mysteriously enters the dangerous Triwizard Tournament meant for older students. Facing dragons and dark wizards, he discovers a plot threatening his life and the wizarding world.",
        "coverImage": "images/goblet.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Goblet_of_Fire",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1tAD0k_S7lwdJhLx6snnano0yQezBTI6u"
    },
    {
        "title": "Harry Potter and the Order of the Phoenix",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "As Voldemort returns, Harry joins a secret order fighting dark forces. With the Ministry denying danger and Hogwarts under siege, Harry must learn to protect his mind.",
        "coverImage": "images/pheonix.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Order_of_the_Phoenix",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1ebc-aWPZHZZoBV1ddSLgx-bKUr4H0mXY"
    },
    {
        "title": "Harry Potter and the Half-Blood Prince",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "Harry works with Dumbledore to uncover Voldemort's secrets while suspecting Malfoy of sinister activities. A mysterious potions book and revelations about the past prepare Harry for his destiny.",
        "coverImage": "images/prince.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Half-Blood_Prince",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1uygxyeEHrB7zuGo9d9FmoG-FFMCyOauN"
    },
    {
        "title": "Harry Potter and the Deathly Hallows",
        "author": "J.K. Rowling",
        "genre": "Novel, Fantasy Fiction, Adventure",
        "description": "In the final battle against Voldemort, Harry must find and destroy the remaining Horcruxes. The quest for three legendary objects—the Deathly Hallows—becomes crucial to defeating his enemy.",
        "coverImage": "images/deathly.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Deathly_Hallows",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1uJWQ3ssj_wQQjSSRrT6fi5oalr91VD7s"
    },
    {
        "title": "1984",
        "author": "George Orwell",
        "genre": "Dystopian, Fiction, Classic",
        "description": "In a totalitarian future society, a man struggles to maintain his identity under an oppressive regime that controls information and manipulates truth.",
        "coverImage": "images/1984.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/1984_(play)",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1NqRcHcEJI3ukmZq3nzEmVkOHeoMiCqcP"
    },
    {
        "title": "A History of American Literature",
        "author": "Richard Gray",
        "genre": "Literary Criticism, Reference, Academic",
        "description": "Comprehensive overview of American literary traditions from colonial times to the present, examining diverse voices and cultural movements.",
        "coverImage": "images/american.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL16795227M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1dtLeFij3RhpgEpVTZhWq4xp4AeJSbktW"
    },
    {
        "title": "A Tree Grows In Brooklyn",
        "author": "Betty Smith",
        "genre": "Historical Fiction, Classic, Drama",
        "description": "Young Francie Nolan grows up amid poverty in early 1900s Brooklyn, finding strength in family, education, and her own resilience.",
        "coverImage": "images/tree.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Tree_Grows_in_Brooklyn_(novel)",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1XV4m21ds5eMCxcRoYA8zy-X3He3KWT1B"
    },
    {
        "title": "Adventures of Huckleberry Finn",
        "author": "Mark Twain",
        "genre": "Classic, Adventure, Fiction",
        "description": "Huck Finn and runaway slave Jim journey down the Mississippi River, encountering adventure, danger, and moral dilemmas in pre-Civil War America.",
        "coverImage": "images/finn.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Adventures_of_Huckleberry_Finn",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1d2tR-RmfUir94T2Mzc1EDvU247pYX1_u"
    },
    {
        "title": "American Fairy Tales",
        "author": "L. Frank Baum",
        "genre": "Fantasy, Children's, Short Stories",
        "description": "Collection of whimsical fairy tales set in America, combining magic with modern settings by the author of The Wonderful Wizard of Oz.",
        "coverImage": "images/fairy.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/American_Fairy_Tales",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1-s7z-xtJPge0OBs_JPYK0rIiA0ByPJ45"
    },
    {
        "title": "American Literature",
        "author": "Various",
        "genre": "Anthology, Reference, Academic",
        "description": "Anthology of American literature spanning multiple periods and styles, featuring influential works from diverse authors throughout American history.",
        "coverImage": "images/literature.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/American_literature",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1dtLeFij3RhpgEpVTZhWq4xp4AeJSbktW"
    },
    {
        "title": "Angels & Demons",
        "author": "Dan Brown",
        "genre": "Mystery, Thriller, Fiction",
        "description": "Robert Langdon races to solve an ancient vendetta in Vatican City, uncovering a conspiracy involving science, religion, and a secret brotherhood.",
        "coverImage": "images/angelsdemons.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Angels_%26_Demons",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1mifDj_xm_iUBa3-JhdZ0qr-__cYMhARl"
    },
    {
        "title": "Anne of Green Gables",
        "author": "L.M. Montgomery",
        "genre": "Children's, Classic, Fiction",
        "description": "Spirited orphan Anne Shirley finds a home with elderly siblings on Prince Edward Island, transforming their lives with her imagination and charm.",
        "coverImage": "images/anne.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Anne_of_Green_Gables",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1aB47IKwF43i3HPSeK8BscLZeVw4veZtw"
    },
    {
        "title": "Around the World in 80 Days",
        "author": "Jules Verne",
        "genre": "Adventure, Classic, Fiction",
        "description": "Eccentric Phileas Fogg wagers he can circumnavigate the globe in eighty days, embarking on an extraordinary journey across continents and cultures.",
        "coverImage": "images/80days.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Around_the_World_in_Eighty_Days",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=10mhvO9yFQImIqI3AKpFpYlQ0k0tl-GmO"
    },
    {
        "title": "Black Beauty",
        "author": "Anna Sewell",
        "genre": "Children's, Classic, Fiction",
        "description": "A horse narrates his life story, revealing experiences with both kindness and cruelty, advocating for compassionate treatment of animals.",
        "coverImage": "images/blackbeauty.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Black_Beauty",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1GVbAwh8G6teu0tbj5uQA4b6UIz1Hfrlo"
    },
    {
        "title": "Catch-22",
        "author": "Joseph Heller",
        "genre": "Satire, Classic, Fiction",
        "description": "Bombardier Yossarian confronts the absurdity of war and bureaucracy while attempting to survive WWII amid circular military logic.",
        "coverImage": "images/catch22.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Catch-22",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1nRXXfmEYBgDaeWQCXSLPqITHsgouoMR1"
    },
    {
        "title": "Creating Characters",
        "author": "Dwight V. Swain",
        "genre": "Reference, Writing, Educational",
        "description": "Practical guide for writers on developing memorable fictional characters with authentic motivations, conflicts, and personal histories.",
        "coverImage": "images/creatingcharacters.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8273005M",
        "downloadUrl": ""
    },
    {
        "title": "Dracula",
        "author": "Bram Stoker",
        "genre": "Horror, Classic, Fiction",
        "description": "Epistolary novel chronicling Count Dracula's attempt to move from Transylvania to England and the battle between him and vampire hunters.",
        "coverImage": "images/dracula.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Dracula",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1aiavoMV3Jn1WUunxjiROU2eUhuu1n_Ct"
    },
    {
        "title": "Eat, Pray, Love",
        "author": "Elizabeth Gilbert",
        "genre": "Memoir, Travel, Spiritual",
        "description": "One woman's journey across Italy, India, and Indonesia seeking pleasure, devotion, and balance after a difficult divorce.",
        "coverImage": "images/eatpray.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Eat,_Pray,_Love",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=15SKqyBmlprYzXPYZWrhotDrj2Xc7TJiC"
    },
    {
        "title": "Frankenstein",
        "author": "Mary Shelley",
        "genre": "Horror, Classic, Fiction",
        "description": "Scientist Victor Frankenstein creates a sentient creature who, rejected by society, seeks vengeance against his creator.",
        "coverImage": "images/frankestein.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Frankenstein",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1d8fkP5NvPEjS3gyhSjPm_5oTeKDEZSr8"
    },
    {
        "title": "Gone with the Wind",
        "author": "Margaret Mitchell",
        "genre": "Historical Fiction, Romance, Classic",
        "description": "Scarlett O'Hara navigates love, loss, and survival during the American Civil War and Reconstruction era in the Southern United States.",
        "coverImage": "images/gonewith.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Gone_with_the_Wind_(novel)",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1ES2hw7vGTN2Yi5x8pY8ZA0uJDHXzkTw0"
    },
    {
        "title": "Gulliver's Travels",
        "author": "Jonathan Swift",
        "genre": "Satire, Adventure, Classic",
        "description": "Lemuel Gulliver's fantastical voyages to strange lands inhabited by tiny people, giants, intellectuals, and horses, satirizing human nature.",
        "coverImage": "images/gulliver.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Gulliver%27s_Travels",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1CnLETjrUB9-j7VyRoUlgzDST9RMOiF-t"
    },
    {
        "title": "Heart of Darkness",
        "author": "Joseph Conrad",
        "genre": "Fiction, Classic, Drama",
        "description": "Marlow recounts his journey up the Congo River into the African interior, where he encounters the enigmatic Kurtz.",
        "coverImage": "images/heartof.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Heart_of_Darkness",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1HscI7RL_6pRRzDx4F9T_bUs8guLcSmJM"
    },
    {
        "title": "How to Write Effective Business English",
        "author": "Fiona Talbot",
        "genre": "Business, Reference, Educational",
        "description": "Practical guide for improving business communication, covering emails, reports, and international correspondence with clarity and precision.",
        "coverImage": "images/businessenglish.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL58627886M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1rqK-otj_7s2uMiaKHY_pl_rFjOx1U6IH"
    },
    {
        "title": "Journey to the Center of the Earth",
        "author": "Jules Verne",
        "genre": "Adventure, Classic, Fiction",
        "description": "Professor Lidenbrock and his nephew discover an ancient manuscript detailing a path to Earth's center, leading to extraordinary underground adventures.",
        "coverImage": "images/journey.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Journey_to_the_Centre_of_the_Earth",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1hXxm0ArDL2d15pwnUKp7zIICnK4-fmLg"
    },
    {
        "title": "Life of Pi",
        "author": "Yann Martel",
        "genre": "Adventure, Fiction, Philosophical",
        "description": "Teenage Pi Patel survives a shipwreck and spends 227 days on a lifeboat with a Bengal tiger, exploring faith and survival.",
        "coverImage": "images/pi.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Life_of_Pi",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1NvBri3gZ3ruOIt2zvM3g0M3DuvaldwzV"
    },
    {
        "title": "Little Women",
        "author": "Louisa May Alcott",
        "genre": "Classic, Fiction, Drama",
        "description": "Four sisters navigate poverty, love, and personal growth during the American Civil War, led by the ambitious writer Jo March.",
        "coverImage": "images/littlewomen.jpeg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Little_Women",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1fCzeHX3J764wm1UxHzBAejGxNFilft-8"
    },
    {
        "title": "McDougal Littell Literature: American Literature",
        "author": "McDougal Littell",
        "genre": "Textbook, Reference, Academic",
        "description": "Comprehensive high school textbook presenting American literary works from various periods with historical context and analytical guidance.",
        "coverImage": "images/mcdougal.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL60312072M",
        "downloadUrl": ""
    },
    {
        "title": "Metamorphosis",
        "author": "Franz Kafka",
        "genre": "Fiction, Classic, Philosophical",
        "description": "Gregor Samsa awakens transformed into a giant insect, exploring themes of alienation as his family reacts with disgust.",
        "coverImage": "images/metamorph.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Metamorphosis",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1T2bJvMARk4E-_2lhxVl0PCvfyfyE_q6y"
    },
    {
        "title": "Narrative of the Life of Frederick Douglass",
        "author": "Frederick Douglass",
        "genre": "Autobiography, Memoir, Historical",
        "description": "Former slave's powerful memoir recounting his journey from bondage to freedom, exposing the brutal reality of American slavery.",
        "coverImage": "images/douglass.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Narrative_of_the_Life_of_Frederick_Douglass",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=10m5_JnceCJoYmYXBXRQzcD6WR8LObrXE"
    },
    {
        "title": "Poetry For Dummies",
        "author": "The Poetry Center, John Timpane",
        "genre": "Reference, Educational, Writing",
        "description": "Accessible guide to reading, writing, and appreciating poetry, covering forms, techniques, and poetic traditions for beginners.",
        "coverImage": "images/poetryfor.jfif",
        "detailsUrl": "https://openlibrary.org/books/OL22984219M",
        "downloadUrl": ""
    },
    {
        "title": "Poetry for Students",
        "author": "Gale Research Company",
        "genre": "Reference, Educational, Academic",
        "description": "Collection of critical analyses of frequently studied poems, providing historical context, themes, and interpretations for students.",
        "coverImage": "images/poetryforstudents.webp",
        "detailsUrl": "https://openlibrary.org/books/OL8145674M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1VmlONygb_gb-UAIADVMRnbAoUzeHBMEl"
    },
    {
        "title": "PS I Still Love You",
        "author": "Jenny Han",
        "genre": "Young Adult, Romance, Fiction",
        "description": "In this sequel, Lara Jean navigates complex relationships as past and present love interests compete for her affection.",
        "coverImage": "images/ps.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/P.S._I_Still_Love_You",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1go2I7HtzV34FKshn2X-JHVBrsfYYildI"
    },
    {
        "title": "P.S. I Love You",
        "author": "Cecelia Ahern",
        "genre": "Romance, Fiction, Drama",
        "description": "Holly receives letters from her deceased husband guiding her through grief toward a new beginning.",
        "coverImage": "images/psilove.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/PS,_I_Love_You_(novel)",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1JUjVYUSHtA1lqAbdEyP4Y2uaLC8sToF_"
    },
    {
        "title": "Robinson Crusoe",
        "author": "Daniel Defoe",
        "genre": "Adventure, Classic, Fiction",
        "description": "Shipwrecked sailor survives alone on a deserted island for years, creating civilization from nothing while confronting nature and solitude.",
        "coverImage": "images/robinson.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Robinson_Crusoe",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1uHBBqfdgtSduv0_SWl9j3r5x8OkLeHdN"
    },
    {
        "title": "Secret Letters of the Monk Who Sold His Ferrari",
        "author": "Robin Sharma",
        "genre": "Self-Help, Spiritual, Fiction",
        "description": "Jonathan embarks on an international adventure discovering ancient wisdom from letters left by Julian Mantle, unlocking secrets to transformation.",
        "coverImage": "images/secretletters.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26533242M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1PufOWSk7v6n4y64BM4pPVSmAmlyJfner"
    },
    {
        "title": "The Best American Short Stories of the Century",
        "author": "John Updike (Editor)",
        "genre": "Short Stories, Anthology, Fiction",
        "description": "Collection of outstanding American short fiction from the twentieth century, selected by John Updike, showcasing diverse voices and styles.",
        "coverImage": "images/americanshort.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Best_American_Short_Stories_of_the_Century",
        "downloadUrl": ""
    },
    {
        "title": "The Call of the Wild",
        "author": "Jack London",
        "genre": "Adventure, Classic, Fiction",
        "description": "Domesticated dog Buck is stolen and sold into harsh service during the Klondike Gold Rush, awakening his primitive instincts.",
        "coverImage": "images/callofthe.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Call_of_the_Wild",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1AoSRoWGGVrggcHQWS20laYJqIH4J__kg"
    },
    {
        "title": "The Girl with the Dragon Tattoo",
        "author": "Stieg Larsson",
        "genre": "Mystery, Thriller, Fiction",
        "description": "Journalist Mikael Blomkvist and hacker Lisbeth Salander investigate a wealthy family's dark past and a decades-old disappearance.",
        "coverImage": "images/dragontattoo.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Girl_with_the_Dragon_Tattoo",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1AOPDcI31OrdDUWeJCWzCXIb-9edfYCC0"
    },
    {
        "title": "The Kite Runner",
        "author": "Khaled Hosseini",
        "genre": "Historical Fiction, Drama, Cultural",
        "description": "Affluent Afghan boy betrays his loyal friend, then seeks redemption across continents and decades amid Afghanistan's turbulent history.",
        "coverImage": "images/kiterunner.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Kite_Runner",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1eJodsd5jsPlB3ExSdEDVhUX4IcZhPJeE"
    },
    {
        "title": "The Last of the Mohicans",
        "author": "James Fenimore Cooper",
        "genre": "Historical Fiction, Adventure, Classic",
        "description": "Set during French and Indian War, frontiersman Hawkeye and his Mohican companions protect British sisters through dangerous wilderness.",
        "coverImage": "images/mohicans.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Last_of_the_Mohicans",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1GFqdeOMV0PLr5K65ChK_wck_6uDXzIX_"
    },
    {
        "title": "The Monk Who Sold His Ferrari",
        "author": "Robin Sharma",
        "genre": "Self-Help, Spiritual, Fiction",
        "description": "Successful lawyer Julian Mantle transforms after a heart attack, sharing wisdom learned from Himalayan monks about fulfillment and purpose.",
        "coverImage": "images/monk.png",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Monk_Who_Sold_His_Ferrari",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1PufOWSk7v6n4y64BM4pPVSmAmlyJfner"
    },
    {
        "title": "The Old Man and the Sea",
        "author": "Ernest Hemingway",
        "genre": "Fiction, Classic, Adventure",
        "description": "Aging Cuban fisherman Santiago battles a giant marlin and sharks in the Gulf Stream, testing his strength, skill, and resolve.",
        "coverImage": "images/oldman.jfif",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Old_Man_and_the_Sea",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1jIpOfRIwl1azlmBPtW4enWllX2vO6_Aj"
    },
    {
        "title": "The Perks of Being a Wallflower",
        "author": "Stephen Chbosky",
        "genre": "Young Adult, Fiction, Coming-of-Age",
        "description": "Freshman Charlie navigates high school through letters detailing friendships, first love, family trauma, and mental health struggles.",
        "coverImage": "images/wallflower.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Perks_of_Being_a_Wallflower",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1TvlnbMKPjTJk0rA0lm0_HbAvOxHL_Ujc"
    },
    {
        "title": "The Picture of Dorian Gray",
        "author": "Oscar Wilde",
        "genre": "Fiction, Classic, Horror",
        "description": "Handsome Dorian Gray remains eternally young while his portrait ages, revealing his moral corruption and hedonistic lifestyle.",
        "coverImage": "images/dorian.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Picture_of_Dorian_Gray",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1HoV5kg_mP2lkHB2T-49yBdH78eBlZFJX"
    },
    {
        "title": "The Raven",
        "author": "Edgar Allan Poe",
        "genre": "Poetry, Gothic, Classic",
        "description": "Narrative poem depicting a man's descent into madness as a talking raven intensifies his grief over lost love.",
        "coverImage": "images/theraven.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Raven",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1KgcRdNSuuxv5y_iNXGx-3QOWyrVwKJzi"
    },
    {
        "title": "The Red Badge of Courage",
        "author": "Stephen Crane",
        "genre": "Historical Fiction, Classic, Drama",
        "description": "Young Union soldier Henry Fleming confronts his fears during Civil War battle, exploring themes of courage, maturity, and heroism.",
        "coverImage": "images/redbadge.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Red_Badge_of_Courage",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1lXi6x1EHrOIcSHxP3u6gvUvz2e4f1eM1"
    },
    {
        "title": "The Scarlet Letter",
        "author": "Nathaniel Hawthorne",
        "genre": "Historical Fiction, Classic, Drama",
        "description": "In Puritan New England, Hester Prynne bears public shame for adultery while her partner remains secret, exploring sin and redemption.",
        "coverImage": "images/scarlet.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Scarlet_Letter",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1H8cVem5JVepEtDKUKbpg33pKs74u461D"
    },
    {
        "title": "The Secret Garden",
        "author": "Frances Hodgson Burnett",
        "genre": "Children's, Classic, Fiction",
        "description": "Orphaned Mary discovers an abandoned garden on her uncle's estate, bringing healing and transformation to herself and others.",
        "coverImage": "images/secretgarden.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Secret_Garden",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1LQG8SYWyJ98W1O644fy3KApGVvgl7fWS"
    },
    {
        "title": "The Story of the Other Wise Man",
        "author": "Henry van Dyke",
        "genre": "Religious, Fiction, Short Story",
        "description": "Fourth Magi Artaban spends his life seeking the Messiah, unknowingly fulfilling his mission through acts of compassion along the way.",
        "coverImage": "images/wiseman.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Other_Wise_Man",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1BS0pBCFnr-MfYvSq_gJXxc6luvTlSFeh"
    },
    {
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "genre": "Classic, Fiction, Drama",
        "description": "Mysterious millionaire Jay Gatsby pursues lost love Daisy Buchanan amid the decadence of 1920s Long Island high society.",
        "coverImage": "images/gatsby.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Great_Gatsby",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1pVfXG4r0AvIrLRQsYWIRJkLKyx6WhCkO"
    },
    {
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee",
        "genre": "Classic, Fiction, Drama",
        "description": "Young Scout observes racial injustice when her lawyer father defends a Black man unjustly accused in 1930s Alabama.",
        "coverImage": "images/mockingbird.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/To_Kill_a_Mockingbird",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1w1hyKdX3qr_KlrzLy8xHvSAUNmHaKXmZ"
    },
    {
        "title": "A Game of Thrones",
        "author": "George R.R. Martin",
        "genre": "Fantasy, Adventure, Drama",
        "description": "Noble families battle for control of the Iron Throne while an ancient threat rises beyond the Wall.",
        "coverImage": "images/game1.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Game_of_Thrones",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=130hCi-W96boFn7i1QS4rLSSCMhsyyNQh"
    },
    {
        "title": "A Clash of Kings",
        "author": "George R.R. Martin",
        "genre": "Fantasy, Adventure, Drama",
        "description": "The Seven Kingdoms erupt into war as rival kings vie for power while dark forces stir beyond the Wall.",
        "coverImage": "images/game2.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Clash_of_Kings",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=10Mlxnb5nvVJHUKJUcY-NcPg2r71juCOK"
    },
    {
        "title": "A Storm of Swords",
        "author": "George R.R. Martin",
        "genre": "Fantasy, Adventure, Drama",
        "description": "Betrayals, alliances, and brutal conflicts shape the battle for Westeros as winter draws near.",
        "coverImage": "images/game3.jpeg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Storm_of_Swords",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=10nE2Hs8A9NQgsvAJF3eMej9bKI3-wP51"
    },
    {
        "title": "A Feast for Crows",
        "author": "George R.R. Martin",
        "genre": "Fantasy, Adventure, Drama",
        "description": "With the war’s chaos settling, political schemes and dangerous ambitions rise across the Seven Kingdoms.",
        "coverImage": "images/game4.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Feast_for_Crows",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1vz6jWyNBs61kt_mtFssn3UDg3zvGWo-L"
    },
    {
        "title": "A Dance With Dragons",
        "author": "George R.R. Martin",
        "genre": "Fantasy, Adventure, Drama",
        "description": "Dragons rise, rulers fall, and dangers grow in Westeros and beyond as war and magic collide.",
        "coverImage": "images/game5.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Dance_with_Dragons",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=18ovACtss9HIIF-4E2-58o5BKZ8vnPXvb"
    },
    {
        "title": "Diary of a Wimpy Kid",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg Heffley navigates middle school with hilarious mishaps and a unique outlook on growing up.",
        "coverImage": "images/wimpy1.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid",
        "downloadUrl": ""
    },
    {
        "title": "Diary of a Wimpy Kid: Rodrick Rules",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg faces new challenges, including dealing with his embarrassing and mischievous older brother, Rodrick.",
        "coverImage": "images/wimpy2.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid:_Rodrick_Rules",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1O8SFAIKiCuKjZen6fOhxkz8IwWTdI4M7"
    },
    {
        "title": "Diary of a Wimpy Kid: The Last Straw",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg’s dad wants him to toughen up, but Greg just wants to survive middle school his way.",
        "coverImage": "images/wimpy3.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid:_The_Last_Straw",
        "downloadUrl": ""
    },
    {
        "title": "Diary of a Wimpy Kid: Dog Days",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg plans a relaxing summer, but his family’s ideas—including a disastrous vacation—ruin everything.",
        "coverImage": "images/wimpy4.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid:_Dog_Days",
        "downloadUrl": ""
    },
    {
        "title": "Diary of a Wimpy Kid: The Ugly Truth",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg faces awkward changes, friendship drama, and middle school chaos in his journey to grow up.",
        "coverImage": "images/wimpy5.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid:_The_Ugly_Truth",
        "downloadUrl": ""
    },
    {
        "title": "Diary of a Wimpy Kid: Cabin Fever",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg gets snowed in with his family while also being blamed for a vandalism incident at school.",
        "coverImage": "images/wimpy6.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid:_Cabin_Fever",
        "downloadUrl": ""
    },
    {
        "title": "Diary of a Wimpy Kid: The Third Wheel",
        "author": "Jeff Kinney",
        "genre": "Comedy, Children, Fiction",
        "description": "Greg struggles to find a date for the school dance while dealing with his unlucky best friend, Rowley.",
        "coverImage": "images/wimpy7.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Diary_of_a_Wimpy_Kid:_The_Third_Wheel",
        "downloadUrl": ""
    },
    {
        "title": "The Hunger Games",
        "author": "Suzanne Collins",
        "genre": "Dystopian, Fiction, Adventure",
        "description": "Katniss Everdeen volunteers to take her sister's place in a deadly televised battle for survival.",
        "coverImage": "images/hunger1.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Hunger_Games",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1W9ggSGp15EJnAGJn5r_vZeOyzRcKgJl4"
    },
    {
        "title": "Catching Fire",
        "author": "Suzanne Collins",
        "genre": "Dystopian, Fiction, Adventure",
        "description": "Katniss and Peeta’s victory sparks rebellion, forcing them into a new, even deadlier Hunger Games.",
        "coverImage": "images/hunger2.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Catching_Fire",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=18Gply_0SJv1D6marYrrPsd86ZEMJH6_R"
    },
    {
        "title": "Mockingjay",
        "author": "Suzanne Collins",
        "genre": "Dystopian, Fiction, Adventure",
        "description": "Katniss becomes the symbol of rebellion as war erupts between the Capitol and the districts.",
        "coverImage": "images/hunger3.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Mockingjay",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1iW5etjFyCS0zjnfPHpufSwz34v697Nsp"
    },
    {
        "title": "The Hobbit",
        "author": "J.R.R. Tolkien",
        "genre": "Fantasy, Adventure, Fiction",
        "description": "Bilbo Baggins embarks on an epic journey with dwarves to reclaim their homeland from a dragon.",
        "coverImage": "images/lord1.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Hobbit",
        "downloadUrl": ""
    },
    {
        "title": "The Fellowship of the Ring",
        "author": "J.R.R. Tolkien",
        "genre": "Fantasy, Adventure, Fiction",
        "description": "Frodo Baggins sets out to destroy the One Ring and save Middle-earth from darkness.",
        "coverImage": "images/lord2.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Fellowship_of_the_Ring",
        "downloadUrl": ""
    },
    {
        "title": "The Two Towers",
        "author": "J.R.R. Tolkien",
        "genre": "Fantasy, Adventure, Fiction",
        "description": "The Fellowship is broken as war looms, while Frodo and Sam journey to Mordor alone.",
        "coverImage": "images/lord3.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Two_Towers",
        "downloadUrl": ""
    },
    {
        "title": "The Return of the King",
        "author": "J.R.R. Tolkien",
        "genre": "Fantasy, Adventure, Fiction",
        "description": "The final battle for Middle-earth begins as Frodo nears Mount Doom to destroy the One Ring.",
        "coverImage": "images/lord4.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Return_of_the_King",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1E49wp03UX8f32mjSL7wn2DnOuUGl26bH"
    },
    {
        "title": "100 Ways to Motivate Yourself",
        "author": "Steve Chandler",
        "genre": "Self-Help, Motivation",
        "description": "A collection of strategies to inspire action and boost motivation in daily life.",
        "coverImage": "images/100.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24261814M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1qkgZG8MpC5YAqQsPfFrTQ8sK8Cpmp8XY"
    },
    {
        "title": "365 Steps to Self Confidence",
        "author": "David Lawrence Preston",
        "genre": "Self-Help, Personal Development",
        "description": "Daily exercises and insights to build confidence and improve self-esteem.",
        "coverImage": "images/365.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL31927426M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1bQcEsOQj7fMrZ2RqwnLkmh4V0JQlNfWH"
    },
    {
        "title": "A Profound Mind",
        "author": "Dalai Lama",
        "genre": "Philosophy, Self-Help",
        "description": "Insights into cultivating wisdom and mindfulness in everyday life.",
        "coverImage": "images/profound.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL25138225M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1uIjfD7YxJYb88CSYl_XAxqQvKimAsABO"
    },
    {
        "title": "Anxiety & Depression Workbook",
        "author": "Aaron T. Beck",
        "genre": "Psychology, Self-Help",
        "description": "Exercises and strategies to manage anxiety and depression effectively.",
        "coverImage": "images/anxiety.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8052140M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1EcVSkmEHROi4aBP_VLxnTW-QT1RmcNaG"
    },
    {
        "title": "Chicken Soup for the Teenage Soul IV",
        "author": "Jack Canfield, Mark Victor Hansen",
        "genre": "Self-Help, Inspirational",
        "description": "Stories of love, learning, and personal growth for teens.",
        "coverImage": "images/chickensoup.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22714179M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1pZE32pkfswPlBs6lAgZH3Jx0AC9Z6SS8"
    },
    {
        "title": "Confidence: How to Sell Yourself",
        "author": "David Craig",
        "genre": "Self-Help, Business",
        "description": "Techniques for effective self-presentation and communication skills.",
        "coverImage": "images/sell.jfif",
        "detailsUrl": "https://openlibrary.org/books/OL34186138M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=15_C_6CN5lT-PN64CznVDGX6czmpFIF5u"
    },
    {
        "title": "Emotional Intelligence",
        "author": "Daniel Goleman",
        "genre": "Psychology, Self-Help",
        "description": "Explores the impact of emotional intelligence on success and relationships.",
        "coverImage": "images/eq.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Emotional_Intelligence",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=10roXinr4FXHa_UTAe1cBVJKcwUf6hUm5"
    },
    {
        "title": "From Failure to Success",
        "author": "Martin Meadows",
        "genre": "Self-Help, Motivation",
        "description": "Guidance on building resilience and turning failures into stepping stones.",
        "coverImage": "images/fts.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL40082288M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1OsvIq5v_MOqmNhwQLfUrA-auRKmNMuwC"
    },
    {
        "title": "How Successful People Think: Change Your Thinking, Change Your Life",
        "author": "John C. Maxwell",
        "genre": "Self-Help, Business, Psychology",
        "description": "Explores mental habits and strategies that drive success in personal and professional life.",
        "coverImage": "images/peoplethink.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24312536M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1bNS36tnfU7gRjcohTX1QtZHODPF58jRb"
    },
    {
        "title": "How to Develop Self-confidence and Influence People",
        "author": "Dale Carnegie",
        "genre": "Self-Help, Communication, Personal Development",
        "description": "A guide to building self-confidence and influencing others effectively in various aspects of life.",
        "coverImage": "images/develop.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/How_to_Develop_Self-Confidence_and_Influence_People_by_Public_Speaking",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1gbMA3mwZyOD7zexlVePPh9To8QCJ_f55"
    },
    {
        "title": "How to Have a Beautiful Mind",
        "author": "Edward de Bono",
        "genre": "Self-Help, Psychology, Creativity",
        "description": "Offers techniques to cultivate creative thinking and develop a balanced, insightful mind.",
        "coverImage": "images/beautifulmind.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL23117057M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1v5lms15KEoN_t_Fnl0gyya0ZvQMytI9p"
    },
    {
        "title": "How to Read a Person Like a Book",
        "author": "Gerard I. Nierenberg & Henry H. Calero",
        "genre": "Psychology, Communication, Self-Help",
        "description": "A guide to interpreting body language for improved interpersonal communication.",
        "coverImage": "images/book.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9863980M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1RzmPkHYtoHgcoR13V-YKhHTpXpuB-UUp"
    },
    {
        "title": "How to Stop Worrying & Start Living",
        "author": "Dale Carnegie",
        "genre": "Self-Help, Psychology, Personal Development",
        "description": "Practical advice for reducing worry and leading a more fulfilling, stress-free life.",
        "coverImage": "images/worrying.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/How_to_Stop_Worrying_and_Start_Living",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1sLCHTo_M1FFFo8boD_2yCf-hzcMHrgFZ"
    },
    {
        "title": "How to Use Your Mind by Harry D. Kitson",
        "author": "Harry D. Kitson",
        "genre": "Self-Help, Personal Development, Motivation",
        "description": "Focuses on harnessing mental power to achieve personal growth and success.",
        "coverImage": "images/useyourmind.webp",
        "detailsUrl": "https://www.amazon.com/How-Use-Your-Mind-Administration/dp/1977531369",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1TthIsrular6TFWyq-VTToI3HIQwbW8AU"
    },
    {
        "title": "How to Win Every Argument",
        "author": "Madsen Pirie",
        "genre": "Self-Help, Communication, Debate",
        "description": "Provides techniques and logical approaches to counter any argument effectively.",
        "coverImage": "images/argument.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL48656798M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1I8FmPMkXrEmQ3TX1xzS0D5W_mcq_ij82"
    },
    {
        "title": "How to Win Friends and Influence People",
        "author": "Dale Carnegie",
        "genre": "Self-Help, Communication, Personal Development",
        "description": "Timeless advice on building relationships and mastering interpersonal communication.",
        "coverImage": "images/win.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/How_to_Win_Friends_and_Influence_People",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1grmOLokW3ZNesLn0kYzi7L0CPM1HD1KO"
    },
    {
        "title": "Hypnosis: A Power Program for Self-Improvement, Changing Your Life and Helping Others",
        "author": "Unknown",
        "genre": "Self-Help, Psychology, Alternative",
        "description": "Explores hypnosis as a tool for personal transformation and self-improvement.",
        "coverImage": "images/hypnosis.webp",
        "detailsUrl": "https://openlibrary.org/books/OL8004738M",
        "downloadUrl": ""
    },
    {
        "title": "Life is What You Make It: A Story of Love, Hope, and How Determination Can Overcome Even Destiny",
        "author": "Preeti Shenoy",
        "genre": "Memoir, Inspirational, Romance",
        "description": "An inspiring story emphasizing determination and self-belief in shaping one’s destiny.",
        "coverImage": "images/life.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Life_Is_What_You_Make_It",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1MCTLUVVWCxain6Sq-S1k1UjUqUrlwkdx"
    },
    {
        "title": "Man’s Search for Meaning",
        "author": "Viktor E. Frankl",
        "genre": "Philosophy, Psychology, Memoir",
        "description": "A Holocaust survivor’s reflections on finding purpose and meaning amid suffering.",
        "coverImage": "images/mans.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Man%27s_Search_for_Meaning",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=11nN3YKk1PJAhODhwEMYPkfb4ynPASfj7"
    },
    {
        "title": "Meditation for Dummies",
        "author": "Stephan Bodian",
        "genre": "Self-Help, Health, Spirituality",
        "description": "A beginner's guide to meditation techniques for improved mental and physical well-being.",
        "coverImage": "images/meditation.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27222113M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1KwCu1nD8G646ICVgyOK2A8DO98TVJJyy"
    },
    {
        "title": "Power of The Subconscious Mind",
        "author": "Joseph Murphy",
        "genre": "Self-Help, Psychology, Spirituality",
        "description": "Explores how harnessing the subconscious mind can unlock hidden potential and transform life.",
        "coverImage": "images/sub.webp",
        "detailsUrl": "https://openlibrary.org/search?q=Power%20of%20The%20Subconscious%20Mind%20Joseph%20Murphy&language=eng",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1liCqvaVeIOeWrdrJAXroQHJMcNIIAyfx"
    },
    {
        "title": "Power Up Your Mind: Learn Faster",
        "author": "Tony Buzan",
        "genre": "Self-Help, Education, Psychology",
        "description": "Provides techniques to enhance learning speed and improve overall mental performance.",
        "coverImage": "images/powerup.jpg",
        "detailsUrl": "https://www.amazon.com/Power-Your-Mind-Faster-Smarter/dp/185788275X",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1KN89QvYHsLJBrqwf7VYWg8YTr7XP_j8w"
    },
    {
        "title": "See You at the Top (Formerly Entitled Biscuits, Fleas, and Pump Handles)",
        "author": "Zig Ziglar",
        "genre": "Self-Help, Motivation, Personal Development",
        "description": "A motivational guide encouraging personal growth and the pursuit of success.",
        "coverImage": "images/top.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL4698081M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1YETL9-bUOO-WkdcgIXP-zRThMtHZnfzv"
    },
    {
        "title": "Self-Improvement: The Top 101 Experts That Help Us Improve Our Lives",
        "author": "Various Authors",
        "genre": "Self-Help, Personal Development, Biography",
        "description": "Profiles of top experts offering insights and advice for personal growth.",
        "coverImage": "images/101.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Self-Improvement%20The%20Top%20101%20Experts&language=eng",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1Uki0QvlmxknprkG60r78jJKeiow__-s5"
    },
    {
        "title": "Start Where You Are: A Guide to Compassionate Living",
        "author": "Pema Chödrön",
        "genre": "Self-Help, Spirituality, Psychology",
        "description": "Offers guidance on mindfulness and compassion to overcome life’s challenges.",
        "coverImage": "images/start.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL21055401M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1SRCRqVirr7YmW2cILqHbtlG0_I-VB8KX"
    },
    {
        "title": "Staying Strong: 365 Days a Year",
        "author": "John Doe",
        "genre": "Self-Help, Motivation, Daily Inspiration",
        "description": "A daily guide offering inspiration and strength for overcoming life’s obstacles.",
        "coverImage": "images/staying.jpg",
        "detailsUrl": "https://www.amazon.com/Staying-Strong-365-Days-Year/dp/1250051444",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1RXK3R2mZawH6c7R0ZDDFRvh02OOMn65Y"
    },
    {
        "title": "The 7 Habits of Highly Effective Teens",
        "author": "Sean Covey",
        "genre": "Self-Help, Young Adult, Personal Development",
        "description": "A practical guide for teens to develop habits for success and personal growth.",
        "coverImage": "images/7.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_7_Habits_of_Highly_Effective_Teens",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1OIY-zcajcNtvkLET8QKk6IgqKwn1-Gju"
    },
    {
        "title": "The Anxiety Workbook: A 7-Week Plan to Overcome Anxiety, Stop Worrying, and End Panic",
        "author": "Arlene Schuster",
        "genre": "Self-Help, Psychology, Health",
        "description": "A step-by-step workbook offering techniques to manage anxiety and panic symptoms.",
        "coverImage": "images/workbook.jpg",
        "detailsUrl": "https://www.amazon.com/Anxiety-Workbook-7-Week-Overcome-Worrying/dp/1623159733",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1FOEC31PDr-uV8eB_F014qRl3rwovRL85"
    },
    {
        "title": "The Art of Thinking Clearly",
        "author": "Rolf Dobelli",
        "genre": "Self-Help, Psychology, Business",
        "description": "Identifies common cognitive biases and offers strategies to improve decision-making.",
        "coverImage": "images/thinking.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Art_of_Thinking_Clearly",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1IytT5CcfDJJybQ_Vu6oHUzkvR5O9q5cU"
    },
    {
        "title": "The Book of Joy: Lasting Happiness in a Changing World",
        "author": "Dalai Lama, Desmond Tutu, Douglas Abrams",
        "genre": "Self-Help, Spirituality, Philosophy",
        "description": "Conversations on finding joy and meaning despite life’s inevitable challenges.",
        "coverImage": "images/joy.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Book_of_Joy",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1YMzRRoeEvUlkleRUWhR5heX8dQxsvr4n"
    },
    {
        "title": "The Definitive Book of Body Language",
        "author": "Allan and Barbara Pease",
        "genre": "Self-Help, Communication, Psychology",
        "description": "Explains non-verbal cues and body language to improve everyday communication.",
        "coverImage": "images/thedefin.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7850583M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1bI5jU0ZMDAecILyCFkaNl1MnXOVLq41n"
    },
    {
        "title": "The Gifts of Imperfection: Embrace Who You Are",
        "author": "Brené Brown",
        "genre": "Self-Help, Psychology, Inspirational",
        "description": "Encourages embracing imperfections to foster self-worth and authentic living.",
        "coverImage": "images/imperfect.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24913849M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1vbgXINeSYQasybvJ22ZDkM_qs_Qu0n0C"
    },
    {
        "title": "The Happiness of Pursuit: Finding the Quest That Will Bring Purpose to Your Life",
        "author": "Chris Guillebeau",
        "genre": "Self-Help, Adventure, Inspirational",
        "description": "Inspires readers to pursue meaningful quests that lead to a fulfilling life.",
        "coverImage": "images/happiness.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27170176M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1wHvwGpM2mOgyc9EuGSJAwF1n8qT1KmOg"
    },
    {
        "title": "The Little Big Book of Life: Lessons, Wisdom, Humor, Instruction, Inspiration & Advice",
        "author": "Various Authors",
        "genre": "Self-Help, Inspirational, Humor",
        "description": "A compendium of life lessons and advice blending humor with practical wisdom.",
        "coverImage": "images/bigbook.jpg",
        "detailsUrl": "https://www.goodreads.com/book/show/8857375-the-little-big-book-of-life-revised-edition",
        "downloadUrl": ""
    },
    {
        "title": "The Magic in Your Mind",
        "author": "John Doe",
        "genre": "Self-Help, Psychology, Inspirational",
        "description": "Explores techniques to unlock mental potential and foster creative thinking.",
        "coverImage": "images/magic.jpg",
        "detailsUrl": "https://www.goodreads.com/book/show/2761177-the-magic-in-your-mind",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=18OKAKkxsoHJAaSrGVxQPDfn0-Yu5iwo_"
    },
    {
        "title": "The Nature Fix: Why Nature Makes Us Happier, Healthier, and More Creative",
        "author": "Florence Williams",
        "genre": "Self-Help, Health, Science",
        "description": "Examines how time in nature boosts well-being, creativity, and overall health.",
        "coverImage": "images/nature.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27226516M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1SqA1yhGl_hH08b8hHy5ZAZiw6827VYRD"
    },
    {
        "title": "The Power of Creativity: Learning How to Build Lasting Habits, Face Your Fears, and Change Your Life",
        "author": "Susan Adams",
        "genre": "Self-Help, Creativity, Personal Development",
        "description": "Encourages developing creative habits to overcome fears and inspire transformation.",
        "coverImage": "images/powerof.jpg",
        "detailsUrl": "https://www.goodreads.com/book/show/32615400-the-power-of-creativity",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=15Xni3FPJbGZcr6MPZKIgfmZnOXjPB1IY"
    },
    {
        "title": "The Power of Habit by Charles Duhigg",
        "author": "Charles Duhigg",
        "genre": "Self-Help, Psychology, Business",
        "description": "Explores the science behind habit formation and strategies to change them.",
        "coverImage": "images/habit.jpg",
        "detailsUrl": "https://www.amazon.com/Power-Habit-What-Life-Business/dp/081298160X",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1EIltQyJx-2WCRuV2z6K5qN9pYsjmFAtd"
    },
    {
        "title": "The Power of Now: A Guide to Spiritual Enlightenment",
        "author": "Eckhart Tolle",
        "genre": "Spirituality, Self-Help, Philosophy",
        "description": "Guides readers to live in the present moment and achieve spiritual clarity.",
        "coverImage": "images/powerofnow.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Power_of_Now",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1BC-mGLMHh6zso03S9XoxRaOCOZ8LFMZ7"
    },
    {
        "title": "The Power of Self-Esteem",
        "author": "Nathaniel Branden",
        "genre": "Self-Help, Psychology, Personal Development",
        "description": "Discusses the vital role of self-esteem in achieving success and personal fulfillment.",
        "coverImage": "images/selfesteem.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26419508M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1sY1b2DhOeQGzncDVVLK7Hir1tysIRDTy"
    },
    {
        "title": "The Quick and Easy Way to Effective Speaking",
        "author": "Dale Carnegie",
        "genre": "Self-Help, Communication, Business",
        "description": "Provides simple techniques for improving public speaking and persuasive communication.",
        "coverImage": "images/quick.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL46943037M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=10pTlDudAFBFmQdelni4CRuXPM6zLlQaq"
    },
    {
        "title": "The Road Less Traveled, 25th Anniversary Edition: A New Psychology of Love, Traditional Values, and Spiritual Growth",
        "author": "M. Scott Peck",
        "genre": "Self-Help, Psychology, Spirituality",
        "description": "Combines psychological insights with spiritual wisdom to encourage personal growth.",
        "coverImage": "images/road.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7927970M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1U-J0BYreewHvys8zqDrvK9glXLOPgoLp"
    },
    {
        "title": "Think and Grow Rich by Napoleon Hill",
        "author": "Napoleon Hill",
        "genre": "Self-Help, Business, Personal Development",
        "description": "A classic guide to achieving wealth and success through the power of positive thinking.",
        "coverImage": "images/rich.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Think_and_Grow_Rich",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1RElPziqlqqGE3tScqVnBCS9CxQPkHE3U"
    },
    {
        "title": "Think! Before It's Too Late",
        "author": "Unknown",
        "genre": "Self-Help, Motivation, Personal Development",
        "description": "A motivational call to action encouraging proactive thinking and life changes.",
        "coverImage": "images/think.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL25008558M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1buQhAsSY6tGWVnKIHig7wyYHrumBxgjD"
    },
    {
        "title": "Thinking, Fast and Slow",
        "author": "Daniel Kahneman",
        "genre": "Psychology, Business, Non-Fiction",
        "description": "Delves into the dual systems of thought and their impact on decision-making.",
        "coverImage": "images/thinkingfas.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Thinking,_Fast_and_Slow",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1wXExoVzc1eJhg3HsXJNx59jJtJyRquJo"
    },
    {
        "title": "When I Say No, I Feel Guilty",
        "author": "Cheryl Richardson",
        "genre": "Self-Help, Psychology, Personal Development",
        "description": "Addresses overcoming guilt and setting healthy boundaries in personal relationships.",
        "coverImage": "images/guilty.jpg",
        "detailsUrl": "https://www.amazon.com/When-Say-No-Feel-Guilty/dp/0553263900",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1epw5M83gqcrddtak9VC8BpHeN36_KRa3"
    },
    {
        "title": "Who Do You Think You Are?",
        "author": "Unknown",
        "genre": "Self-Help, Psychology, Personal Development",
        "description": "Encourages self-reflection to understand and redefine one’s identity and purpose.",
        "coverImage": "images/who.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Who_Do_You_Think_You_Are%3F_(book)",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1ZciXFCyzl5OCKDb80u7LvJqyO_uy5kJn"
    },
    {
        "title": "Who Moved My Cheese?",
        "author": "Spencer Johnson",
        "genre": "Self-Help, Business, Motivation",
        "description": "A simple parable revealing profound truths about change in work and life.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Who_Moved_My_Cheese%3F",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1GAmFTlDujgplFw90l2EK6aOX5dp_9aGh"
    },
    {
        "title": "You Are a Badass: How to Stop Doubting Your Greatness and Start Living an Awesome Life",
        "author": "Jen Sincero",
        "genre": "Self-Help, Personal Development, Motivation",
        "description": "A blunt, humorous guide to overcoming self-doubt and achieving personal success.",
        "coverImage": "images/badass.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL25672551M",
        "downloadUrl": "https://drive.google.com/uc?export=download&id=1osXVs73-ixGkzeNzaWPpuf8uZtQ4VDaa"
    },
    {
        "title": "3D Game Programming for Kids",
        "author": "Chris Strom",
        "genre": "Business, Motivation",
        "description": "A beginner-friendly coding book that teaches kids how to build browser-based 3D games and interactive worlds using real JavaScript.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26838552M",
        "downloadUrl": "https://drive.google.com/file/d/1WmYHj5JRE2L0vKZXtUH0XkjcTDVxwhsN/view?usp=drivesdk"
    },
    {
        "title": "Thirteen Reasons Why",
        "author": "Jay Asher",
        "genre": "Young Adult",
        "description": "A high schooler named Clay Jensen who receives cassette tapes recorded by his late classmate, Hannah Baker, detailing thirteen people and events she blames for her suicide.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Thirteen_Reasons_Why",
        "downloadUrl": "https://drive.google.com/file/d/13nAWnjwjdh1ZNuA9YVUy7aJTwJQxWDWx/view?usp=drivesdk"
    },
    {
        "title": "Walk Two Moons",
        "author": "Sharon Creech",
        "genre": "Young Adult",
        "description": "13-year-old Salamanca \"Sal\" Tree Hiddle taking a cross-country road trip with her grandparents from Ohio to Lewiston, Idaho, to reach her mother's grave by her birthday.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Walk_Two_Moons",
        "downloadUrl": "https://drive.google.com/file/d/1adhndbp8UC4h5bW7jg5drh31jNEk9cJU/view?usp=drivesdk"
    },
    {
        "title": "Where The Red Fern Grows",
        "author": "Wilson Rawls",
        "genre": "Young Adult",
        "description": "Where the Red Fern Grows is a classic 1961 coming-of-age novel by Wilson Rawls about a boy in the Ozark Mountains who saves for two years to buy two redbone coonhounds, Old Dan and Little Ann.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Where_the_Red_Fern_Grows",
        "downloadUrl": "https://drive.google.com/file/d/18jpl4cAV0MejlmSeAh03KqKTzsYyq8MO/view?usp=drivesdk"
    },
    {
        "title": "Turtles All The Way Down",
        "author": "John Green",
        "genre": "",
        "description": "Aza Holmes is a 16-year-old high school student living in Indianapolis who struggles with OCD, which often manifests as a fear of the human microbiome.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Turtles_All_the_Way_Down_(novel)",
        "downloadUrl": "https://drive.google.com/file/d/170QXicE2dSmIRgwbgFFEdAMVpbSkQF3i/view?usp=drivesdk"
    },
    {
        "title": "The Lion, The Witch and The Wardrobe",
        "author": "C.S. Lewis",
        "genre": "Fantasy, Adventure",
        "description": "The Lion, the Witch and the Wardrobe is a 1950 fantasy novel by C. S. Lewis (and the best-known entry in The Chronicles of Narnia) about four siblings who discover a magical world trapped in eternal winter through a wardrobe.",
        "coverImage": "images/cheese.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Lion,_the_Witch_and_the_Wardrobe",
        "downloadUrl": "https://drive.google.com/file/d/1LsHcw9gl3g_KdhyPK01uwt39GuJw4-bi/view?usp=drivesdk"
    },
    {
        "title": "Philosophy",
        "author": "Stephen Law",
        "genre": "Education",
        "description": "About twelve billion years ago an unimaginably violent explosion occurred.",
        "coverImage": "https://covers.openlibrary.org/b/id/179528-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Philosophy%20Stephen%20Law&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Philosophy 101",
        "author": "Paul Kleinman",
        "genre": "Education",
        "description": "A education book by Paul Kleinman, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13017262-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28508676M",
        "downloadUrl": ""
    },
    {
        "title": "The Story of Philosophy",
        "author": "Will Durant",
        "genre": "Education",
        "description": "IF YOU look at a map of Europe you will observe that Greece is a skeleton-like hand stretching its crooked fingers out into the Mediterranean Sea.",
        "coverImage": "https://covers.openlibrary.org/b/id/405360-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Story_of_Philosophy",
        "downloadUrl": ""
    },
    {
        "title": "A Short History of Philosophy",
        "author": "Robert C. Solomon & Kathleen M. Higgins",
        "genre": "Education",
        "description": "Philosophy is a singularly expansive enterprise, a fascinating outgrowth of a human nature that demands we question who and why we are.",
        "coverImage": "https://covers.openlibrary.org/b/id/123169-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL780709M",
        "downloadUrl": ""
    },
    {
        "title": "The Meaning of Things",
        "author": "A. C. Grayling",
        "genre": "Education, Self-Help",
        "description": "\"Socrates famously said that the unconsidered life is not worth living. As the phrase suggests, the 'considered life' is a life enriched by thinking about things that are important -- values, aims, society, the enemies of human flourishing, and the meanings...",
        "coverImage": "https://covers.openlibrary.org/b/id/10309417-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Meaning_of_Things",
        "downloadUrl": ""
    },
    {
        "title": "The Mystery of Things",
        "author": "A. C. Grayling",
        "genre": "Education, Self-Help",
        "description": "Knowledge is a great treasure, but there is one thing higher than knowledge, and that is understanding.",
        "coverImage": "https://covers.openlibrary.org/b/id/501746-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7988571M",
        "downloadUrl": ""
    },
    {
        "title": "How The Secret Changed My Life",
        "author": "Rhonda Byrne",
        "genre": "Self-Help",
        "description": "A self-help book by Rhonda Byrne, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13904798-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27216177M",
        "downloadUrl": ""
    },
    {
        "title": "Instant Horoscope Reader",
        "author": "Julia Lupton Skalka",
        "genre": "Education",
        "description": "A education book by Julia Lupton Skalka, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/809264-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8672852M",
        "downloadUrl": ""
    },
    {
        "title": "Relationship Signs",
        "author": "Linda Goodman",
        "genre": "Psychology",
        "description": "A psychology book by Linda Goodman, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6979281-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Relationship%20Signs%20Linda%20Goodman&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Psychology: An Introduction (5th Edition)",
        "author": "Benjamin B. Lahey",
        "genre": "Psychology",
        "description": "A psychology book by Benjamin B. Lahey, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/5028032-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9968502M",
        "downloadUrl": ""
    },
    {
        "title": "Psychology: Principles in Practice",
        "author": "Spencer A. Rathus",
        "genre": "Psychology",
        "description": "A psychology book by Spencer A. Rathus, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/7046066-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL4114853M",
        "downloadUrl": ""
    },
    {
        "title": "Everything, Everything",
        "author": "Nicola Yoon",
        "genre": "Young Adult, Romance, Fiction",
        "description": "The story of a teenage girl who's literally allergic to the outside world. When a new family moves in next door, she begins a complicated romance that challenges everything she's ever known.",
        "coverImage": "https://covers.openlibrary.org/b/id/8140499-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Everything,_Everything_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Working with Emotional Intelligence",
        "author": "Daniel Goleman",
        "genre": "Self-Help, Psychology",
        "description": "Do you want to be more successful at work? Do you want to improve your chances of promotion? Do you want to get on better with your colleagues? Daniel Goleman draws on unparalleled access to business leaders around the world and the thorough research that is...",
        "coverImage": "https://covers.openlibrary.org/b/id/6426034-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28951595M",
        "downloadUrl": ""
    },
    {
        "title": "The Power",
        "author": "Rhonda Byrne",
        "genre": "Self-Help",
        "description": "This is the handbook to the greatest power in the universe - The Power to have everything you want. Without The Power, you would not have been born. Without The Power, there wouldn't be a single.human being in the planet.",
        "coverImage": "https://covers.openlibrary.org/b/id/6460802-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Power_(self-help_book)",
        "downloadUrl": ""
    },
    {
        "title": "Atomic Habits",
        "author": "James Clear",
        "genre": "Self-Help, Psychology",
        "description": "No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and...",
        "coverImage": "images/atomichabits.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Atomic_Habits",
        "downloadUrl": ""
    },
    {
        "title": "Hero",
        "author": "Rhonda Byrne",
        "genre": "Self-Help",
        "description": "\"Existe algo especial en ti. Naciste para ser y hacer algo que ninguno de los otros siete mil milliones de nosotros puede ser o hacer. Hay una a vida que estás llamado a vivir; hay una jornada que estás llamado a emprender. Este libro trata sobre esa jornada.",
        "coverImage": "https://covers.openlibrary.org/b/id/10658516-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28226818M",
        "downloadUrl": ""
    },
    {
        "title": "Act Like a Success, Think Like a Success",
        "author": "Steve Harvey",
        "genre": "Self-Help",
        "description": "A self-help book by Steve Harvey, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/14297738-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL37403217M",
        "downloadUrl": ""
    },
    {
        "title": "The Rules of Life",
        "author": "Richard Templar",
        "genre": "Self-Help",
        "description": "A self-help book by Richard Templar, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/2347132-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL10288178M",
        "downloadUrl": ""
    },
    {
        "title": "Factfulness",
        "author": "Hans Rosling",
        "genre": "Education",
        "description": "Aus Factfulness spricht meint seine, so als hätte ich es alleine verfasst, und es erzählt viele Geschichten aus meinem Leben.",
        "coverImage": "https://covers.openlibrary.org/b/id/8186237-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Factfulness",
        "downloadUrl": ""
    },
    {
        "title": "The Secret",
        "author": "Rhonda Byrne",
        "genre": "Self-Help",
        "description": "Fragments of a Great Secret have been found in the oral traditions, in literature, in religions and philosophies throughout the centuries.",
        "coverImage": "https://covers.openlibrary.org/b/id/845815-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL62577750M",
        "downloadUrl": ""
    },
    {
        "title": "The Magic",
        "author": "Rhonda Byrne",
        "genre": "Self-Help",
        "description": "A self-help book by Rhonda Byrne, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/7239250-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Magic_(book)",
        "downloadUrl": ""
    },
    {
        "title": "The Happy Brain",
        "author": "Dean Burnett",
        "genre": "Psychology",
        "description": "Examines cutting edge theories on the science of emotion and interviews with people presumed to be \"happy\" to investigate where happiness comes from, why humans need it so much, and what it has to do with the human brain.",
        "coverImage": "https://covers.openlibrary.org/b/id/11732445-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26958272M",
        "downloadUrl": ""
    },
    {
        "title": "Breaking the Habit of Being Yourself",
        "author": "Dr. Joe Dispenza",
        "genre": "Self-Help, Psychology",
        "description": "Argues that all human beings have the power within them to overcome predisposed beliefs and habits to make significant changes in one's life, and provides step-by-step tools to make such changes using understandings between science and spirituality.",
        "coverImage": "https://covers.openlibrary.org/b/id/11348192-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL58608015M",
        "downloadUrl": ""
    },
    {
        "title": "Courage and Confidence: An Anthology",
        "author": "Norman Vincent Peale",
        "genre": "Self-Help",
        "description": "A self-help book by Norman Vincent Peale, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/14937902-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22028618M",
        "downloadUrl": ""
    },
    {
        "title": "How to Enjoy Your Life and Your Job",
        "author": "Dale Carnegie",
        "genre": "Self-Help",
        "description": "A self-help book by Dale Carnegie, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13512491-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL47124767M",
        "downloadUrl": ""
    },
    {
        "title": "Chicken Soup for the Soul: Stories for a Better World",
        "author": "Jack Canfield, Mark Victor Hansen, et al.",
        "genre": "Self-Help",
        "description": "A self-help book by Jack Canfield, Mark Victor Hansen, et al., available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL33464101M",
        "downloadUrl": ""
    },
    {
        "title": "Chicken Soup for the Teenage Soul III",
        "author": "Jack Canfield, Mark Victor Hansen & Kimberly Kirberger",
        "genre": "Self-Help",
        "description": "This book is full of short stories about real teen oriented events. There are topics such as eating disorders, death, love, bullying, divorce, dates, etc. All these stories seem to have some sort of moral at the ending, however not all endings are perfect.",
        "coverImage": "https://covers.openlibrary.org/b/id/6605048-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24370501M",
        "downloadUrl": ""
    },
    {
        "title": "Mars and Venus Together Forever",
        "author": "John Gray",
        "genre": "Self-Help",
        "description": "Once upon a time, untold ages ago, men and women were peaceful partners in a hostile and dangerous world.",
        "coverImage": "https://covers.openlibrary.org/b/id/40219-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28374907M",
        "downloadUrl": ""
    },
    {
        "title": "Unlimited Power",
        "author": "Anthony Robbins",
        "genre": "Self-Help",
        "description": "Robbins and McClendon here provide the inspiration and tools to help African American readers overcome any societal/personal roadblocks and cultural conditioning that might keep them from enjoying the life of their dreams.",
        "coverImage": "https://covers.openlibrary.org/b/id/4166860-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Unlimited_Power_(book)",
        "downloadUrl": ""
    },
    {
        "title": "The Compound Effect",
        "author": "Darren Hardy",
        "genre": "Self-Help",
        "description": "As publisher of SUCCESS magazine, author Darren Hardy has heard it all, seen it all, and tried most of it. This book reveals the core principles that drive success.",
        "coverImage": "https://covers.openlibrary.org/b/id/7115046-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27195681M",
        "downloadUrl": ""
    },
    {
        "title": "Burn After Writing",
        "author": "Sharon Jones",
        "genre": "Self-Help, Psychology",
        "description": "A self-help book by Sharon Jones, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/7721274-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL33019072M",
        "downloadUrl": ""
    },
    {
        "title": "The Mountain Is You",
        "author": "Brianna Wiest",
        "genre": "Self-Help",
        "description": "This book is about self sabotage. Why we do it, when we do it, and how to stop doing it-for good. Coexisting but conflicting needs create self-sabotaging behaviors. This is why we resist efforts to change, often until they feel completely futile.",
        "coverImage": "images/themountainisyou.webp",
        "detailsUrl": "https://openlibrary.org/books/OL47766934M",
        "downloadUrl": ""
    },
    {
        "title": "This Is How You Heal",
        "author": "Brianna Wiest",
        "genre": "Self-Help",
        "description": "A collection of more than 45 short pieces on healing and personal change by the author of 101 Essays That Will Change the Way You Think.",
        "coverImage": "https://covers.openlibrary.org/b/id/15000579-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=This%20Is%20How%20You%20Heal%20Brianna%20Wiest&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "The Power of Self-Discipline (No Excuses!)",
        "author": "Brian Tracy",
        "genre": "Self-Help",
        "description": "A self-help book by Brian Tracy, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/search?q=No%20Excuses%20The%20Power%20of%20Self-Discipline%20Brian%20Tracy&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Healing Is the New High",
        "author": "Vex King",
        "genre": "Self-Help, Psychology",
        "description": "A self-help book by Vex King, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11549145-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL34706528M",
        "downloadUrl": ""
    },
    {
        "title": "Ethics",
        "author": "Benedict Spinoza",
        "genre": "Education",
        "description": "The Ethics, Demonstrated in Geometrical Order, usually known as the Ethics, is a philosophical treatise written in Latin by Baruch Spinoza and was first published posthumously in 1677.",
        "coverImage": "https://covers.openlibrary.org/b/id/15275326-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL55291443M",
        "downloadUrl": ""
    },
    {
        "title": "You Can If You Think You Can",
        "author": "Norman Vincent Peale",
        "genre": "Self-Help",
        "description": "When you have a problem, one that is especially difficult and baffling, perhaps terribly discouraging, there is one basic principle to apply and keep on applying.",
        "coverImage": "https://covers.openlibrary.org/b/id/11030442-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL5423351M",
        "downloadUrl": ""
    },
    {
        "title": "The Power of Kindness",
        "author": "Piero Ferrucci",
        "genre": "Self-Help",
        "description": "Piero Ferrucci warns against the dangers of \"global cooling.\" As the pace of living grows faster and the impact of new technologies more insistent, communications become hurried and impersonal. The drive for profit overrides the heart.",
        "coverImage": "https://covers.openlibrary.org/b/id/1952251-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8816604M",
        "downloadUrl": ""
    },
    {
        "title": "Mind Mapping: Improve Memory, Concentration, Communication, Organization, Creativity, and Time Management",
        "author": "Kam Knight",
        "genre": "Psychology, Self-Help",
        "description": "A psychology book by Kam Knight, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11064971-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32402843M",
        "downloadUrl": ""
    },
    {
        "title": "Surrounded by Idiots",
        "author": "Thomas Erikson",
        "genre": "Self-Help, Psychology",
        "description": "Do you ever think you’re the only one making any sense? Or tried to reason with your partner with disastrous results? Do long, rambling answers drive you crazy? Or does your colleague’s abrasive manner rub you the wrong way? You are not alone.",
        "coverImage": "images/surroundedbyphsycopaths.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Surrounded_by_Idiots",
        "downloadUrl": ""
    },
    {
        "title": "How to Talk to Anyone, Anytime, Anywhere",
        "author": "Larry King",
        "genre": "Self-Help",
        "description": "Talking is like playing golf, driving a car, or owning a store-the more you do it, the better you get at it, and the more fun you have doing it.",
        "coverImage": "https://covers.openlibrary.org/b/id/5397900-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7707825M",
        "downloadUrl": ""
    },
    {
        "title": "How to Talk to Anyone",
        "author": "Leil Lowndes",
        "genre": "Self-Help",
        "description": "“You’ll not only break the ice, you’ll melt it away with your new skills.” — Larry King“The lost art of verbal communication may be revitalized by Leil Lowndes.” — Harvey McKay, author of “How to Swim with the Sharks Without Being Eaten Alive”What is that...",
        "coverImage": "https://covers.openlibrary.org/b/id/58950-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL56423697M",
        "downloadUrl": ""
    },
    {
        "title": "The Black Americans",
        "author": "Seth M. Scheiner & Tilden G. Edelstein",
        "genre": "Education",
        "description": "A education book by Seth M. Scheiner & Tilden G. Edelstein, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8365792-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL5185898M",
        "downloadUrl": ""
    },
    {
        "title": "Colonising Egypt",
        "author": "Timothy Mitchell",
        "genre": "Education",
        "description": "The Egyptian delegation to the Eight International Congress of Orientalists, held in Stockholm in the summer of 1889, travelled to Sweden via Paris and paused there to visit the World Exhibition.",
        "coverImage": "https://covers.openlibrary.org/b/id/324840-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7709649M",
        "downloadUrl": ""
    },
    {
        "title": "Is Assessment Puzzling You? ... Rubric Solutions",
        "author": "Henley & Bolster",
        "genre": "Education",
        "description": "A education book by Henley & Bolster, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/search?q=Is%20Assessment%20Puzzling%20You%3F%20...%20Rubric%20Solutions%20Henley%20%26%20Bolster&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "The 48 Laws of Power",
        "author": "Robert Greene",
        "genre": "Self-Help",
        "description": "Nicolas Fouquet, Louis XIV's finance minister in the first years of his reign, was a generous man who loved lavish parties, pretty women, and poetry.",
        "coverImage": "https://covers.openlibrary.org/b/id/6424160-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_48_Laws_of_Power",
        "downloadUrl": ""
    },
    {
        "title": "Why Men Don't Listen & Women Can't Read Maps",
        "author": "Allan & Barbara Pease",
        "genre": "Self-Help, Psychology",
        "description": "A ces questions, et à bien d'autres, Allan et Barbara Pease apportent des réponses inédites basées sur une combinaison unique : l'expérience d'un mari et d'une épouse, une expérience fondée sur une observation professionnelle des relations humaines, et un...",
        "coverImage": "https://covers.openlibrary.org/b/id/527967-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL25565715M",
        "downloadUrl": ""
    },
    {
        "title": "Braving the Wilderness",
        "author": "Brené Brown",
        "genre": "Self-Help, Psychology",
        "description": "Social scientist Brené Brown, PhD, LMSW, has sparked a global conversation about the experiences that bring meaning to our lives -- experiences of courage, vulnerability, love, belonging, shame, and empathy.",
        "coverImage": "https://covers.openlibrary.org/b/id/10622785-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26926001M",
        "downloadUrl": ""
    },
    {
        "title": "All About You (Quiz Book)",
        "author": "Lynda Madison",
        "genre": "Psychology",
        "description": "A psychology book by Lynda Madison, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/7612953-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26040092M",
        "downloadUrl": ""
    },
    {
        "title": "Frederick Douglass",
        "author": "Milton Meltzer & Stephen Alcorn",
        "genre": "Memoir, Education",
        "description": "A memoir book by Milton Meltzer & Stephen Alcorn, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/14812042-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL1090378M",
        "downloadUrl": ""
    },
    {
        "title": "Human Cargo",
        "author": "Caroline Moorehead",
        "genre": "Education",
        "description": "When Henri Dunant arrived home from the battle of Solferino in June 1859, full of disgust and pity at the treatment of wounded soldiers, Geneva was a small, pious, scholarly city, where people lived modestly and regarded themselves as enlightened...",
        "coverImage": "https://covers.openlibrary.org/b/id/181987-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9387750M",
        "downloadUrl": ""
    },
    {
        "title": "Whatever Happened to the Egyptians?",
        "author": "Galal Amin",
        "genre": "Education",
        "description": "A education book by Galal Amin, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/1054641-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3980005M",
        "downloadUrl": ""
    },
    {
        "title": "Act Like a Lady, Think Like a Man",
        "author": "Steve Harvey",
        "genre": "Self-Help",
        "description": "Steve Harvey, the host of the nationally syndicated Steve Harvey Morning Show, can't count the number of impressive women he's met over the years, whether it's through the \"Strawberry Letters\" segment of his program or while on tour for his comedy shows.",
        "coverImage": "https://covers.openlibrary.org/b/id/6298109-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Act_Like_a_Lady,_Think_Like_a_Man",
        "downloadUrl": ""
    },
    {
        "title": "Historic Lovers",
        "author": "W. L. George",
        "genre": "Memoir",
        "description": "A memoir book by W. L. George, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/10762675-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26894997M",
        "downloadUrl": ""
    },
    {
        "title": "The American Democracy",
        "author": "Thomas E. Patterson",
        "genre": "Education",
        "description": "A education book by Thomas E. Patterson, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/1083909-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL374264M",
        "downloadUrl": ""
    },
    {
        "title": "The Prince",
        "author": "Niccolò Machiavelli",
        "genre": "Classic, Education",
        "description": "A classic book by Niccolò Machiavelli, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6603635-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Prince",
        "downloadUrl": ""
    },
    {
        "title": "Who Was Martin Luther King, Jr.?",
        "author": "Bonnie Bader",
        "genre": "Memoir, Education",
        "description": "A memoir book by Bonnie Bader, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8219960-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL17989837M",
        "downloadUrl": ""
    },
    {
        "title": "Nazi Foreign Policy 1933–39",
        "author": "Sean Lang",
        "genre": "Education",
        "description": "A education book by Sean Lang, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL28414901M",
        "downloadUrl": ""
    },
    {
        "title": "The World Economic and Social Crisis",
        "author": "Fidel Castro",
        "genre": "Education",
        "description": "A education book by Fidel Castro, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL13709486M",
        "downloadUrl": ""
    },
    {
        "title": "Democracy in America",
        "author": "Alexis de Tocqueville",
        "genre": "Classic, Education",
        "description": "A classic book by Alexis de Tocqueville, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13281409-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Democracy_in_America",
        "downloadUrl": ""
    },
    {
        "title": "Rich Dad Poor Dad",
        "author": "Robert T. Kiyosaki",
        "genre": "Self-Help",
        "description": "Does school prepare children for the real world?",
        "coverImage": "https://covers.openlibrary.org/b/id/8315302-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Rich_Dad_Poor_Dad",
        "downloadUrl": ""
    },
    {
        "title": "Rich Dad's Cashflow Quadrant",
        "author": "Robert T. Kiyosaki",
        "genre": "Self-Help",
        "description": "A self-help book by Robert T. Kiyosaki, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11876411-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27128456M",
        "downloadUrl": ""
    },
    {
        "title": "The Art of War",
        "author": "Sun Tzu",
        "genre": "Classic, Education",
        "description": "Изкуството на войната е жизненоважно за държавата.",
        "coverImage": "https://covers.openlibrary.org/b/id/4849549-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Art_of_War",
        "downloadUrl": ""
    },
    {
        "title": "Utopia",
        "author": "Thomas More",
        "genre": "Classic, Education",
        "description": "THERE was recently a rather serious difference of opinion between that great expert in the art of government, His Invincible Majesty, King Henry the Eighth of England, and His Serene Highness, Prince Charles of Castile.",
        "coverImage": "https://covers.openlibrary.org/b/id/7222976-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Utopia_(book)",
        "downloadUrl": ""
    },
    {
        "title": "Elon Musk",
        "author": "Ashlee Vance",
        "genre": "Memoir",
        "description": "In the spirit of Steve Jobs and Moneyball, Elon Musk is both an illuminating and authorized look at the extraordinary life of one of Silicon Valley's most exciting, unpredictable, and ambitious entrepreneurs -- a real-life Tony Stark -- and a fascinating...",
        "coverImage": "https://covers.openlibrary.org/b/id/8463846-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Elon_Musk:_Tesla,_SpaceX,_and_the_Quest_for_a_Fantastic_Future",
        "downloadUrl": ""
    },
    {
        "title": "The End of Poverty",
        "author": "Jeffrey D. Sachs",
        "genre": "Education",
        "description": "It is still midmorning in Malawi when we arrive at a small village, Nthandire, about an hour outside of Lilongwe, the capital.",
        "coverImage": "https://covers.openlibrary.org/b/id/452515-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_End_of_Poverty",
        "downloadUrl": ""
    },
    {
        "title": "Human Rights in the World Community (2nd Edition)",
        "author": "Richard Pierre Claude & Burns H. Weston",
        "genre": "Education",
        "description": "A education book by Richard Pierre Claude & Burns H. Weston, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11649367-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8004602M",
        "downloadUrl": ""
    },
    {
        "title": "Make Time",
        "author": "Jake Knapp & John Zeratsky",
        "genre": "Self-Help",
        "description": "Do you ever wonder where your day went? Or daydream about activities you'll get to \"someday\"? Knapp and Zeratsky share their tactics for a four-step daily framework that you can use to systematically re-design your days. Highlight, Laser, Energize, Reflect.",
        "coverImage": "https://covers.openlibrary.org/b/id/14179816-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26964687M",
        "downloadUrl": ""
    },
    {
        "title": "Chosen Soldier",
        "author": "Dick Couch",
        "genre": "Education",
        "description": "IN combating terror, America can no longer depend on its conventional military superiority and the use of sophisticated technology. We are fighting guerrilla wars, against insurgents hidden in remote regions, often deep among the local population.",
        "coverImage": "https://covers.openlibrary.org/b/id/167925-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24270846M",
        "downloadUrl": ""
    },
    {
        "title": "The Informant",
        "author": "Kurt Eichenwald",
        "genre": "Education",
        "description": "The large gray van, its windows tinted to block the glances of the curious, pulled away from the Decatur Airport, heading toward Route 105.",
        "coverImage": "https://covers.openlibrary.org/b/id/527637-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Informant_(book)",
        "downloadUrl": ""
    },
    {
        "title": "Taking Drugs Seriously",
        "author": "Julian Cohen & James Kay",
        "genre": "Education",
        "description": "A education book by Julian Cohen & James Kay, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/2557238-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22103210M",
        "downloadUrl": ""
    },
    {
        "title": "Higher-Order Thinking Skills",
        "author": "Wendy Conklin",
        "genre": "Education",
        "description": "A education book by Wendy Conklin, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/9070408-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL49518139M",
        "downloadUrl": ""
    },
    {
        "title": "Help! My Teacher Hates Me",
        "author": "Meg F. Schneider",
        "genre": "Self-Help",
        "description": "If you're like most kids, you have very mixed feelings about school.",
        "coverImage": "https://covers.openlibrary.org/b/id/796368-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL1077864M",
        "downloadUrl": ""
    },
    {
        "title": "Building Classroom Discipline",
        "author": "C. M. Charles",
        "genre": "Education",
        "description": "A education book by C. M. Charles, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/138194-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL2031202M",
        "downloadUrl": ""
    },
    {
        "title": "Enhancing Professional Practice: A Framework for Teaching",
        "author": "Charlotte Danielson",
        "genre": "Education",
        "description": "This classic book is widely used by teachers at all levels, from novice to expert. It provides a solid foundation for recruitment and hiring, mentoring, coaching, and teacher evaluation.",
        "coverImage": "https://covers.openlibrary.org/b/id/660900-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24249660M",
        "downloadUrl": ""
    },
    {
        "title": "Tuesdays with Morrie",
        "author": "Mitch Albom",
        "genre": "Memoir, Psychology",
        "description": "The last class of my old professor's life took place once a week in his house, by a window in the study where he could watch a small hibiscus plant shed its pink leaves.",
        "coverImage": "https://covers.openlibrary.org/b/id/12560417-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Tuesdays_with_Morrie",
        "downloadUrl": ""
    },
    {
        "title": "Holt Sociology",
        "author": "W. LaVerne Thomas",
        "genre": "Education",
        "description": "Taking into account current sociological theory and current statistics, we bring the teacher a sociology program that gives the student the tools they need to discover the meaning behind behavior.",
        "coverImage": "https://covers.openlibrary.org/b/id/5306454-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9945554M",
        "downloadUrl": ""
    },
    {
        "title": "The Oxford Companion to Children's Literature",
        "author": "Humphrey Carpenter & Mari Prichard",
        "genre": "Education, Classic",
        "description": "A education book by Humphrey Carpenter & Mari Prichard, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/116960-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Oxford_Companion_to_Children%27s_Literature",
        "downloadUrl": ""
    },
    {
        "title": "The Harper American Literature",
        "author": "Donald McQuade, Robert Atwan, Martha Banta, Justin Kaplan, David Minter, Cecelia Tichi & Helen Vendler (Eds.)",
        "genre": "Education, Classic",
        "description": "A education book by Donald McQuade, Robert Atwan, Martha Banta, Justin Kaplan, David Minter, Cecelia Tichi & Helen Vendler (Eds.), available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/3806263-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL780902M",
        "downloadUrl": ""
    },
    {
        "title": "Every Last Word",
        "author": "Tamara Ireland Stone",
        "genre": "Young Adult, Children",
        "description": "Consumed by a stream of dark thoughts and worries that she can't turn off, a girl coping with Purely-Obsessional OCD learns to accept herself and take control of her life through her experiences in poetry club.",
        "coverImage": "https://covers.openlibrary.org/b/id/8861320-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27182358M",
        "downloadUrl": ""
    },
    {
        "title": "Poetry and Prose",
        "author": "Walt Whitman",
        "genre": "Classic, Drama",
        "description": "A classic book by Walt Whitman, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/929356-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL814936M",
        "downloadUrl": ""
    },
    {
        "title": "Prose and Poetry",
        "author": "Stephen Crane",
        "genre": "Classic, Drama",
        "description": "A classic book by Stephen Crane, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/717689-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22048735M",
        "downloadUrl": ""
    },
    {
        "title": "Milk and Honey",
        "author": "Rupi Kaur",
        "genre": "Drama, Romance",
        "description": "The book is divided into four chapters, each chapter serves a different purpose. They deal with different pains; heal different heartaches.",
        "coverImage": "https://covers.openlibrary.org/b/id/8743595-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Milk_and_Honey_(poetry_collection)",
        "downloadUrl": ""
    },
    {
        "title": "The Collected Poems",
        "author": "Reynolds Price",
        "genre": "Drama",
        "description": "This volume presents the full range of Reynolds Price's poetic accomplishment over the past thirty-six years. His first three collections are brought together in their entirety; and a masterful new collection, The Unaccountable Worth of the World, is...",
        "coverImage": "https://covers.openlibrary.org/b/id/6799239-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL1012469M",
        "downloadUrl": ""
    },
    {
        "title": "Plays 1937–1955",
        "author": "Tennessee Williams",
        "genre": "Classic, Drama",
        "description": "Contains: Spring Storm Not About Nightingales Battle of Angels I Rise in Flame, Cried the Phoenix From 27 Wagons Full of Cotton (1946) 27 Wagons Full of Cotton The Lady of Larkspur Lotion The Last of My Solid Gold Watches Portrait of a Madonna Auto-da-Fé Lord...",
        "coverImage": "https://covers.openlibrary.org/b/id/9176067-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL6781906M",
        "downloadUrl": ""
    },
    {
        "title": "Party Games (Fear Street)",
        "author": "R. L. Stine",
        "genre": "Horror, Young Adult, Adventure",
        "description": "Despite her friend's warning, Rachel is excited to attend Brendan Fear's birthday party at his family's estate on mysterious Fear Island, but soon someone introduces a game of murder and all of the guests are in danger.",
        "coverImage": "https://covers.openlibrary.org/b/id/7313236-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Party%20Games%20(Fear%20Street)%20R.%20L.%20Stine&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "All My Sons",
        "author": "Arthur Miller",
        "genre": "Classic, Drama",
        "description": "Set during World War II, a troubled father and son know that a second son will never return from the war, even though the mother believes her missing boy will soon come home.",
        "coverImage": "https://covers.openlibrary.org/b/id/9184453-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/All_My_Sons",
        "downloadUrl": ""
    },
    {
        "title": "The Crucible",
        "author": "Arthur Miller",
        "genre": "Classic, Drama",
        "description": "In Salem, Massachusetts, a dozen teen-age girls and a black slave woman are caught dancing in the woods around a bubbling cauldron.",
        "coverImage": "https://covers.openlibrary.org/b/id/8431392-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Crucible",
        "downloadUrl": ""
    },
    {
        "title": "Coffin Gap",
        "author": "Les Savage, Jr.",
        "genre": "Adventure, Fiction",
        "description": "A doctor takes on powerful men whose greed threatens his town with typhoid and ecological disaster. One rogue is a mine owner, the other a rancher. Dr.",
        "coverImage": "https://covers.openlibrary.org/b/id/3862299-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL346363M",
        "downloadUrl": ""
    },
    {
        "title": "Battlefield Earth",
        "author": "L. Ron Hubbard",
        "genre": "Fiction, Adventure",
        "description": "\"Man,\" said Terl, \"is an endangered species.\"",
        "coverImage": "https://covers.openlibrary.org/b/id/866572-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Battlefield_Earth_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Day After Tomorrow",
        "author": "Jon Symon",
        "genre": "Fiction",
        "description": "A fiction book by Jon Symon, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/search?q=The%20Day%20After%20Tomorrow%20Jon%20Symon&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Single Combat",
        "author": "Dean Ing",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by Dean Ing, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6562755-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24219771M",
        "downloadUrl": ""
    },
    {
        "title": "Slumber Mountain",
        "author": "Max Brand",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by Max Brand, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/1409157-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL672617M",
        "downloadUrl": ""
    },
    {
        "title": "The Ugly Duckling",
        "author": "Iris Johansen",
        "genre": "Romance, Fiction",
        "description": "If fate suddenly made you more beautiful that you ever dreamed possible, would it be the beginning of a fairy tale, or your worst nightmare? The brutal attack should have killed anybody, but Nell Calder did more than survive.",
        "coverImage": "https://covers.openlibrary.org/b/id/367970-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL799903M",
        "downloadUrl": ""
    },
    {
        "title": "The South Platte",
        "author": "Jory Sherman",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by Jory Sherman, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/4673492-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7829481M",
        "downloadUrl": ""
    },
    {
        "title": "The Awakening",
        "author": "Kate Chopin",
        "genre": "Classic, Adventure",
        "description": "A green and a yellow parrot, which hung in a cage outside the door, kept repeating over and over: \"Allez vous-en!",
        "coverImage": "https://covers.openlibrary.org/b/id/8750241-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL50494550M",
        "downloadUrl": ""
    },
    {
        "title": "Later Works",
        "author": "Richard Wright",
        "genre": "Classic",
        "description": "A classic book by Richard Wright, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/717746-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8420631M",
        "downloadUrl": ""
    },
    {
        "title": "The Blood of the Lamb",
        "author": "Thomas F. Monteleone",
        "genre": "Horror, Mystery",
        "description": "A horror book by Thomas F. Monteleone, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6943741-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24938495M",
        "downloadUrl": ""
    },
    {
        "title": "Coyote Waits",
        "author": "Tony Hillerman",
        "genre": "Mystery, Adventure",
        "description": "OFFICER JIM CHEE was thinking that either his right front tire was a little low or there was something wrong with the shock on that side.",
        "coverImage": "https://covers.openlibrary.org/b/id/45464-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Coyote_Waits",
        "downloadUrl": ""
    },
    {
        "title": "Year of the Dragon",
        "author": "Robert Daley",
        "genre": "Mystery, Fiction",
        "description": "Outside the Golden Palace on the night of the massacre a hard rain was falling.",
        "coverImage": "https://covers.openlibrary.org/b/id/4635974-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9773041M",
        "downloadUrl": ""
    },
    {
        "title": "The Berkut",
        "author": "Joseph Heywood",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by Joseph Heywood, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/4174353-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Berkut",
        "downloadUrl": ""
    },
    {
        "title": "Sky Masters",
        "author": "Dale Brown",
        "genre": "Adventure, Mystery",
        "description": "A adventure book by Dale Brown, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/270518-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL1890946M",
        "downloadUrl": ""
    },
    {
        "title": "Another Marvelous Thing",
        "author": "Laurie Colwin",
        "genre": "Fiction",
        "description": "A fiction book by Laurie Colwin, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL52544668M",
        "downloadUrl": ""
    },
    {
        "title": "To Have and Have Not",
        "author": "Ernest Hemingway",
        "genre": "Classic",
        "description": "This 1936 novel tells the story of an American fishing boat skipper who dabbles in a little smuggling to make ends meet. In need of money for his family the captain reluctantly becomes agrees to smuggle a group of Chinese immigrants from Cuba to Florida.",
        "coverImage": "https://covers.openlibrary.org/b/id/428087-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL51005101M",
        "downloadUrl": ""
    },
    {
        "title": "Never Such Innocence",
        "author": "Nicola Thorne",
        "genre": "Fiction",
        "description": "A fiction book by Nicola Thorne, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/10617506-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL20679561M",
        "downloadUrl": ""
    },
    {
        "title": "Shadows",
        "author": "Kimberly Rangel",
        "genre": "Horror, Fiction",
        "description": "A horror book by Kimberly Rangel, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/4970763-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8241725M",
        "downloadUrl": ""
    },
    {
        "title": "The Essential Hemingway",
        "author": "Ernest Hemingway",
        "genre": "Classic",
        "description": "The Essential Hemingway containing one complete novel “Fiesta” (aka “The Sun Also Rises”), extracts from three others, twenty-five short stories, and a chapter from 'Death in the Afternoon'",
        "coverImage": "https://covers.openlibrary.org/b/id/72577-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL60615075M",
        "downloadUrl": ""
    },
    {
        "title": "True at First Light",
        "author": "Ernest Hemingway",
        "genre": "Classic, Mystery, Adventure",
        "description": "\"Both revealing self-portrait and dramatic fictional chronicle of his final African safari, Ernest Hemingway's last unpublished work was written when he returned from Kenya in 1953.\" (From the 1999 hardback edition dustjacket.)",
        "coverImage": "https://covers.openlibrary.org/b/id/428408-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/True_at_First_Light",
        "downloadUrl": ""
    },
    {
        "title": "Across the River and into the Trees",
        "author": "Ernest Hemingway",
        "genre": "Classic",
        "description": "The story of Richard Cantwell, a war-ravaged American colonel stationed in Italy at the close of the Second World War, and his love for a young Italian countess.",
        "coverImage": "https://covers.openlibrary.org/b/id/14354-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Across_the_River_and_into_the_Trees",
        "downloadUrl": ""
    },
    {
        "title": "The Secret History",
        "author": "Donna Tartt",
        "genre": "Mystery, Classic",
        "description": "Śnieg w gó­rach top­niał, a Bun­ny nie żył już od kil­ku ty­go­dni, za­nim zda­li­śmy so­bie spra­wę z po­wa­gi na­szej sy­tu­acji.",
        "coverImage": "https://covers.openlibrary.org/b/id/744854-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Secret_History",
        "downloadUrl": ""
    },
    {
        "title": "Portrait of a Romantic",
        "author": "Steven Millhauser",
        "genre": "Fiction",
        "description": "A fiction book by Steven Millhauser, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL16492746M",
        "downloadUrl": ""
    },
    {
        "title": "Eclipse",
        "author": "Stephenie Meyer",
        "genre": "Young Adult, Horror",
        "description": "Edward's soft voice came from behind me. I turned to see him spring lightly up the porch steps, his hair windblown from running. He pulled me into his arms at once, just like he had in the parking lot, and kissed me again. This kiss frightened me.",
        "coverImage": "https://covers.openlibrary.org/b/id/12643410-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL61346164M",
        "downloadUrl": ""
    },
    {
        "title": "New Moon",
        "author": "Stephenie Meyer",
        "genre": "Young Adult, Horror, Children",
        "description": "MY MOTHER DROVE ME TO THE AIRPORT WITH THE windows rolled down.",
        "coverImage": "https://covers.openlibrary.org/b/id/12643406-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/New_Moon_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Breaking Dawn",
        "author": "Stephenie Meyer",
        "genre": "Young Adult, Mystery, Horror",
        "description": "To be irrevocably in love with a vampire is both fantasy and nightmare woven into a dangerously heightened reality for Bella Swan.",
        "coverImage": "https://covers.openlibrary.org/b/id/12643419-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Breaking_Dawn",
        "downloadUrl": ""
    },
    {
        "title": "Wizard and Glass",
        "author": "Stephen King",
        "genre": "Horror, Fantasy, Adventure",
        "description": "The town of Candleton was a poisoned and irradiated ruin, but not dead; after all the centuries it still twitched with tenebrous life-trundling beetles the size of turtles, birds that looked like small, misshapen dragonlets, a few stumbling robots that passed...",
        "coverImage": "https://covers.openlibrary.org/b/id/14657088-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7574047M",
        "downloadUrl": ""
    },
    {
        "title": "Different Seasons",
        "author": "Stephen King",
        "genre": "Horror, Mystery",
        "description": "There's a guy like me in every state and federal prison in America, I guess-I'm the guy who can get it for you.",
        "coverImage": "https://covers.openlibrary.org/b/id/14655761-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Different_Seasons",
        "downloadUrl": ""
    },
    {
        "title": "Dolores Claiborne",
        "author": "Stephen King",
        "genre": "Horror, Fiction",
        "description": "Suspected of killing Vera Donovan, her wealthy employer, Dolores Claiborne tells police the story of her life, harkening back to her disintegrating marriage and the suspicious death of her violent husband, Joe St. George, thirty years earlier.",
        "coverImage": "https://covers.openlibrary.org/b/id/9255997-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Dolores_Claiborne",
        "downloadUrl": ""
    },
    {
        "title": "Roadwork",
        "author": "Stephen King",
        "genre": "Horror, Mystery",
        "description": "He kept doing things without letting himself think about them.",
        "coverImage": "https://covers.openlibrary.org/b/id/14651941-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Roadwork_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Maze Runner",
        "author": "James Dashner",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "He began his new life standing up, surrounded by cold darkness and stale, dusty air.",
        "coverImage": "https://covers.openlibrary.org/b/id/10464801-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Maze_Runner",
        "downloadUrl": ""
    },
    {
        "title": "The Scorch Trials",
        "author": "James Dashner",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "She spoke to him before the world fell apart.",
        "coverImage": "https://covers.openlibrary.org/b/id/6636110-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Scorch_Trials",
        "downloadUrl": ""
    },
    {
        "title": "The Death Cure",
        "author": "James Dashner",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "It was the smell that began to drive Thomas slightly mad.",
        "coverImage": "https://covers.openlibrary.org/b/id/6935538-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Death_Cure",
        "downloadUrl": ""
    },
    {
        "title": "The Kill Order",
        "author": "James Dashner",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "Mark shivered with cold, something he hadn't done in a long time.",
        "coverImage": "https://covers.openlibrary.org/b/id/8157057-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Kill_Order",
        "downloadUrl": ""
    },
    {
        "title": "White Fang and The Call of the Wild",
        "author": "Jack London",
        "genre": "Adventure, Classic",
        "description": "BUCK did not read the newspapers, or he would have known that trouble was brewing, not alone for himself, but for every tide-water dog, strong of muscle and with warm, long hair, from Puget Sound to San Diego.",
        "coverImage": "https://covers.openlibrary.org/b/id/119272-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL42282378M",
        "downloadUrl": ""
    },
    {
        "title": "The Hawthorn Conspiracy",
        "author": "Stephen Hesla",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by Stephen Hesla, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/12918229-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL2843040M",
        "downloadUrl": ""
    },
    {
        "title": "Uncle Tom's Cabin",
        "author": "Harriet Beecher Stowe",
        "genre": "Classic",
        "description": "LATE in the afternoon of a chilly day in February, two gentlemen were sitting alone over their wine, in a well-furnished dining parlor, in the town of P-, in Kentucky.",
        "coverImage": "https://covers.openlibrary.org/b/id/12728198-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Uncle_Tom%27s_Cabin",
        "downloadUrl": ""
    },
    {
        "title": "Moby-Dick",
        "author": "Herman Melville",
        "genre": "Classic, Fantasy, Adventure",
        "description": "\"Command the murderous chalices! Drink ye harpooners! Drink and swear, ye men that man the deathful whaleboat's bow -- Death to Moby Dick!\" So Captain Ahab binds his crew to fulfil his obsession -- the destruction of the great white whale.",
        "coverImage": "https://covers.openlibrary.org/b/id/10544254-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Moby-Dick",
        "downloadUrl": ""
    },
    {
        "title": "My Ántonia",
        "author": "Willa Cather",
        "genre": "Classic, Romance",
        "description": "I FIRST HEARD of Antonia on what seemed to me an interminable journey across the great midland plain of North America.",
        "coverImage": "https://covers.openlibrary.org/b/id/8369013-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/My_%C3%81ntonia",
        "downloadUrl": ""
    },
    {
        "title": "Prey",
        "author": "Michael Crichton",
        "genre": "Fiction",
        "description": "Things never turn out the way you think they will.",
        "coverImage": "images/Prey.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Prey_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "A Beautiful Mind",
        "author": "Sylvia Nasar",
        "genre": "Memoir, Fiction",
        "description": "AMONG JOHN NASH'S EARLIEST MEMORIES is one in which, as a child of about two or three, he is listening to his maternal grandmother play the piano in the front parlor of the old Tazewell Street house, high on a breezy hill overlooking the city of Bluefield...",
        "coverImage": "https://covers.openlibrary.org/b/id/480024-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Beautiful_Mind_(book)",
        "downloadUrl": ""
    },
    {
        "title": "The Devil Wears Prada",
        "author": "Lauren Weisberger",
        "genre": "Comedy, Fiction",
        "description": "The light hadn't even officially turned green at the intersection of 17th and Broadway before an army of overconfident yellow cabs roared past the tiny deathtrap I was attempting to navigate around the city streets.",
        "coverImage": "https://covers.openlibrary.org/b/id/528271-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Devil_Wears_Prada_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "A Little Princess",
        "author": "Frances Hodgson Burnett",
        "genre": "Children, Young Adult",
        "description": "Once on a dark winter's day, when the yellow fog hung so thick and heavy in the streets of London that the lamps were lighted and the shop windows blazed with gas as they do at night, an odd-looking girl sat in a cab with her father and was driven rather...",
        "coverImage": "https://covers.openlibrary.org/b/id/2328315-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Little_Princess",
        "downloadUrl": ""
    },
    {
        "title": "To the Gates of Hell",
        "author": "Don Silverman",
        "genre": "Fiction",
        "description": "\"American Film\" is a magazine published by The American Film Institute from 1975-1992. 10 issues were published yearly, with 166 issues in total.",
        "coverImage": "https://covers.openlibrary.org/b/id/7884139-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL56827158M",
        "downloadUrl": ""
    },
    {
        "title": "A Walk to Remember",
        "author": "Nicholas Sparks",
        "genre": "Romance, Young Adult, Children",
        "description": "In 1958, Beaufort, North Carolina, which is located on the coast near Morehead City, was a place like many other small southern towns.",
        "coverImage": "https://covers.openlibrary.org/b/id/229771-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Walk_to_Remember_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Dear John",
        "author": "Nicholas Sparks",
        "genre": "Romance, Children",
        "description": "John, a high school dropout, enlists in the Army not knowing what else to do with his life. While in the Army he meets Savannah, they fall in love and she awaits his return from the Army. After 9/11 John feels it's his duty to re-enlist.",
        "coverImage": "https://covers.openlibrary.org/b/id/2379032-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Dear_John_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Choice",
        "author": "Nicholas Sparks",
        "genre": "Romance, Fiction",
        "description": "Travis Parker has everything a man could want: a good job, loyal friends, even a waterfront home in small-town North Carolina.",
        "coverImage": "https://covers.openlibrary.org/b/id/1235154-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Choice_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Guardian",
        "author": "Nicholas Sparks",
        "genre": "Romance, Mystery",
        "description": "In the years since Jim had died, Julie Barenson had somehow found a way to start living again.",
        "coverImage": "https://covers.openlibrary.org/b/id/286172-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Guardian_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Cat Among the Pigeons",
        "author": "Agatha Christie",
        "genre": "Mystery, Fiction",
        "description": "ABOUT two months earlier than the first day of the summer term at Meadowbank, certain events had taken place which were to have unexpected repercussions in that celebrated girls' school.",
        "coverImage": "https://covers.openlibrary.org/b/id/12852588-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Cat_Among_the_Pigeons",
        "downloadUrl": ""
    },
    {
        "title": "Nights in Rodanthe",
        "author": "Nicholas Sparks",
        "genre": "Romance, Fiction",
        "description": "From the #1 New York Times bestselling author Nicholas Sparks comes a tender story of hope and joy; of sacrifice and forgiveness -- a moving reminder that love is possible at any age, at any time, and often comes when we least expect it.",
        "coverImage": "https://covers.openlibrary.org/b/id/286349-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Nights_in_Rodanthe_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Message in a Bottle",
        "author": "Nicholas Sparks",
        "genre": "Romance, Fiction",
        "description": "Divorced and disillusioned about relationships, Theresa Osborne is jogging when she finds a bottle on the beach. Inside is a letter of love and longing to \"Catherine,\" signed simply \"Garrett.\" Challenged by the mystery and pulled by emotions she doesn't fully...",
        "coverImage": "https://covers.openlibrary.org/b/id/540720-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Message_in_a_Bottle_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Notebook",
        "author": "Nicholas Sparks",
        "genre": "Romance, Fiction",
        "description": "Who am I? And how, I wonder, will this story end?",
        "coverImage": "https://covers.openlibrary.org/b/id/7382153-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Notebook_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Lucky One",
        "author": "Nicholas Sparks",
        "genre": "Romance, Mystery",
        "description": "In his 14th book, bestselling author Nicholas Sparks tells the unforgettable story of a man whose brushes with death lead him to the love of his life.",
        "coverImage": "https://covers.openlibrary.org/b/id/5360987-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Lucky_One_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Wedding",
        "author": "Nicholas Sparks",
        "genre": "Romance, Fiction",
        "description": "It's heartbreaking to think that your wife may not love you, and that night, after Jane had carried the perfume up to our bedroom, I sat on the couch for hours, wondering how this situation had come to pass.",
        "coverImage": "https://covers.openlibrary.org/b/id/287599-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3697205M",
        "downloadUrl": ""
    },
    {
        "title": "The Best of Me",
        "author": "Nicholas Sparks",
        "genre": "Romance, Fiction",
        "description": "In the spring of 1984, high school students Amanda Collier and Dawson Cole fell deeply, irrevocably in love. Though they were from opposite sides of the tracks, their love for one another seemed to defy the realities of life in the small town of Oriental...",
        "coverImage": "https://covers.openlibrary.org/b/id/6747040-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Best_of_Me_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Help",
        "author": "Kathryn Stockett",
        "genre": "Drama",
        "description": "Three ordinary women are about to take one extraordinary step. Twenty-two-year-old Skeeter has just returned home after graduating from Ole Miss.",
        "coverImage": "images/help.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Help_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "A Thousand Splendid Suns",
        "author": "Khaled Hosseini",
        "genre": "Drama",
        "description": "After 103 weeks on the New York Times bestseller list and with four million copies of The Kite Runner shipped, Khaled Hosseini returns with a beautiful, riveting, and haunting novel that confirms his place as one of the most important literary writers today.",
        "coverImage": "https://covers.openlibrary.org/b/id/8579790-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Thousand_Splendid_Suns",
        "downloadUrl": ""
    },
    {
        "title": "Divergent",
        "author": "Veronica Roth",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "‘Divergent’ is the first in a trilogy of dystopian, YA novels by Veronica Roth. The book is written from Beatrice Prior’s (Tris), point of view and is written in short chapters making it easy to put down and pick up again.",
        "coverImage": "https://covers.openlibrary.org/b/id/13274634-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Divergent_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Allegiant",
        "author": "Veronica Roth",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "The faction-based society that Tris Prior once believed in is shattered -- fractured by violence and power struggles and scarred by loss and betrayal. So when offered a chance to explore the world past the limits she's known, Tris is ready.",
        "coverImage": "https://covers.openlibrary.org/b/id/7276393-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Allegiant_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Insurgent",
        "author": "Veronica Roth",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "One choice can transform you--or it can destroy you. But every choice has consequences, and as unrest surges in the factions all around her, Tris Prior must continue trying to save those she loves--and herself--while grappling with haunting questions of grief...",
        "coverImage": "https://covers.openlibrary.org/b/id/7083755-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Insurgent_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Four: A Divergent Collection",
        "author": "Veronica Roth",
        "genre": "Dystopian, Fiction, Young Adult",
        "description": "This collection of stories follows Four, also known as Tobias Eaton. If you enjoyed the Divergent series, you will love reading the story you know and love in Tobias' view.",
        "coverImage": "https://covers.openlibrary.org/b/id/7314248-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Four:_A_Divergent_Collection",
        "downloadUrl": ""
    },
    {
        "title": "The Red Pyramid",
        "author": "Rick Riordan",
        "genre": "Fantasy, Adventure",
        "description": "If you are listening to this, you are in grave danger",
        "coverImage": "https://covers.openlibrary.org/b/id/11272966-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Red_Pyramid",
        "downloadUrl": ""
    },
    {
        "title": "The Serpent's Shadow",
        "author": "Rick Riordan",
        "genre": "Fantasy, Adventure",
        "description": "He's b-a-a-ack! Despite their best efforts, Carter and Sadie Kane can't seem to keep Apophis, the chaos snake, down. Now Apophis is threatening to plunge the world into eternal darkness, and the Kanes are faced with the impossible task of having to destroy...",
        "coverImage": "https://covers.openlibrary.org/b/id/7269191-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL38811058M",
        "downloadUrl": ""
    },
    {
        "title": "The Last Olympian",
        "author": "Rick Riordan",
        "genre": "Fantasy, Adventure",
        "description": "The end of the world started when a pegasus landed on the hood of my car.",
        "coverImage": "https://covers.openlibrary.org/b/id/6624107-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Last_Olympian",
        "downloadUrl": ""
    },
    {
        "title": "The Battle of the Labyrinth",
        "author": "Rick Riordan",
        "genre": "Fantasy, Adventure",
        "description": "The last thing I wanted to do on my summer break was blow up another school.",
        "coverImage": "https://covers.openlibrary.org/b/id/6274739-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Battle_of_the_Labyrinth",
        "downloadUrl": ""
    },
    {
        "title": "The Titan's Curse",
        "author": "Rick Riordan",
        "genre": "Fantasy, Adventure",
        "description": "When Percy Jackson gets an urgent distress call from his friend Grover, he immediately prepares for battle. He knows he will need his powerful demigod allies at his side, his trusty bronze sword Riptide, and…a ride from his mom.",
        "coverImage": "https://covers.openlibrary.org/b/id/14601475-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Titan%27s_Curse",
        "downloadUrl": ""
    },
    {
        "title": "The Adventures of Tom Sawyer & Huckleberry Finn",
        "author": "Mark Twain",
        "genre": "Adventure, Classic",
        "description": "Contains: - Adventures of Tom Sawyer - [Adventures of Huckleberry Finn] ( - The Prince and the Pauper",
        "coverImage": "https://covers.openlibrary.org/b/id/8759522-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26237181M",
        "downloadUrl": ""
    },
    {
        "title": "Heaven Can Wait",
        "author": "Leonore Fleischer",
        "genre": "Fantasy, Romance",
        "description": "A fantasy book by Leonore Fleischer, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6511324-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL10682998M",
        "downloadUrl": ""
    },
    {
        "title": "The Colossus Rises",
        "author": "Peter Lerangis",
        "genre": "Fantasy, Young Adult, Adventure",
        "description": "Teens Jack, Marco, Aly, and Cass begin a quest to find seven pieces of Atlantis' power that were hidden long ago and that will, if returned to Atlantis, save them from certain death due to the genetic abnormality that also gives them superior abilities.",
        "coverImage": "https://covers.openlibrary.org/b/id/7899510-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL25393524M",
        "downloadUrl": ""
    },
    {
        "title": "Lost in Babylon",
        "author": "Peter Lerangis",
        "genre": "Fantasy, Young Adult, Adventure",
        "description": "Journeying to the ancient city of Babylon when Bhegad tracks down Marco, the companions face a daunting choice involving a dire trap and a long-lost figure from Jack's past.",
        "coverImage": "https://covers.openlibrary.org/b/id/9332950-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27151277M",
        "downloadUrl": ""
    },
    {
        "title": "The Tomb of Shadows",
        "author": "Peter Lerangis",
        "genre": "Fantasy, Fiction",
        "description": "A fantasy book by Peter Lerangis, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11229638-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32659882M",
        "downloadUrl": ""
    },
    {
        "title": "The Curse of the King",
        "author": "Peter Lerangis",
        "genre": "Fantasy, Adventure, Children",
        "description": "A fantasy book by Peter Lerangis, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11246589-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32917487M",
        "downloadUrl": ""
    },
    {
        "title": "Eleanor & Park",
        "author": "Rainbow Rowell",
        "genre": "Young Adult, Romance, Children",
        "description": "## Two misfits. One extraordinary love. ## ---------- ## Eleanor ## ...Red hair, wrong clothes. Standing behind him until he turns his head. Lying beside him until he wakes up. Making everyone else seem drabber and flatter and never good enough... Eleanor.",
        "coverImage": "https://covers.openlibrary.org/b/id/12917595-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Eleanor_%26_Park",
        "downloadUrl": ""
    },
    {
        "title": "In the Big Country",
        "author": "John Jakes",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by John Jakes, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/1364849-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24513516M",
        "downloadUrl": ""
    },
    {
        "title": "The Fault in Our Stars",
        "author": "John Green",
        "genre": "Young Adult, Children",
        "description": "Late in the winter of my seventeenth year, my mother decided I was depressed, presumably because I rarely left the house, spent quite a lot of time in bed, read the same book over a over, ate infrequently, and devoted quite a bit of my abundant free time to...",
        "coverImage": "https://covers.openlibrary.org/b/id/7418786-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Fault_in_Our_Stars",
        "downloadUrl": ""
    },
    {
        "title": "An Abundance of Katherines",
        "author": "John Green",
        "genre": "Young Adult, Romance, Comedy",
        "description": "Katherine V thought boys were gross Katherine X just wanted to be friends Katherine XVIII dumped him in an e-mail K-19 broke his heart When it comes to relationships, Colin Singleton's type happens to be girls named Katherine.",
        "coverImage": "https://covers.openlibrary.org/b/id/14559681-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/An_Abundance_of_Katherines",
        "downloadUrl": ""
    },
    {
        "title": "Where She Went",
        "author": "Gayle Forman",
        "genre": "Young Adult, Children",
        "description": "It's been three years since the devastating accident . . . three years since Mia walked out of Adam's life forever. Now living on opposite coasts, Mia is Juilliard's rising star and Adam is LA tabloid fodder, thanks to his new rock star status and celebrity...",
        "coverImage": "https://covers.openlibrary.org/b/id/6712819-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24552641M",
        "downloadUrl": ""
    },
    {
        "title": "If I Stay",
        "author": "Gayle Forman",
        "genre": "Young Adult, Children, Drama",
        "description": "Just listen, Adam says with a voice that sounds like shrapnel. I open my eyes wide now. I sit up as much as I can. And I listen. Stay, he says. Choices.",
        "coverImage": "https://covers.openlibrary.org/b/id/6300478-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/If_I_Stay",
        "downloadUrl": ""
    },
    {
        "title": "The Five People You Meet in Heaven",
        "author": "Mitch Albom",
        "genre": "Drama",
        "description": "This is a story about a man named Eddie and it begins at the end, with Eddie dying in the sun.",
        "coverImage": "https://covers.openlibrary.org/b/id/12553870-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Five_People_You_Meet_in_Heaven",
        "downloadUrl": ""
    },
    {
        "title": "The First Phone Call from Heaven",
        "author": "Mitch Albom",
        "genre": "Drama",
        "description": "A drama book by Mitch Albom, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/15449126-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL63554209M",
        "downloadUrl": ""
    },
    {
        "title": "The Time Keeper",
        "author": "Mitch Albom",
        "genre": "Drama, Fantasy",
        "description": "In The Time Keeper, the inventor of the world's first clock is punished for trying to measure God's greatest gift. He is banished to a cave for centuries and forced to listen to the voices of all who come after him seeking more days, more years.",
        "coverImage": "https://covers.openlibrary.org/b/id/12560436-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Time_Keeper",
        "downloadUrl": ""
    },
    {
        "title": "The Forty Rules of Love",
        "author": "Elif Shafak",
        "genre": "Drama",
        "description": "In this lyrical, exuberant tale, acclaimed Turkish author Elif Shafak, author of The Island of Missing Trees (a Reese's Book Club Pick), incarnates Rumi's timeless message of love The Forty Rules of Love unfolds two tantalizing parallel narratives—one...",
        "coverImage": "https://covers.openlibrary.org/b/id/9078986-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Forty_Rules_of_Love",
        "downloadUrl": ""
    },
    {
        "title": "Stories & Early Novels",
        "author": "Raymond Chandler",
        "genre": "Mystery, Classic",
        "description": "A mystery book by Raymond Chandler, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/929337-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL1119180M",
        "downloadUrl": ""
    },
    {
        "title": "Travels and Other Writings",
        "author": "William Bartram",
        "genre": "Memoir, Classic",
        "description": "AT the request of Dr. Fothergill, of London, to search the Floridas, and the western parts of Carolina and Georgia, for the discovery of rare and useful productions of nature, chiefly in the vegetable kingdom; in April, 1773, I embarked for Charleston, South...",
        "coverImage": "https://covers.openlibrary.org/b/id/929342-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8684807M",
        "downloadUrl": ""
    },
    {
        "title": "Stories, Novels & Essays",
        "author": "Charles W. Chesnutt",
        "genre": "Classic",
        "description": "Publisher description: Charles W. Chesnutt broke new ground in American literature with searching explorations of the meaning of race and innovative use of African American speech and folklore.",
        "coverImage": "https://covers.openlibrary.org/b/id/955888-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3948649M",
        "downloadUrl": ""
    },
    {
        "title": "Early Novels & Stories",
        "author": "Willa Cather",
        "genre": "Classic",
        "description": "The first of three volumes presenting the writings of Willa Cather includes her early book of stories and first four novels.",
        "coverImage": "https://covers.openlibrary.org/b/id/717717-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL23258465M",
        "downloadUrl": ""
    },
    {
        "title": "Novels / Collected Stories",
        "author": "Edith Wharton",
        "genre": "Classic",
        "description": "Professor Joslin, who, as our readers are doubtless aware, is engaged in writing the Ufe of Mrs. Aubyn, asks us to state that he will be greatly indebted to any of the famous novelist's friends who will furnish him with information concerning the period...",
        "coverImage": "https://covers.openlibrary.org/b/id/7161855-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Novels%20%2F%20Collected%20Stories%20Edith%20Wharton&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Later Novels & Other Writings",
        "author": "Raymond Chandler",
        "genre": "Mystery, Classic",
        "description": "Stories and Early Novels includes every story that Chandler did not later incorporate into a novel - thirteen in all. Drawn from the pages of Black Mask and Dime Detective, these stories show how Chandler adapted the violent conventions of the pulp magazines...",
        "coverImage": "https://covers.openlibrary.org/b/id/929338-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL18518975M",
        "downloadUrl": ""
    },
    {
        "title": "Novels and Social Writings",
        "author": "Jack London",
        "genre": "Adventure, Classic",
        "description": "BUT you can't do it, you know,\" friends said, to whom I applied for assistance in the matter of sinking myself down into the East End of London.",
        "coverImage": "https://covers.openlibrary.org/b/id/9223716-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL23256649M",
        "downloadUrl": ""
    },
    {
        "title": "The Leatherstocking Tales, Volume I",
        "author": "James Fenimore Cooper",
        "genre": "Classic, Adventure",
        "description": "IT was a feature peculiar to the colonial wars of North America, that the toils and dangers of the wilderness were to be encountered before the adverse hosts could meet.",
        "coverImage": "https://covers.openlibrary.org/b/id/8236937-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=The%20Leatherstocking%20Tales%2C%20Volume%20I%20James%20Fenimore%20Cooper&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Tales and Sketches",
        "author": "Nathaniel Hawthorne",
        "genre": "Classic, Horror",
        "description": "Contains 33 stories: Alice Doane's Appeal Ambitious Guest Artist of the Beautiful Birth-mark Celestial Rail-road Christmas Banquet Dr.",
        "coverImage": "https://covers.openlibrary.org/b/id/1811963-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Tales%20and%20Sketches%20Nathaniel%20Hawthorne&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Mildred Pierce",
        "author": "James M. Cain",
        "genre": "Mystery, Drama",
        "description": "A mystery book by James M. Cain, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/499184-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Mildred_Pierce",
        "downloadUrl": ""
    },
    {
        "title": "The Age of Innocence",
        "author": "Edith Wharton",
        "genre": "Classic, Romance",
        "description": "ON a January evening of the early seventies, Christine Nilsson was singing in Faust at the Academy of Music in New York.",
        "coverImage": "https://covers.openlibrary.org/b/id/11196262-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Age_of_Innocence",
        "downloadUrl": ""
    },
    {
        "title": "The False Prince",
        "author": "Jennifer A. Nielsen",
        "genre": "Fantasy, Young Adult, Adventure",
        "description": "In the country of Carthya, a devious nobleman engages four orphans in a brutal competition to be selected to impersonate the king's long-missing son in an effort to avoid a civil war.",
        "coverImage": "https://covers.openlibrary.org/b/id/12817931-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL38583357M",
        "downloadUrl": ""
    },
    {
        "title": "The Testament",
        "author": "John Grisham",
        "genre": "Mystery, Fiction",
        "description": "DOWN TO THE LAST DAY, even the last hour now.",
        "coverImage": "https://covers.openlibrary.org/b/id/9322888-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32776507M",
        "downloadUrl": ""
    },
    {
        "title": "The Summons",
        "author": "John Grisham",
        "genre": "Mystery, Fiction",
        "description": "It came by mail, regular postage, the old-fashioned way since the Judge was almost eighty and distrusted modern devices.",
        "coverImage": "https://covers.openlibrary.org/b/id/9323409-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32236654M",
        "downloadUrl": ""
    },
    {
        "title": "For the Roses",
        "author": "Julie Garwood",
        "genre": "Romance, Drama",
        "description": "The Clayborne brothers were a rough gang of street urchins -- until they found an abandoned baby girl in a New York City alley, named her Mary Rose, and headed to Blue Belle, Montana, to raise her to be a lady.",
        "coverImage": "https://covers.openlibrary.org/b/id/3809300-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL811000M",
        "downloadUrl": ""
    },
    {
        "title": "Madoc",
        "author": "Pat DeGraw Winter",
        "genre": "Fiction",
        "description": "A fiction book by Pat DeGraw Winter, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/1292915-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9378701M",
        "downloadUrl": ""
    },
    {
        "title": "What Maisie Knew",
        "author": "Henry James",
        "genre": "Classic, Children, Drama",
        "description": "THE litigation had seemed interminable and had in fact been complicated; but by the decision on the appeal the judgment of the divorce-court was confirmed as to the assignment of the child.",
        "coverImage": "https://covers.openlibrary.org/b/id/8243343-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/What_Maisie_Knew",
        "downloadUrl": ""
    },
    {
        "title": "Fiddler and McCan",
        "author": "Cameron Judd",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by Cameron Judd, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/4673216-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7825405M",
        "downloadUrl": ""
    },
    {
        "title": "The Giver",
        "author": "Lois Lowry",
        "genre": "Dystopian, Fiction",
        "description": "It was almost December, and Jonas was beginning to be frightened.",
        "coverImage": "https://covers.openlibrary.org/b/id/8352502-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Giver",
        "downloadUrl": ""
    },
    {
        "title": "Unravel Me",
        "author": "Tahereh Mafi",
        "genre": "Young Adult, Romance, Children",
        "description": "\"Juliette has escaped to Omega Point, the headquarters of the rebel resistance and a safe haven for people with abilities like hers.",
        "coverImage": "https://covers.openlibrary.org/b/id/12727567-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL51113474M",
        "downloadUrl": ""
    },
    {
        "title": "Ignite Me",
        "author": "Tahereh Mafi",
        "genre": "Young Adult, Romance, Children",
        "description": "A girl who has the touch to kill and only 2 guys who are able to touch her which one will she choose everyone's enemy or her childhood best friend. who gonna win the war the 'gifted' people or the army.",
        "coverImage": "https://covers.openlibrary.org/b/id/7272906-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL51105533M",
        "downloadUrl": ""
    },
    {
        "title": "Unite Me",
        "author": "Tahereh Mafi",
        "genre": "Young Adult, Children",
        "description": "This book collects Tahereh Mafi's two companion novellas, Fracture Me and Destroy Me, in print for the first time ever. It also features an exclusive look into Juliette's journal and a preview of Ignite Me, the third installment of the series.",
        "coverImage": "https://covers.openlibrary.org/b/id/10075293-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL25683390M",
        "downloadUrl": ""
    },
    {
        "title": "Looking for Alaska",
        "author": "John Green",
        "genre": "Young Adult, Children",
        "description": "THE WEEK BEFORE I left my family and Florida and the rest of my minor life to go to boarding school in Alabama, my mother insisted on throwing me a going-away party.",
        "coverImage": "https://covers.openlibrary.org/b/id/12614602-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Looking_for_Alaska",
        "downloadUrl": ""
    },
    {
        "title": "Let It Snow",
        "author": "John Green, Maureen Johnson & Lauren Myracle",
        "genre": "Young Adult, Romance, Children",
        "description": "In three intertwining short stories, several high school couples experience the trials and tribulations along with the joys of romance during a Christmas Eve snowstorm in a small town. Holiday tales of love and romance.",
        "coverImage": "https://covers.openlibrary.org/b/id/6961682-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28512151M",
        "downloadUrl": ""
    },
    {
        "title": "Paper Towns",
        "author": "John Green",
        "genre": "Young Adult, Mystery, Children",
        "description": "They way I figure it, everyone gets a miracle.",
        "coverImage": "https://covers.openlibrary.org/b/id/5731773-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL36709082M",
        "downloadUrl": ""
    },
    {
        "title": "Gone Girl",
        "author": "Gillian Flynn",
        "genre": "Mystery, Fiction",
        "description": "When I think of my wife, I always think of her head.",
        "coverImage": "https://covers.openlibrary.org/b/id/8368314-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL49238644M",
        "downloadUrl": ""
    },
    {
        "title": "In Memory of Junior",
        "author": "Clyde Edgerton",
        "genre": "Comedy, Fiction",
        "description": "Go by the Baptist Cemetery in Summerlin any Sunday after church and you'll see all kinds of families out there weeding and sweeping the family plots.",
        "coverImage": "https://covers.openlibrary.org/b/id/3997522-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22470401M",
        "downloadUrl": ""
    },
    {
        "title": "Billy Budd & Other Stories",
        "author": "Herman Melville",
        "genre": "Classic",
        "description": "Contains: [Bartleby] The Encntadas or Enchanted Isles The Paradise of Bacelors The Tartarus of Maids the Lightning-Rod Man Benito Cereno The Piazza [Billy Budd, Foretopman]",
        "coverImage": "https://covers.openlibrary.org/b/id/8267906-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26561678M",
        "downloadUrl": ""
    },
    {
        "title": "Gentlemen of the Road",
        "author": "Michael Chabon",
        "genre": "Adventure, Comedy",
        "description": "Michael Chabon's Pulitzer Prize-winning bestseller, The Amazing Adventures of Kavalier & Clay, sprang from an early passion for the derring-do and larger-than-life heroes of classic comic books.",
        "coverImage": "https://covers.openlibrary.org/b/id/6732157-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Gentlemen_of_the_Road",
        "downloadUrl": ""
    },
    {
        "title": "The Bastard of Istanbul",
        "author": "Elif Shafak",
        "genre": "Drama",
        "description": "Novel; translated from English.",
        "coverImage": "https://covers.openlibrary.org/b/id/1119672-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Bastard_of_Istanbul",
        "downloadUrl": ""
    },
    {
        "title": "Honour",
        "author": "Elif Shafak",
        "genre": "Drama",
        "description": "'My mother died twice. I promised myself I would not let her story be forgotten'. And so begins the story of Esma a young Kurdish woman in London trying to come to terms with the terrible murder her brother has committed.",
        "coverImage": "https://covers.openlibrary.org/b/id/8480369-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Honour_(book)",
        "downloadUrl": ""
    },
    {
        "title": "Before I Fall",
        "author": "Lauren Oliver",
        "genre": "Young Adult, Children",
        "description": "What if you had only one day to live? What would you do? Who would you kiss? And how far would you go to save your own life?Samantha Kingston has it all: the world's most crush-worthy boyfriend, three amazing best friends, and first pick of everything at...",
        "coverImage": "https://covers.openlibrary.org/b/id/6310486-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Before_I_Fall",
        "downloadUrl": ""
    },
    {
        "title": "The Bell Jar",
        "author": "Sylvia Plath",
        "genre": "Classic, Drama",
        "description": "It was a queer, sultry summer, the summer they electrocuted the Rosenbergs, and I didn't know what I was doing in New York.",
        "coverImage": "https://covers.openlibrary.org/b/id/8477115-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Bell_Jar",
        "downloadUrl": ""
    },
    {
        "title": "The Mayor of Casterbridge",
        "author": "Thomas Hardy",
        "genre": "Classic, Romance",
        "description": "<p>Like many of <a href=\" novels, <i>The Mayor of Casterbridge</i> is set in the fictional county of Wessex in the mid 1800s. It begins with Michael Henchard, a young hay-trusser, drunk on rum, auctioning off his wife and baby daughter at a village fair.",
        "coverImage": "https://covers.openlibrary.org/b/id/1260617-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Mayor_of_Casterbridge",
        "downloadUrl": ""
    },
    {
        "title": "The Complete Short Stories of Mark Twain",
        "author": "Mark Twain",
        "genre": "Adventure, Classic",
        "description": "In compliance with the request of a friend of mine, who wrote me from the East, I called on good-natured, garrulous old Simon Wheeler, and inquired after my friend's friend, Leonidas W. Smiley, as requested to do, and I hereunto append the result.",
        "coverImage": "https://covers.openlibrary.org/b/id/6481388-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL7973642M",
        "downloadUrl": ""
    },
    {
        "title": "The Baby Consultant",
        "author": "Anne Marie Winston",
        "genre": "Romance, Fiction",
        "description": "A romance book by Anne Marie Winston, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/726896-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=The%20Baby%20Consultant%20Anne%20Marie%20Winston&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "A View from the Bridge",
        "author": "Arthur Miller",
        "genre": "Classic, Drama",
        "description": "In A View from the Bridge Arthur Miller explores the intersection between one man's self-delusion and the brutal trajectory of fate. Eddie Carbone is a Brooklyn longshoreman, a hard-working man whose life has been soothingly predictable.",
        "coverImage": "https://covers.openlibrary.org/b/id/9184459-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_View_from_the_Bridge",
        "downloadUrl": ""
    },
    {
        "title": "Gregor and the Prophecy of Bane",
        "author": "Suzanne Collins",
        "genre": "Fiction, Fantasy",
        "description": "In his second adventure, eleven-year-old Gregor returns to the world beneath New York City to rescue his kidnapped sister, Boots, and fulfill a prophecy that will restore peace to the people, bats, rats, cockroaches, and spiders who populate the underworld.",
        "coverImage": "https://covers.openlibrary.org/b/id/12873409-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL48206740M",
        "downloadUrl": ""
    },
    {
        "title": "The House of Mirth",
        "author": "Edith Wharton",
        "genre": "Classic, Romance, Drama",
        "description": "Beautiful, intelligent, and hopelessly addicted to luxury, Lily Bart is the heroine of this Wharton masterpiece. But it is her very taste and moral sensibility that render her unfit for survival in this world.",
        "coverImage": "https://covers.openlibrary.org/b/id/9329539-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_House_of_Mirth",
        "downloadUrl": ""
    },
    {
        "title": "The House of the Seven Gables",
        "author": "Nathaniel Hawthorne",
        "genre": "Classic",
        "description": "A classic book by Nathaniel Hawthorne, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/12506481-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_House_of_the_Seven_Gables",
        "downloadUrl": ""
    },
    {
        "title": "The House on Mango Street",
        "author": "Sandra Cisneros",
        "genre": "Drama",
        "description": "NATIONAL BESTSELLER • A coming-of-age classic, acclaimed by critics, beloved by readers of all ages, taught in schools and universities alike, and translated around the world—from the winner of the 2019 PEN/Nabokov Award for Achievement in International...",
        "coverImage": "https://covers.openlibrary.org/b/id/8804569-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_House_on_Mango_Street",
        "downloadUrl": ""
    },
    {
        "title": "History, Tales and Sketches",
        "author": "Washington Irving",
        "genre": "Classic",
        "description": "A writer of great urbanity and poise, Washington Irving was America's first internationally acclaimed man of letters. Here in one volume are the writings that established his reputation and earned him the admiration of Hawthorne, Poe, Coleridge, Byron, Scott...",
        "coverImage": "https://covers.openlibrary.org/b/id/717685-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3163608M",
        "downloadUrl": ""
    },
    {
        "title": "Dork Diaries",
        "author": "Rachel Renée Russell",
        "genre": "Children, Comedy",
        "description": "Sometimes I wonder if my mom is BRAIN DEAD. Then there are some days when I know she is.",
        "coverImage": "https://covers.openlibrary.org/b/id/10522790-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Dork_Diaries",
        "downloadUrl": ""
    },
    {
        "title": "Middle School & I Even Funnier",
        "author": "James Patterson",
        "genre": "Children, Comedy",
        "description": "A children book by James Patterson, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/search?q=Middle%20School%20%26%20I%20Even%20Funnier%20James%20Patterson&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Under This Unbroken Sky",
        "author": "Shandi Mitchell",
        "genre": "Drama",
        "description": "The story of an immigrant family trying to build a life in an unforgiving new world, Under This Unbroken Sky is a mesmerizing and absorbing first novel of love and greed, pride and desperation.",
        "coverImage": "https://covers.openlibrary.org/b/id/6302511-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32150628M",
        "downloadUrl": ""
    },
    {
        "title": "I Was Here",
        "author": "Gayle Forman",
        "genre": "Young Adult, Mystery, Children",
        "description": "A young adult book by Gayle Forman, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8573888-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27517091M",
        "downloadUrl": ""
    },
    {
        "title": "The Pelican Brief",
        "author": "John Grisham",
        "genre": "Mystery, Fiction",
        "description": "HE SEEMED INCAPABLE of creating such chaos, but much of what he saw below could be blamed on him.",
        "coverImage": "https://covers.openlibrary.org/b/id/10578479-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Pelican_Brief",
        "downloadUrl": ""
    },
    {
        "title": "The Da Vinci Code",
        "author": "Dan Brown",
        "genre": "Mystery, Adventure",
        "description": "Antes de mais nada, agradeço a meu amigo e editor, Jason Kaufman, por sua enorme dedicação a este projeto, e por entender verdadeiramente o que este livro significa.",
        "coverImage": "https://covers.openlibrary.org/b/id/9255229-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Da_Vinci_Code_(play)",
        "downloadUrl": ""
    },
    {
        "title": "Origin",
        "author": "Dan Brown",
        "genre": "Mystery, Fiction",
        "description": "Todas as obras de arte, toda a arquitetura, todos os locais, conceitos de ciência e organizações religiosas deste livro são reais.",
        "coverImage": "https://covers.openlibrary.org/b/id/11013590-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL52914286M",
        "downloadUrl": ""
    },
    {
        "title": "The Lost Symbol",
        "author": "Dan Brown",
        "genre": "Mystery, Fiction",
        "description": "The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.",
        "coverImage": "https://covers.openlibrary.org/b/id/8373389-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Lost_Symbol",
        "downloadUrl": ""
    },
    {
        "title": "Resurrection Day",
        "author": "Brendan DuBois",
        "genre": "Fiction, Mystery, Adventure",
        "description": "Mystery novelist Brendan DuBois makes a foray into the alternate timeline realm and gives us a gripping and chilling dark tale featuring Boston Globe reporter Carl Landry, who is on the trail of a government conspiracy.",
        "coverImage": "https://covers.openlibrary.org/b/id/7356581-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Resurrection_Day_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Gripping Hand",
        "author": "Larry Niven & Jerry Pournelle",
        "genre": "Fiction",
        "description": "The sequel to Mote in Gods Eye, even better than it.",
        "coverImage": "https://covers.openlibrary.org/b/id/6689695-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Gripping_Hand",
        "downloadUrl": ""
    },
    {
        "title": "All the Bright Places",
        "author": "Jennifer Niven",
        "genre": "Young Adult, Children",
        "description": "Theodore Finch is fascinated by death, and he constantly thinks of ways he might kill himself. But each time, something good, no matter how small, stops him.",
        "coverImage": "https://covers.openlibrary.org/b/id/14559665-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/All_the_Bright_Places",
        "downloadUrl": ""
    },
    {
        "title": "All the Light We Cannot See",
        "author": "Anthony Doerr",
        "genre": "Drama",
        "description": "From the highly acclaimed, multiple award-winning Anthony Doerr, a stunningly ambitious and beautiful novel about a blind French girl and a German boy whose paths collide in occupied France as both try to survive the devastation of World War II.",
        "coverImage": "https://covers.openlibrary.org/b/id/14559680-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/All_the_Light_We_Cannot_See",
        "downloadUrl": ""
    },
    {
        "title": "The Magic Strings of Frankie Presto",
        "author": "Mitch Albom",
        "genre": "Drama, Fantasy",
        "description": "The voice of Music narrates the tale of its most beloved disciple, young Frankie Presto, a war orphan raised by a blind music teacher in a small Spanish town. At nine years old, Frankie is sent to America in the bottom of a boat.",
        "coverImage": "https://covers.openlibrary.org/b/id/12714923-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Magic_Strings_of_Frankie_Presto",
        "downloadUrl": ""
    },
    {
        "title": "The Magician's Elephant",
        "author": "Kate DiCamillo",
        "genre": "Children, Young Adult, Fantasy",
        "description": "What if? Why not? Could it be? When a fortune teller's tent appears in the market square of the city of Baltese, orphan Peter Augustus Duchenne knows the questions that he needs to ask: Does his sister still live? And if so, how can he find her? The fortune...",
        "coverImage": "https://covers.openlibrary.org/b/id/6283667-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Magician%27s_Elephant",
        "downloadUrl": ""
    },
    {
        "title": "Her Own Rules",
        "author": "Barbara Taylor Bradford",
        "genre": "Romance, Fiction",
        "description": "Meredith Stratton stood at the large plate-glass window in her private office which looked downtown, marveling at the gleaming spires rising up in front of her.",
        "coverImage": "https://covers.openlibrary.org/b/id/4984003-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9236063M",
        "downloadUrl": ""
    },
    {
        "title": "Baker Towers",
        "author": "Jennifer Haigh",
        "genre": "Drama",
        "description": "E-Book Extras: ONE: An Interview with Jennifer Haigh; TWO: Reading Group Guide. A stunning follow-up to her bestselling debut, Mrs.",
        "coverImage": "https://covers.openlibrary.org/b/id/26268-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28430392M",
        "downloadUrl": ""
    },
    {
        "title": "Message from Forever",
        "author": "Marlo Morgan",
        "genre": "Fiction",
        "description": "Following her Mutant Message Down Under, Marlo Morgan's new novel is a tale of self-enlightenment about aboriginal twins separated at birth and the search for roots that reunites them from opposite sides of the globe.",
        "coverImage": "https://covers.openlibrary.org/b/id/22776-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL359880M",
        "downloadUrl": ""
    },
    {
        "title": "Confess",
        "author": "Colleen Hoover",
        "genre": "Romance, Fiction",
        "description": "At age twenty-one, Auburn Reed has already lost everything important to her. In her fight to rebuild her shattered life, she has her goals in sight and there is no room for mistakes.",
        "coverImage": "https://covers.openlibrary.org/b/id/14418402-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL62084534M",
        "downloadUrl": ""
    },
    {
        "title": "A Mercy",
        "author": "Toni Morrison",
        "genre": "Classic, Drama",
        "description": "In the 1680s the slave trade in the Americas is still in its infancy. Jacob Vaark is an Anglo-Dutch trader and adventurer, with a small holding in the harsh North.",
        "coverImage": "https://covers.openlibrary.org/b/id/6753348-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Mercy",
        "downloadUrl": ""
    },
    {
        "title": "Losing Hope",
        "author": "Colleen Hoover",
        "genre": "Romance, Drama",
        "description": "\"In Hopeless, Sky left no secret unearthed, no feeling unshared and no memory forgotten, but Holder's past remains a mystery. He is haunted by the little girl he let walk away from him and he has spent his entire life searching for her.",
        "coverImage": "https://covers.openlibrary.org/b/id/9326787-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26918886M",
        "downloadUrl": ""
    },
    {
        "title": "The Tiger's Wife",
        "author": "Téa Obreht",
        "genre": "Drama",
        "description": "Remembering childhood stories her grandfather once told her, young physician Natalia becomes convinced that he spent his last days searching for \"the deathless man,\" a vagabond who claimed to be immortal.",
        "coverImage": "https://covers.openlibrary.org/b/id/6684589-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Tiger%27s_Wife",
        "downloadUrl": ""
    },
    {
        "title": "Sweeping Up Glass",
        "author": "Carolyn Wall",
        "genre": "Mystery, Drama",
        "description": "A mystery book by Carolyn Wall, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8240029-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Sweeping_Up_Glass",
        "downloadUrl": ""
    },
    {
        "title": "Mayday!",
        "author": "Clive Cussler & Thomas Perry",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by Clive Cussler & Thomas Perry, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL51754579M",
        "downloadUrl": ""
    },
    {
        "title": "The Right Kind of Heroes",
        "author": "Kevin Horrigan",
        "genre": "Memoir, Fiction",
        "description": "A memoir book by Kevin Horrigan, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/3936794-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL1711722M",
        "downloadUrl": ""
    },
    {
        "title": "T Is for Trespass",
        "author": "Sue Grafton",
        "genre": "Mystery, Fiction",
        "description": "Sociopath Solana Rojas uses a stolen identity as a private caregiver to gain access to her intended victims while endeavoring to outmaneuver private investigator Kinsey Millhone.",
        "coverImage": "https://covers.openlibrary.org/b/id/8265387-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/%22T%22_Is_for_Trespass",
        "downloadUrl": ""
    },
    {
        "title": "The Years of Rice and Salt",
        "author": "Kim Stanley Robinson",
        "genre": "Fiction",
        "description": "With the incomparable vision and breathtaking detail that brought his now-classic Marstrilogy to vivid life, bestselling author KIM STANLEY ROBINSON boldly imagines an alternate history of the last seven hundred years.",
        "coverImage": "https://covers.openlibrary.org/b/id/368194-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Years_of_Rice_and_Salt",
        "downloadUrl": ""
    },
    {
        "title": "The Assassini",
        "author": "Thomas Gifford",
        "genre": "Mystery, Fiction",
        "description": "I remember that first day quite clearly.",
        "coverImage": "https://covers.openlibrary.org/b/id/76554-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Assassini",
        "downloadUrl": ""
    },
    {
        "title": "The Problem with Forever",
        "author": "Jennifer L. Armentrout",
        "genre": "Young Adult, Romance, Children",
        "description": "A young adult book by Jennifer L. Armentrout, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/12916923-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32576863M",
        "downloadUrl": ""
    },
    {
        "title": "Three Daughters of Eve",
        "author": "Elif Shafak",
        "genre": "Drama",
        "description": "A drama book by Elif Shafak, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8800014-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL29348491M",
        "downloadUrl": ""
    },
    {
        "title": "Lolita",
        "author": "Vladimir Nabokov",
        "genre": "Classic, Drama",
        "description": "Lolita, light of my life, fire of my loins.",
        "coverImage": "https://covers.openlibrary.org/b/id/12984540-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Lolita",
        "downloadUrl": ""
    },
    {
        "title": "The Hate U Give",
        "author": "Angie Thomas",
        "genre": "Young Adult, Fiction",
        "description": "For Grandma who showed me there can be light in the darkness.",
        "coverImage": "https://covers.openlibrary.org/b/id/15769945-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Hate_U_Give",
        "downloadUrl": ""
    },
    {
        "title": "The Silent Salesman",
        "author": "Michael Lewin",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by Michael Lewin, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/7315896-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL4541169M",
        "downloadUrl": ""
    },
    {
        "title": "The Catcher in the Rye",
        "author": "J. D. Salinger",
        "genre": "Classic, Young Adult, Children",
        "description": "Se querem mesmo ouvir o que aconteceu, a primeira coisa que vão querer saber é onde eu nasci, como passei a porcaria da minha infância, o que meus pais faziam antes que eu nascesse, e toda essa lenga-lenga tipo David Copperfield, mas, para dizer a verdade...",
        "coverImage": "https://covers.openlibrary.org/b/id/9273490-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Catcher_in_the_Rye",
        "downloadUrl": ""
    },
    {
        "title": "Fahrenheit 451",
        "author": "Ray Bradbury",
        "genre": "Dystopian, Fiction",
        "description": "Yakmak bir zevkti. Bir şeylerin yendiğini görmek, karardığını ve değiştirildiğini görmek özel bir zekti.",
        "coverImage": "https://covers.openlibrary.org/b/id/12993656-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Fahrenheit_451",
        "downloadUrl": ""
    },
    {
        "title": "Mallory's Oracle",
        "author": "Carol O'Connell",
        "genre": "Mystery, Memoir",
        "description": "The boy's stringy brown hair fell over one eye.",
        "coverImage": "https://covers.openlibrary.org/b/id/3871439-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Mallory%27s_Oracle",
        "downloadUrl": ""
    },
    {
        "title": "Heart Bones",
        "author": "Colleen Hoover",
        "genre": "Romance, Fiction",
        "description": "Life and a dismal last name are the only two things Beyah's parents ever gave her. After carving her path all on her own, Beyah is well on her way to bigger and better things, thanks to no one but herself.",
        "coverImage": "https://covers.openlibrary.org/b/id/13170122-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL49110210M",
        "downloadUrl": ""
    },
    {
        "title": "Climbing the Stairs",
        "author": "Padma Venkatraman",
        "genre": "Young Adult, Drama",
        "description": "A young adult book by Padma Venkatraman, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/2413572-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Climbing_the_Stairs",
        "downloadUrl": ""
    },
    {
        "title": "Larry's Party",
        "author": "Carol Shields",
        "genre": "Fiction",
        "description": "Larry Weller, born in 1950, is an ordinary guy made extraordinary by his creator's perception, irony and tenderness. Carol Shields gives us, as it were, a CAT scan of his life, in episodes between 1977 and 1997 that flash back and forward seamlessly.",
        "coverImage": "https://covers.openlibrary.org/b/id/9157760-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Larry%27s_Party",
        "downloadUrl": ""
    },
    {
        "title": "Caraval",
        "author": "Stephanie Garber",
        "genre": "Fantasy, Young Adult, Children",
        "description": "It took seven years to get the letter right.",
        "coverImage": "https://covers.openlibrary.org/b/id/7990753-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL63609323M",
        "downloadUrl": ""
    },
    {
        "title": "The Book of Lies",
        "author": "Brad Meltzer",
        "genre": "Mystery, Drama",
        "description": "Brad Meltzer--author of the #1 New York Times bestseller The Book of Fate--returns with his most thrilling and emotionally powerful novel to date. In Chapter Four of the Bible, Cain kills Abel. It is the world's most famous murder.",
        "coverImage": "https://covers.openlibrary.org/b/id/7122037-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32081802M",
        "downloadUrl": ""
    },
    {
        "title": "Heartless",
        "author": "Marissa Meyer",
        "genre": "Fantasy, Young Adult, Romance",
        "description": "Long before she was the terror of Wonderland—the infamous Queen of Hearts—she was just a girl who wanted to fall in love. Long before she was the terror of Wonderland, she was just a girl who wanted to fall in love.",
        "coverImage": "https://covers.openlibrary.org/b/id/8197844-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL60309389M",
        "downloadUrl": ""
    },
    {
        "title": "King of Scars",
        "author": "Leigh Bardugo",
        "genre": "Fantasy, Young Adult, Adventure",
        "description": "Nikolai Lantsov has always had a gift for the impossible. No one knows what he endured in his country’s bloody civil war—and he intends to keep it that way.",
        "coverImage": "https://covers.openlibrary.org/b/id/12714913-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/King_of_Scars",
        "downloadUrl": ""
    },
    {
        "title": "Rule of Wolves",
        "author": "Leigh Bardugo",
        "genre": "Fantasy, Young Adult, Adventure",
        "description": "The Demon King. As Fjerda’s massive army prepares to invade, Nikolai Lantsov will summon every bit of his ingenuity and charm—and even the monster within—to win this fight.",
        "coverImage": "https://covers.openlibrary.org/b/id/10394566-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Rule_of_Wolves",
        "downloadUrl": ""
    },
    {
        "title": "Unless",
        "author": "Carol Shields",
        "genre": "Young Adult, Fiction",
        "description": "It Happens THAT I am going through a period of great un happiness and loss just now.",
        "coverImage": "https://covers.openlibrary.org/b/id/10713534-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Unless",
        "downloadUrl": ""
    },
    {
        "title": "Girl Online: On Tour",
        "author": "Zoe Sugg",
        "genre": "Young Adult, Romance, Children",
        "description": "340 pages ; 22 cm.840L Lexile",
        "coverImage": "https://covers.openlibrary.org/b/id/8973022-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Girl_Online",
        "downloadUrl": ""
    },
    {
        "title": "It Starts with Us",
        "author": "Colleen Hoover",
        "genre": "Romance, Fiction",
        "description": "The way ass whole is misspelled in red spray paint across the back door of Bib's makes me think of my mother.",
        "coverImage": "images/itstartswithus.jpe",
        "detailsUrl": "https://en.wikipedia.org/wiki/It_Starts_with_Us",
        "downloadUrl": ""
    },
    {
        "title": "It Ends with Us",
        "author": "Colleen Hoover",
        "genre": "Romance, Fiction",
        "description": "For my father, who tried his very best not to be his worst. And for my mother, who made sure we never saw him at his worst.",
        "coverImage": "https://covers.openlibrary.org/b/id/10473609-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/It_Ends_with_Us",
        "downloadUrl": ""
    },
    {
        "title": "November 9",
        "author": "Colleen Hoover",
        "genre": "Romance, Fiction",
        "description": "\"Beloved #1 New York Times bestselling author Colleen Hoover returns with an unforgettable love story between a writer and his unexpected muse. Fallon meets Ben, an aspiring novelist, the day before her scheduled cross-country move.",
        "coverImage": "https://covers.openlibrary.org/b/id/9219001-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL43581194M",
        "downloadUrl": ""
    },
    {
        "title": "Reminders of Him",
        "author": "Colleen Hoover",
        "genre": "Romance, Fiction",
        "description": "After serving five years in prison for a tragic mistake, Kenna Rowan returns to the town where it all went wrong, hoping to reunite with her four-year-old daughter. But the bridges Kenna burned are proving impossible to rebuild.",
        "coverImage": "https://covers.openlibrary.org/b/id/12504366-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Reminders_of_Him",
        "downloadUrl": ""
    },
    {
        "title": "All Your Perfects",
        "author": "Colleen Hoover",
        "genre": "Romance, Drama",
        "description": "\"The #1 New York Times bestselling author of It Ends with Us--whose writing is \"emotionally wrenching and utterly original\" (Sarah Shepard, New York Times bestselling author of the Pretty Little Liars series)--delivers a tour de force novel about a troubled...",
        "coverImage": "https://covers.openlibrary.org/b/id/10317914-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/All_Your_Perfects",
        "downloadUrl": ""
    },
    {
        "title": "The People in the Trees",
        "author": "Hanya Yanagihara",
        "genre": "Drama, Young Adult, Fantasy",
        "description": "In 1950, a young doctor called Norton Perina signs on with the anthropologist Paul Tallent for an expedition to the remote Micronesian island of Ivu'ivu in search of a rumored lost tribe.",
        "coverImage": "https://covers.openlibrary.org/b/id/8420417-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_People_in_the_Trees",
        "downloadUrl": ""
    },
    {
        "title": "Layla",
        "author": "Colleen Hoover",
        "genre": "Horror, Romance",
        "description": "When Leeds meets Layla, he’s convinced he’ll spend the rest of his life with her—until an unexpected attack leaves Layla fighting for her life.",
        "coverImage": "https://covers.openlibrary.org/b/id/10533096-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL42254514M",
        "downloadUrl": ""
    },
    {
        "title": "Verity",
        "author": "Colleen Hoover",
        "genre": "Romance, Mystery",
        "description": "Lowen Ashleigh is a struggling writer on the brink of financial ruin when she accepts the job offer of a lifetime. Jeremy Crawford, husband of bestselling author Verity Crawford, has hired Lowen to complete the remaining books in a successful series his...",
        "coverImage": "https://covers.openlibrary.org/b/id/8747160-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Verity_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Girl in Pieces",
        "author": "Kathleen Glasgow",
        "genre": "Young Adult, Mystery, Children",
        "description": "Charlotte Davis is in pieces. At 17 she's already lost more than most people do in a lifetime. But she's learned how to forget. The broken glass washes away the sorrow until there is nothing but calm. You don't have to think about your father and the river.",
        "coverImage": "https://covers.openlibrary.org/b/id/8888850-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL51323929M",
        "downloadUrl": ""
    },
    {
        "title": "Holding Up the Universe",
        "author": "Jennifer Niven",
        "genre": "Young Adult, Drama",
        "description": "Everyone thinks they know Libby Strout, the girl once dubbed “America’s Fattest Teen.” But no one’s taken the time to look past her weight to get to know who she really is.",
        "coverImage": "https://covers.openlibrary.org/b/id/9325117-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL45802541M",
        "downloadUrl": ""
    },
    {
        "title": "Wish You Were Here",
        "author": "Jodi Picoult",
        "genre": "Drama",
        "description": "Diana O’Toole is perfectly on track. She will be married by thirty, done having kids by thirty-five, and move out to the New York City suburbs, all while climbing the professional ladder in the cutthroat art auction world.",
        "coverImage": "https://covers.openlibrary.org/b/id/11126598-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL58627425M",
        "downloadUrl": ""
    },
    {
        "title": "Never Never",
        "author": "Colleen Hoover & Tarryn Fisher",
        "genre": "Romance, Mystery",
        "description": "No 1 New York Times bestselling author of Hopeless joins forces with the New York Times bestselling author of Mud Vein. Together, they have created a gripping, romantic tale unlike any other.",
        "coverImage": "https://covers.openlibrary.org/b/id/10551706-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL46057123M",
        "downloadUrl": ""
    },
    {
        "title": "The Seven Husbands of Evelyn Hugo",
        "author": "Taylor Jenkins Reid",
        "genre": "Drama, Romance, Memoir",
        "description": "Film legend and ’60s It Girl Evelyn Hugo has just announced that she will auction off 12 of her most memorable gowns through Christie’s to raise money for breast cancer research.",
        "coverImage": "https://covers.openlibrary.org/b/id/8354226-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Seven_Husbands_of_Evelyn_Hugo",
        "downloadUrl": ""
    },
    {
        "title": "We Were Liars",
        "author": "E. Lockhart",
        "genre": "Young Adult, Children, Drama",
        "description": "A beautiful and distinguished family. A private island. A brilliant, damaged girl; a passionate, political boy. A group of four friends -- the Liars -- whose friendship turns destructive. A revolution. An accident. A secret. Lies upon lies. True love.",
        "coverImage": "https://covers.openlibrary.org/b/id/14425312-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/We_Were_Liars",
        "downloadUrl": ""
    },
    {
        "title": "Wonder",
        "author": "R. J. Palacio",
        "genre": "Young Adult, Children",
        "description": "I know I'm not an ordinary ten-year-old kid.",
        "coverImage": "images/wonder.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL33284487M",
        "downloadUrl": ""
    },
    {
        "title": "The Crossover",
        "author": "Kwame Alexander",
        "genre": "Young Adult, Children",
        "description": "\"A bolt of lightning on my kicks, the court is sizzling, my sweat is drizzling. Stop all that quivering, cuz tonight I'm delivering,\" raps basketball phenom Josh Bell.",
        "coverImage": "https://covers.openlibrary.org/b/id/7336870-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Crossover",
        "downloadUrl": ""
    },
    {
        "title": "The Girl Against the Universe",
        "author": "Paula Stokes",
        "genre": "Young Adult, Drama",
        "description": "Maguire is bad luck. No matter how many charms she buys or good luck rituals she performs, horrible things happen. She spends a lot of time in her room to avoid causing damage. But then she meets Jordy, a talented, lucky, aspiring tennis star.",
        "coverImage": "https://covers.openlibrary.org/b/id/13084337-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27212167M",
        "downloadUrl": ""
    },
    {
        "title": "Out of the Dust",
        "author": "Karen Hesse",
        "genre": "Drama, Young Adult, Children",
        "description": "As summer wheat came ripe, so did I, born at home, on the kitchen floor.",
        "coverImage": "https://covers.openlibrary.org/b/id/4977479-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Out_of_the_Dust",
        "downloadUrl": ""
    },
    {
        "title": "The Fairy's Return",
        "author": "Gail Carson Levine",
        "genre": "Children, Young Adult",
        "description": "The good-natured son of a baker wins the heart of a princess, with the help of a fairy and a magic goose.",
        "coverImage": "https://covers.openlibrary.org/b/id/52906-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3552024M",
        "downloadUrl": ""
    },
    {
        "title": "Memoirs and Selected Letters",
        "author": "Ulysses S. Grant",
        "genre": "Memoir, Classic",
        "description": "Contains primary source material.",
        "coverImage": "https://covers.openlibrary.org/b/id/14849796-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26377949M",
        "downloadUrl": ""
    },
    {
        "title": "A Week on the Concord and Merrimack Rivers / Walden",
        "author": "Henry David Thoreau",
        "genre": "Classic",
        "description": "AT length, on Saturday, the last day of August, 1839, we two, brothers, and natives of Concord, weighed anchor in this river port; for Concord, too, lies under the sun, a port of entry and departure for the bodies as well as the souls of men; one shore at...",
        "coverImage": "https://covers.openlibrary.org/b/id/8244612-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL58685328M",
        "downloadUrl": ""
    },
    {
        "title": "The New Dragon Book of Verse",
        "author": "Michael Harrison & Christopher Stuart-Clark (Eds.)",
        "genre": "Drama, Children",
        "description": "A drama book by Michael Harrison & Christopher Stuart-Clark (Eds.), available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/10393068-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL20901582M",
        "downloadUrl": ""
    },
    {
        "title": "Volpone",
        "author": "Ben Jonson",
        "genre": "Classic, Drama",
        "description": "A wealthy Venetian man attracts several would-be heirs.",
        "coverImage": "https://covers.openlibrary.org/b/id/5612920-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22300936M",
        "downloadUrl": ""
    },
    {
        "title": "The Rivals",
        "author": "Richard Brinsley Sheridan",
        "genre": "Classic, Drama",
        "description": "A Street in Bath. Coachman crosses the stage.",
        "coverImage": "https://covers.openlibrary.org/b/id/905015-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24173120M",
        "downloadUrl": ""
    },
    {
        "title": "Othello",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "Shakespeare's tragedy of jealousy and suspicion presented scene by scene in comic book format.",
        "coverImage": "https://covers.openlibrary.org/b/id/7165018-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Othello",
        "downloadUrl": ""
    },
    {
        "title": "Richard II",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "Old John of Gaunt, time-honoured Lancaster,",
        "coverImage": "https://covers.openlibrary.org/b/id/9069548-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL47821165M",
        "downloadUrl": ""
    },
    {
        "title": "Twelfth Night",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "A classic book by William Shakespeare, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/14031730-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Twelfth_Night",
        "downloadUrl": ""
    },
    {
        "title": "The Tempest",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "MASTER: Boatswain! BOATSWAIN: Here master: what cheer?",
        "coverImage": "https://covers.openlibrary.org/b/id/8155661-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Tempest",
        "downloadUrl": ""
    },
    {
        "title": "Henry IV, Part I",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "A classic book by William Shakespeare, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL56094987M",
        "downloadUrl": ""
    },
    {
        "title": "Julius Caesar",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "1.1 Enter Flavius, Marullus, and certain commoners, one a Carpenter, another a Cobbler, over the stage",
        "coverImage": "https://covers.openlibrary.org/b/id/7901303-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Julius_Caesar_(play)",
        "downloadUrl": ""
    },
    {
        "title": "Romeo and Juliet",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "Romeo and Juliet is a tragedy written by William Shakespeare early in his career about two young Italian star-crossed lovers whose deaths ultimately reconcile their feuding families.",
        "coverImage": "https://covers.openlibrary.org/b/id/8257991-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Romeo_and_Juliet",
        "downloadUrl": ""
    },
    {
        "title": "Hamlet",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "In this quintessential Shakespeare tragedy, a young prince's halting pursuit of revenge for the murder of his father unfolds in a series of highly charged confrontations that have held audiences spellbound for nearly four centuries.",
        "coverImage": "https://covers.openlibrary.org/b/id/8281954-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Hamlet",
        "downloadUrl": ""
    },
    {
        "title": "Saint Joan",
        "author": "George Bernard Shaw",
        "genre": "Classic, Drama",
        "description": "A fine spring morning on the river Meuse, between Lorraine and Champagne, in the year 1429 A.D., in the castle of Vaucouleurs.",
        "coverImage": "https://covers.openlibrary.org/b/id/6559704-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Saint_Joan_(play)",
        "downloadUrl": ""
    },
    {
        "title": "Tales from Shakespeare",
        "author": "Charles & Mary Lamb",
        "genre": "Classic, Drama",
        "description": "There was a certain island in the sea, the only inhabitants of which were an old man, whose name was Prospero, and his daughter Miranda, a very beautiful young lady.",
        "coverImage": "https://covers.openlibrary.org/b/id/12569842-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Tales_from_Shakespeare",
        "downloadUrl": ""
    },
    {
        "title": "Selected Poems",
        "author": "William Wordsworth",
        "genre": "Classic, Drama",
        "description": "A classic book by William Wordsworth, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6995100-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL15026660M",
        "downloadUrl": ""
    },
    {
        "title": "Princess in Love",
        "author": "Anna Pasternak",
        "genre": "Memoir, Romance",
        "description": "A memoir book by Anna Pasternak, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/6821759-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28426831M",
        "downloadUrl": ""
    },
    {
        "title": "The Taming of the Shrew",
        "author": "William Shakespeare",
        "genre": "Classic, Drama",
        "description": "Shakespeare's The Taming of the Shrew is a lively, vigorous and much-adapted play.",
        "coverImage": "https://covers.openlibrary.org/b/id/7889534-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Taming_of_the_Shrew",
        "downloadUrl": ""
    },
    {
        "title": "A Touch of Chill",
        "author": "Joan Aiken",
        "genre": "Horror, Fantasy, Mystery",
        "description": "Author - Joan Aiken - The homely and the exotic mix in fifteen unique tales. The macabre and witty stories are a melange of horror guaranteed to send chills up the spine of any sleepless reader.",
        "coverImage": "https://covers.openlibrary.org/b/id/8188377-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22327820M",
        "downloadUrl": ""
    },
    {
        "title": "Small Crimes in an Age of Abundance",
        "author": "Matthew Kneale",
        "genre": "Fiction",
        "description": "A fiction book by Matthew Kneale, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/242790-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27766013M",
        "downloadUrl": ""
    },
    {
        "title": "Brave New World",
        "author": "Aldous Huxley",
        "genre": "Dystopian, Fiction",
        "description": "A squat grey building of only thirty-four stories.",
        "coverImage": "https://covers.openlibrary.org/b/id/8231823-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Brave_New_World",
        "downloadUrl": ""
    },
    {
        "title": "Treasure Island",
        "author": "Robert Louis Stevenson",
        "genre": "Adventure, Children",
        "description": "SQUIRE TRELAWNEY, Doctor Livesey, and the rest of these gentlemen having asked me to write down the whole particulars about Treasure Island, from the beginning to the end, keeping nothing back but the bearings of the island, and that only because there is...",
        "coverImage": "https://covers.openlibrary.org/b/id/13859660-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Treasure_Island",
        "downloadUrl": ""
    },
    {
        "title": "Krysalis",
        "author": "John Trenhaile",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by John Trenhaile, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/4942479-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL9242765M",
        "downloadUrl": ""
    },
    {
        "title": "Moll Flanders",
        "author": "Daniel Defoe",
        "genre": "Classic, Adventure, Children",
        "description": "My true name is so well known in the records, or registers, at Newgate and in the Old Bailey, and there are some things of such consequence still depending there relating to my particular conduct, that it is not to be expected I should set my name or the...",
        "coverImage": "https://covers.openlibrary.org/b/id/12997559-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Moll_Flanders",
        "downloadUrl": ""
    },
    {
        "title": "The Wind in the Willows",
        "author": "Kenneth Grahame",
        "genre": "Children, Young Adult",
        "description": "I'm coming, I said! Sausages and sweet bread!",
        "coverImage": "https://covers.openlibrary.org/b/id/13335427-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Wind_in_the_Willows_(play)",
        "downloadUrl": ""
    },
    {
        "title": "Lucky Jim",
        "author": "Kingsley Amis",
        "genre": "Comedy, Fiction",
        "description": "\"They made a silly mistake, though,\" the Professor of History said, and his smile, as Dixon watched, gradually sank beneath the surface of his features at the memory.",
        "coverImage": "https://covers.openlibrary.org/b/id/100313-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Lucky_Jim",
        "downloadUrl": ""
    },
    {
        "title": "John Diamond",
        "author": "Leon Garfield",
        "genre": "Children, Mystery, Adventure",
        "description": "I OUGHT TO BEGIN with the footsteps; but first of all I must tell you that my name is William Jones and that I was twelve years old when I began to hear them.",
        "coverImage": "https://covers.openlibrary.org/b/id/223838-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL6783509M",
        "downloadUrl": ""
    },
    {
        "title": "Golden Urchin",
        "author": "Madeleine Brent",
        "genre": "Romance, Mystery",
        "description": "In the scorching Australian desert, a wild, beautiful woman rescues a man from death. And discovers a stunning new life. He is a handsome English aristocrat, sprawled in the dunes, dying of thirst.",
        "coverImage": "https://covers.openlibrary.org/b/id/7220544-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL17361440M",
        "downloadUrl": ""
    },
    {
        "title": "The Chrysalids",
        "author": "John Wyndham",
        "genre": "Dystopian, Fiction",
        "description": "This book is about a post apocalyptic world returned back to the times of the horse and carriage seen through the eyes of a young boy.",
        "coverImage": "https://covers.openlibrary.org/b/id/6669244-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Chrysalids",
        "downloadUrl": ""
    },
    {
        "title": "Troika",
        "author": "Clive Egleton",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by Clive Egleton, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/7011574-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL2867854M",
        "downloadUrl": ""
    },
    {
        "title": "Field of Blood",
        "author": "Gerald Seymour",
        "genre": "Mystery, Fiction",
        "description": "Paddy Meehan has just started work on the Scottish Daily News when a toddler is abducted. Two eleven-year-old boys are arrested for his murder and Paddy is shocked to discover that one of them is her fiancé's cousin, Callum.",
        "coverImage": "https://covers.openlibrary.org/b/id/10199409-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28272015M",
        "downloadUrl": ""
    },
    {
        "title": "Oliver Twist",
        "author": "Charles Dickens",
        "genre": "Classic, Children",
        "description": "Among other public buildings in a certain town, which for many reasons it will be prudent to refrain from mentioning, and to which I will assign no fictitious name, there is one anciently common to most towns, great or small: to wit, a workhouse; and in this...",
        "coverImage": "https://covers.openlibrary.org/b/id/13300802-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Oliver_Twist_(play)",
        "downloadUrl": ""
    },
    {
        "title": "The Man in the Iron Mask",
        "author": "Alexandre Dumas",
        "genre": "Adventure, Fiction",
        "description": "A adventure book by Alexandre Dumas, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/14566978-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32049021M",
        "downloadUrl": ""
    },
    {
        "title": "The Lost World & Other Stories",
        "author": "Sir Arthur Conan Doyle",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by Sir Arthur Conan Doyle, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/9892489-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22638604M",
        "downloadUrl": ""
    },
    {
        "title": "The Return of Sherlock Holmes",
        "author": "Sir Arthur Conan Doyle",
        "genre": "Mystery, Fiction",
        "description": "The Return of Sherlock Holmes is a 1905 collection of 13 Sherlock Holmes stories, originally published in 1903–1904, by Arthur Conan Doyle. The stories were published in the Strand Magazine in Britain and Collier's in the United States.",
        "coverImage": "https://covers.openlibrary.org/b/id/9246467-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Return_of_Sherlock_Holmes_(play)",
        "downloadUrl": ""
    },
    {
        "title": "The Adventures and Memoirs of Sherlock Holmes",
        "author": "Sir Arthur Conan Doyle",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by Sir Arthur Conan Doyle, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL63367668M",
        "downloadUrl": ""
    },
    {
        "title": "Sherlock Holmes",
        "author": "Sir Arthur Conan Doyle",
        "genre": "Mystery, Classic",
        "description": "Para Sherlock Holmes, ela é sempre a mulher.",
        "coverImage": "https://covers.openlibrary.org/b/id/6717853-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Sherlock_Holmes_(play)",
        "downloadUrl": ""
    },
    {
        "title": "The Dark Mirror",
        "author": "Juliet Marillier",
        "genre": "Fantasy, Fiction",
        "description": "THE DRUID STOOD IN the doorway, as still as a figure carven in dark stone, watching the riders come up the hill under the oaks.",
        "coverImage": "https://covers.openlibrary.org/b/id/524433-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8053474M",
        "downloadUrl": ""
    },
    {
        "title": "Jane Eyre",
        "author": "Charlotte Brontë",
        "genre": "Classic, Romance",
        "description": "THERE was no possibility of taking a walk that day.",
        "coverImage": "images/janeeyre.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Jane_Eyre",
        "downloadUrl": ""
    },
    {
        "title": "Villette",
        "author": "Charlotte Brontë",
        "genre": "Classic, Romance",
        "description": "MY godmother lived in a handsome house in the clean and ancient town of Bretton.",
        "coverImage": "https://covers.openlibrary.org/b/id/5737854-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Villette_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Shirley",
        "author": "Charlotte Brontë",
        "genre": "Classic",
        "description": "Of late years an abundant shower of curates has fallen upon the north of England: they lie very thick on the hills; every parish has one or more of them; they are young enough to be very active, and ought to be doing a great deal of good.",
        "coverImage": "https://covers.openlibrary.org/b/id/11024634-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Shirley_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Scarlet Pimpernel",
        "author": "Baroness Orczy",
        "genre": "Adventure, Classic",
        "description": "A surging, something, murmuring crowd of beings that are human only in name,for to the eye and ear they seem naught but the lust of vengeance and of hate.",
        "coverImage": "https://covers.openlibrary.org/b/id/479102-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Scarlet_Pimpernel",
        "downloadUrl": ""
    },
    {
        "title": "The Power and the Glory",
        "author": "Graham Greene",
        "genre": "Classic",
        "description": "One of Greene’s most powerful novels, the book takes as its theme the era of religious suppression in Mexico during the early 1930’s.",
        "coverImage": "https://covers.openlibrary.org/b/id/4345363-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Power_and_the_Glory",
        "downloadUrl": ""
    },
    {
        "title": "Dinner for Two",
        "author": "Mike Gayle",
        "genre": "Romance, Comedy",
        "description": "Suddenly realizing that he longs to be a father, despite the lack of interest of his girlfriend Izzy, writer Dave Harding is forced to take a job for Teen Scene magazine, a position that brings him face to face with potential fatherhood.",
        "coverImage": "https://covers.openlibrary.org/b/id/2399789-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3323762M",
        "downloadUrl": ""
    },
    {
        "title": "There's No Place Like Here",
        "author": "Cecelia Ahern",
        "genre": "Romance, Mystery",
        "description": "Jenny-May Butler, the little girl who lived across the road from me, went missing when I was a child.",
        "coverImage": "https://covers.openlibrary.org/b/id/4796956-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL24943650M",
        "downloadUrl": ""
    },
    {
        "title": "Judas Unchained",
        "author": "Peter F. Hamilton",
        "genre": "Fiction, Adventure",
        "description": "Peter F. Hamilton's superbly imagined, cunningly plotted interstellar adventures are conceived on a staggeringly epic scale and filled with fully realized human and alien characters as complex as they are engaging.",
        "coverImage": "https://covers.openlibrary.org/b/id/211015-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27100690M",
        "downloadUrl": ""
    },
    {
        "title": "Dear Charlie",
        "author": "N. D. Gomes",
        "genre": "Young Adult, Children",
        "description": "A young adult book by N. D. Gomes, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL35799080M",
        "downloadUrl": ""
    },
    {
        "title": "Love, Rosie",
        "author": "Cecelia Ahern",
        "genre": "Romance, Comedy",
        "description": "You are invited to my 7th birthday party on Tuesday the 8th of April in my house.",
        "coverImage": "https://covers.openlibrary.org/b/id/546543-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8143669M",
        "downloadUrl": ""
    },
    {
        "title": "Great Expectations",
        "author": "Charles Dickens",
        "genre": "Classic, Drama",
        "description": "My father's family name being Pirrip, and my christian name Philip, I called myself Pip, and came to be called Pip.",
        "coverImage": "images/greatexpectations.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Great_Expectations",
        "downloadUrl": ""
    },
    {
        "title": "Hold Back the Stars",
        "author": "Katie Khan",
        "genre": "Fiction",
        "description": "\"A startling and evocative novel, harkening to both One Day and Gravity, a man and a woman revisit memories of their love affair on a utopian Earth while they are trapped in the vast void of space with only ninety minutes of oxygen left.",
        "coverImage": "https://covers.openlibrary.org/b/id/13264456-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28173193M",
        "downloadUrl": ""
    },
    {
        "title": "David Copperfield",
        "author": "Charles Dickens",
        "genre": "Classic, Romance, Children",
        "description": "WHETHER I shall turn out to be the hero of my own life, or whether that station will be held by any body else, these pages must show.",
        "coverImage": "https://covers.openlibrary.org/b/id/1048892-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/David_Copperfield",
        "downloadUrl": ""
    },
    {
        "title": "Our Mutual Friend",
        "author": "Charles Dickens",
        "genre": "Classic",
        "description": "IN these times of ours, though concerning the exact year there is no need to be precise, a boat of dirty and disreputable appearance, with two figures in it, floated on the Thames, between South Bridge which is of iron, and London Bridge which is of stone, as...",
        "coverImage": "https://covers.openlibrary.org/b/id/13136200-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Our_Mutual_Friend",
        "downloadUrl": ""
    },
    {
        "title": "A Christmas Carol",
        "author": "Charles Dickens",
        "genre": "Classic, Horror, Children",
        "description": "A reprinting of the 1843 first edition, complete with the original illustrations, is supplemented by over eighty related sketches and annotations on and analyses of the text and historical notes on the writing of \"The Christmas Carol.\"",
        "coverImage": "https://covers.openlibrary.org/b/id/12875748-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Christmas_Carol",
        "downloadUrl": ""
    },
    {
        "title": "A Tale of Two Cities",
        "author": "Charles Dickens",
        "genre": "Classic, Young Adult, Children",
        "description": "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us, we were all going direct to Heaven...",
        "coverImage": "images/twocities.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Tale_of_Two_Cities",
        "downloadUrl": ""
    },
    {
        "title": "Hard Times",
        "author": "Charles Dickens",
        "genre": "Classic",
        "description": "Dickens scathing portrait of Victorian industrial society and its misapplied utilitarian philosophy, Hard Times features schoolmaster Thomas Gradgrind, one of his most richly dimensional, memorable characters.",
        "coverImage": "images/hardtimes.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Hard_Times_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Book Thief",
        "author": "Markus Zusak",
        "genre": "Fiction",
        "description": "The extraordinary, beloved novel about the ability of books to feed the soul even in the darkest of times. When Death has a story to tell, you listen. It is 1939. Nazi Germany. The country is holding its breath.",
        "coverImage": "images/thebookthief.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Book_Thief",
        "downloadUrl": ""
    },
    {
        "title": "Pride and Prejudice",
        "author": "Jane Austen",
        "genre": "Romance, Classic",
        "description": "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
        "coverImage": "images/prideandprejudice.webp",
        "detailsUrl": "https://en.wikipedia.org/wiki/Pride_and_Prejudice",
        "downloadUrl": ""
    },
    {
        "title": "Things Fall Apart",
        "author": "Chinua Achebe",
        "genre": "Classic",
        "description": "Okonkwo was well known throughout the nine villages and even beyond.",
        "coverImage": "https://covers.openlibrary.org/b/id/12816943-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Things_Fall_Apart",
        "downloadUrl": ""
    },
    {
        "title": "Tom Jones",
        "author": "Henry Fielding",
        "genre": "Classic",
        "description": "A classic book by Henry Fielding, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13524094-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL47555648M",
        "downloadUrl": ""
    },
    {
        "title": "Under the Greenwood Tree",
        "author": "Thomas Hardy",
        "genre": "Classic",
        "description": "A classic book by Thomas Hardy, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/9142884-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Under_the_Greenwood_Tree",
        "downloadUrl": ""
    },
    {
        "title": "The Moonstone",
        "author": "Wilkie Collins",
        "genre": "Mystery, Drama, Classic",
        "description": "In the first part of Robinson Crusoe, at page one hundred and twenty-nine, you will find it thus written: ;Now I saw, though too late, the Folly of beginning a Work before we count the Cost, and before we judge rightly of our own Strenght to go through with...",
        "coverImage": "https://covers.openlibrary.org/b/id/8237041-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Moonstone",
        "downloadUrl": ""
    },
    {
        "title": "Agnes Grey",
        "author": "Anne Brontë",
        "genre": "Classic",
        "description": "ALL true histories contain instruction; though, in some, the treasure may be hard to find, and when found, so trivial in quantity that the dry, shrivelled kernel scarcely compensates for the trouble of cracking the nut.",
        "coverImage": "https://covers.openlibrary.org/b/id/8242924-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Agnes_Grey",
        "downloadUrl": ""
    },
    {
        "title": "Northanger Abbey",
        "author": "Jane Austen",
        "genre": "Romance, Classic",
        "description": "Northanger Abbey is both a perfectly aimed literary parody and a withering satire of the commercial aspects of marriage among the English gentry at the turn of the nineteenth century.",
        "coverImage": "https://covers.openlibrary.org/b/id/12567961-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Northanger_Abbey",
        "downloadUrl": ""
    },
    {
        "title": "Cards on the Table",
        "author": "Agatha Christie",
        "genre": "Mystery, Fiction",
        "description": "\"MY dear Monsieur Poirot!\" It was a soft purring voice used deliberately as an instrument-nothing impulsive or unpremeditated about it.",
        "coverImage": "https://covers.openlibrary.org/b/id/6469172-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Cards_on_the_Table",
        "downloadUrl": ""
    },
    {
        "title": "A Passage to India",
        "author": "E. M. Forster",
        "genre": "Classic",
        "description": "Except for the Marabar Caves-and they are twenty miles off-the city of Chandrapore presents nothing extraordinary.",
        "coverImage": "https://covers.openlibrary.org/b/id/1921995-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/A_Passage_to_India",
        "downloadUrl": ""
    },
    {
        "title": "The Return of the Native",
        "author": "Thomas Hardy",
        "genre": "Classic",
        "description": "The native of the title is Clym Yeobright, who returns to the area from the bright society of Paris and, as any reader of Hardy knows, all is not smooth. He is quickly taken by and marries the one woman he should not--Eustacia Vye.",
        "coverImage": "https://covers.openlibrary.org/b/id/8162989-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Return_of_the_Native",
        "downloadUrl": ""
    },
    {
        "title": "Tess of the d'Urbervilles",
        "author": "Thomas Hardy",
        "genre": "Classic, Children",
        "description": "THIS novel being one wherein the great campaign of the heroine begins after an event in her experience which has usually been treated as fatal to her part of protagonist, or at least as the virtual ending of her enterprises and hopes, it was quite contrary to...",
        "coverImage": "https://covers.openlibrary.org/b/id/13109386-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Tess_of_the_d%27Urbervilles",
        "downloadUrl": ""
    },
    {
        "title": "Chronicles of Avonlea",
        "author": "L. M. Montgomery",
        "genre": "Classic, Young Adult, Children",
        "description": "ANNE SHIRLEY was curled up on the window-seat of Theodora Dix's sitting-room one Saturday evening, looking dreamily afar at some fair star-land beyond the hills of sunset.",
        "coverImage": "https://covers.openlibrary.org/b/id/14635990-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Chronicles_of_Avonlea",
        "downloadUrl": ""
    },
    {
        "title": "Felix Holt, the Radical",
        "author": "George Eliot",
        "genre": "Classic",
        "description": "ON the 1st of September, in the memorable year 1832, some one was expected at Transome Court.",
        "coverImage": "https://covers.openlibrary.org/b/id/8277137-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Felix_Holt,_the_Radical",
        "downloadUrl": ""
    },
    {
        "title": "Adam Bede",
        "author": "George Eliot",
        "genre": "Classic, Children",
        "description": "With a single drop of ink for a mirror, the Egyptian sorcerer undertakes to reveal to any chance comer far-reaching visions of the past.",
        "coverImage": "https://covers.openlibrary.org/b/id/6379692-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Adam_Bede",
        "downloadUrl": ""
    },
    {
        "title": "Bleak House",
        "author": "Charles Dickens",
        "genre": "Classic, Children",
        "description": "LONDON. MICHAELMAS TERM LATELY OVER, AND THE LORD Chancellor sitting in Lincoln's Inn Hall.",
        "coverImage": "https://covers.openlibrary.org/b/id/9279273-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Bleak_House",
        "downloadUrl": ""
    },
    {
        "title": "The Professor",
        "author": "Charlotte Brontë",
        "genre": "Classic",
        "description": "THE other day, in looking over my papers, I found in my desk the following copy of a letter, sent by me a year since to an old school acquaintance:-",
        "coverImage": "https://covers.openlibrary.org/b/id/9202418-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Professor_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Forsyte Saga",
        "author": "John Galsworthy",
        "genre": "Classic",
        "description": "A classic book by John Galsworthy, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/15359036-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Forsyte_Saga",
        "downloadUrl": ""
    },
    {
        "title": "Middlemarch",
        "author": "George Eliot",
        "genre": "Classic",
        "description": "Who that cares much to know the history of man, and how the mysterious mixture behaves under the varying experiments of Time, has not dwelt, at least briefly, on the life of Saint Theresa, has not smiled with some gentleness at the thought of the little girl...",
        "coverImage": "https://covers.openlibrary.org/b/id/252882-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Middlemarch",
        "downloadUrl": ""
    },
    {
        "title": "Daniel Deronda",
        "author": "George Eliot",
        "genre": "Classic",
        "description": "Men can do nothing without the make-believe of a beginning.",
        "coverImage": "https://covers.openlibrary.org/b/id/8243960-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Daniel_Deronda",
        "downloadUrl": ""
    },
    {
        "title": "The Mill on the Floss",
        "author": "George Eliot",
        "genre": "Classic",
        "description": "A WIDE plain, where the broadening Floss hurries on between its green banks to the sea, and the loving tide, rushing to meet it, checks its passage with an impetuous embrace.",
        "coverImage": "https://covers.openlibrary.org/b/id/8236884-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Mill_on_the_Floss",
        "downloadUrl": ""
    },
    {
        "title": "Nicholas Nickleby",
        "author": "Charles Dickens",
        "genre": "Classic",
        "description": "A classic book by Charles Dickens, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/14244108-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Nicholas_Nickleby",
        "downloadUrl": ""
    },
    {
        "title": "The Old Curiosity Shop",
        "author": "Charles Dickens",
        "genre": "Classic",
        "description": "The sensational bestselling story of Little Nell, the beautiful child thrown into a shadowy, terrifying world, seems to belong less to the history of the Victorian novel than to folklore, fairy tale, or myth.",
        "coverImage": "https://covers.openlibrary.org/b/id/13119794-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Old_Curiosity_Shop",
        "downloadUrl": ""
    },
    {
        "title": "The Way We Live Now",
        "author": "Anthony Trollope",
        "genre": "Classic, Mystery",
        "description": "LET the reader be introduced to Lady Carbury, upon whose character and doings much will depend of whatever interest these pages may have, as she sits at her writing-table in her own room in her own house in Welbeck Street.",
        "coverImage": "https://covers.openlibrary.org/b/id/8246152-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Way_We_Live_Now",
        "downloadUrl": ""
    },
    {
        "title": "Martin Chuzzlewit",
        "author": "Charles Dickens",
        "genre": "Classic",
        "description": "AS no lady or gentleman, with any claims to polite breeding, can possibly sympathize with the Chuzzlewit Family without being first assured of the extreme antiquity of the race, it is a great satisfaction to know that it undoubtedly descended in a direct line...",
        "coverImage": "https://covers.openlibrary.org/b/id/13112817-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Martin_Chuzzlewit",
        "downloadUrl": ""
    },
    {
        "title": "Barnaby Rudge",
        "author": "Charles Dickens",
        "genre": "Classic, Mystery",
        "description": "NEXT morning brought no satisfaction to the locksmith's thoughts, nor next day, not the next, nor many others.",
        "coverImage": "https://covers.openlibrary.org/b/id/9283961-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Barnaby_Rudge",
        "downloadUrl": ""
    },
    {
        "title": "The Mystery of Edwin Drood",
        "author": "Charles Dickens",
        "genre": "Mystery, Classic",
        "description": "The Mystery of Edwin Drood is the final, uncompleted novel by Charles Dickens. John Jasper is a choirmaster who is in love with one of his pupils, Rosa Bud. She is the fiancee of his nephew, Edwin Drood.",
        "coverImage": "https://covers.openlibrary.org/b/id/8243336-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Mystery_of_Edwin_Drood",
        "downloadUrl": ""
    },
    {
        "title": "Dubliners",
        "author": "James Joyce",
        "genre": "Classic",
        "description": "There was no hope for him this time: it was the third stroke.",
        "coverImage": "https://covers.openlibrary.org/b/id/8216412-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Dubliners",
        "downloadUrl": ""
    },
    {
        "title": "Christmas Books",
        "author": "Charles Dickens",
        "genre": "Classic, Horror, Children",
        "description": "A collection of five stories about Christmas by English author Charles Dickens.",
        "coverImage": "https://covers.openlibrary.org/b/id/9282514-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL47308152M",
        "downloadUrl": ""
    },
    {
        "title": "The War of the Worlds",
        "author": "H. G. Wells",
        "genre": "Fiction, Young Adult, Fantasy",
        "description": "NO ONE would have believed in the last years of the nineteenth century that this world was being watched keenly and closely by intelligences greater than man's and yet as mortal as his own; that as men busied themselves about their various concerns they were...",
        "coverImage": "https://covers.openlibrary.org/b/id/36314-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_War_of_the_Worlds",
        "downloadUrl": ""
    },
    {
        "title": "In a Glass Darkly",
        "author": "Sheridan Le Fanu",
        "genre": "Classic, Drama",
        "description": "THOUGH carefully educated in medicine and surgery, I have never practised either.",
        "coverImage": "https://covers.openlibrary.org/b/id/118762-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/In_a_Glass_Darkly",
        "downloadUrl": ""
    },
    {
        "title": "The Prisoner of Zenda",
        "author": "Anthony Hope",
        "genre": "Adventure, Mystery, Children",
        "description": "'I wonder when in the world you're going to do anything, Rudolf?'",
        "coverImage": "https://covers.openlibrary.org/b/id/105814-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Prisoner_of_Zenda",
        "downloadUrl": ""
    },
    {
        "title": "The Collected Stories of Katherine Mansfield",
        "author": "Katherine Mansfield",
        "genre": "Classic",
        "description": "A classic book by Katherine Mansfield, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/9219151-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28435863M",
        "downloadUrl": ""
    },
    {
        "title": "Wuthering Heights",
        "author": "Emily Brontë",
        "genre": "Classic, Children, Drama",
        "description": "1801.-I have just returned from a visit to my landlord-the solitary neighbour that I shall be troubled with.",
        "coverImage": "https://covers.openlibrary.org/b/id/12818862-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Wuthering_Heights",
        "downloadUrl": ""
    },
    {
        "title": "The History of Rasselas",
        "author": "Samuel Johnson",
        "genre": "Classic, Memoir",
        "description": "\"YE who listen with credulity to the whispers of fancy, and pursue with eagerness the phantoms of hope; who expect that age will perform the promises of youth, and that the deficiencies of the present day will be supplied by the morrow; attend to the histor\"",
        "coverImage": "https://covers.openlibrary.org/b/id/2035834-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL37044543M",
        "downloadUrl": ""
    },
    {
        "title": "Best Ghost Stories",
        "author": "Charles Dickens",
        "genre": "Horror, Classic",
        "description": "The queer chair -- A madman's manuscript -- The goblins who stole a sexton -- The ghosts of the mail -- The baron of Grogzwig -- A Christmas carol -- The haunted man and the ghost's bargain -- To be read at dusk -- The ghost in the bride's chamber -- The...",
        "coverImage": "https://covers.openlibrary.org/b/id/902511-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL8978925M",
        "downloadUrl": ""
    },
    {
        "title": "Hetty Feather",
        "author": "Jacqueline Wilson",
        "genre": "Children, Young Adult",
        "description": "A wonderful and original Jacqueline Wilson novel, featuring Hetty Feather(who is a bitch), a Victorian Tracy Beaker!London, 1876 and Hetty Feather is just a tiny baby when her mother leaves her at the Foundling Hospital.",
        "coverImage": "https://covers.openlibrary.org/b/id/6300625-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Hetty_Feather",
        "downloadUrl": ""
    },
    {
        "title": "City of Ghosts",
        "author": "Victoria Schwab",
        "genre": "Fantasy, Young Adult, Horror",
        "description": "The city of ghosts is more dangerous than she ever imagined. #1 NYT bestselling author Victoria Schwab delivers a thrillingly spooky and action-packed tale of hauntings, history, mystery, and the bond between friends (even if that friend is a ghost . . .)",
        "coverImage": "https://covers.openlibrary.org/b/id/8447797-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27543590M",
        "downloadUrl": ""
    },
    {
        "title": "The Rose of Sebastopol",
        "author": "Katharine McMahon",
        "genre": "Mystery, Fiction",
        "description": "The #1 UK bestseller comes to America- a sweeping historical novel about love, war, betrayal, and discovery.In 1854, beautiful, adventurous Rosa Barr travels to the Crimean battlefield with Florence Nightingale's nursing corps.",
        "coverImage": "https://covers.openlibrary.org/b/id/6609337-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22685887M",
        "downloadUrl": ""
    },
    {
        "title": "Bloodline Rising",
        "author": "Katy Moran",
        "genre": "Young Adult, Children",
        "description": "Cai, a thief in seventh-century Constantinople, finds himself held captive on a trading ship bound for Britain--the home his father, a ruthless barbarian assassin, fled long ago--where he discovers that his Anglish captors know more about the secrets of his...",
        "coverImage": "https://covers.openlibrary.org/b/id/7962406-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32081414M",
        "downloadUrl": ""
    },
    {
        "title": "Perfume",
        "author": "Patrick Süskind",
        "genre": "Fiction",
        "description": "A fiction book by Patrick Süskind, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11796284-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Perfume_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Complete Stories",
        "author": "Franz Kafka",
        "genre": "Classic",
        "description": "A classic book by Franz Kafka, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/15393732-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL58722380M",
        "downloadUrl": ""
    },
    {
        "title": "Can You Keep a Secret?",
        "author": "Sophie Kinsella",
        "genre": "Romance, Comedy",
        "description": "Emma is like every girl in the world. She has a few little secrets. Secrets from her mother: 1. I lost my virginity in the spare bedroom to Danny Nussbaum while Mum and Dad were downstairs watching Ben Hur. ...From her boyfriend: 2. I'm a size twelve.",
        "coverImage": "https://covers.openlibrary.org/b/id/240064-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL22651594M",
        "downloadUrl": ""
    },
    {
        "title": "Never Let Me Go",
        "author": "Kazuo Ishiguro",
        "genre": "Fiction, Children",
        "description": "Ishiguro explores what it means to have a soul and how art distinguishes man from other life forms. But above all, Never Let Me Go is a study of friendship and the bonds we form which make or break while we come of age.",
        "coverImage": "https://covers.openlibrary.org/b/id/1047334-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL29348952M",
        "downloadUrl": ""
    },
    {
        "title": "Captain Corelli's Mandolin",
        "author": "Louis de Bernières",
        "genre": "Fiction",
        "description": "Dr Iannis had enjoyed a satisfactory day in which none of his patients had died or got any worse.",
        "coverImage": "https://covers.openlibrary.org/b/id/6480627-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL39540233M",
        "downloadUrl": ""
    },
    {
        "title": "The Messenger of Athens",
        "author": "Anne Zouroudi",
        "genre": "Mystery, Fiction",
        "description": "Idyllic but remote, the Greek island of Thiminos seems untouched and untroubled by the modern world. When the body of a young woman is discovered at the foot of a cliff, the local police are quick to close the case, dismissing the death as an accident.",
        "coverImage": "https://covers.openlibrary.org/b/id/1391323-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL37788530M",
        "downloadUrl": ""
    },
    {
        "title": "Lionboy",
        "author": "Zizou Corder",
        "genre": "Children, Young Adult, Adventure",
        "description": "In the near future, a boy with the ability to speak the language of cats sets out from London to seek his kidnapped parents and finds himself on a Paris-bound circus ship learning to train lions.",
        "coverImage": "https://covers.openlibrary.org/b/id/10390863-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL38811483M",
        "downloadUrl": ""
    },
    {
        "title": "The Silent Patient",
        "author": "Alex Michaelides",
        "genre": "Mystery, Drama",
        "description": "Ich habe keine Ahnung, warum ich das schreibe.",
        "coverImage": "images/thesilent.webp",
        "detailsUrl": "https://openlibrary.org/books/OL59645497M",
        "downloadUrl": ""
    },
    {
        "title": "The Girl on the Train",
        "author": "Paula Hawkins",
        "genre": "Mystery, Fiction",
        "description": "She's buried benaeth a silver birch tree, down towards the old train tracks, her grave marked with a cairn.",
        "coverImage": "https://covers.openlibrary.org/b/id/7350360-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Girl_on_the_Train_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Sense and Sensibility",
        "author": "Jane Austen",
        "genre": "Romance, Classic",
        "description": "THE FAMILY of Dashwood had been long settled in Sussex.",
        "coverImage": "https://covers.openlibrary.org/b/id/9278292-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Sense_and_Sensibility",
        "downloadUrl": ""
    },
    {
        "title": "A Beautiful Lie",
        "author": "Irfan Master",
        "genre": "Young Adult, Children",
        "description": "In the days leading up to the partition of India in 1947, thirteen-year-old Bilal devises an elaborate scheme to keep his dying father from hearing the news about the country's division.",
        "coverImage": "https://covers.openlibrary.org/b/id/10368986-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28984745M",
        "downloadUrl": ""
    },
    {
        "title": "Persuasion",
        "author": "Jane Austen",
        "genre": "Romance, Classic",
        "description": "Sir Walter Elliot, of Kellynch-hall, in Somersetshire, was a man who, for his own amusement, never took up any book but the Baronetage; there he found occupation for an idle hour, and consolation in a distressed one; there his faculties were roused into...",
        "coverImage": "https://covers.openlibrary.org/b/id/12824691-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Persuasion_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Emma",
        "author": "Jane Austen",
        "genre": "Romance, Classic",
        "description": "EMMA Woodhouse, handsome, clever, and rich, with a comfortable home and happy disposition, seemed to unite some of the best blessings of existence; and had lived nearly twenty-one years in the world with very little to distress or vex her.",
        "coverImage": "https://covers.openlibrary.org/b/id/9278312-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Emma_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Mansfield Park",
        "author": "Jane Austen",
        "genre": "Romance, Classic",
        "description": "About thirty years ago, Miss Maria Ward, of Huntingdon, with only seven thousand pounds, had the good luck to captivate Sir Thomas Bertram, of Mansfield Park, in the county of Northampton, and to be thereby raised to the rank of a baronet's lady, with all the...",
        "coverImage": "https://covers.openlibrary.org/b/id/14618737-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Mansfield_Park",
        "downloadUrl": ""
    },
    {
        "title": "Imperial Highness",
        "author": "Evelyn Anthony",
        "genre": "Fiction",
        "description": "Based on the life of Catherine the Great.",
        "coverImage": "https://covers.openlibrary.org/b/id/10558825-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL17272399M",
        "downloadUrl": ""
    },
    {
        "title": "The Undomestic Goddess",
        "author": "Sophie Kinsella",
        "genre": "Romance, Comedy",
        "description": "Workaholic attorney Samantha Sweeting has just done the unthinkable. She's made a mistake so huge, it'll wreck any chance of a partnership. Going into utter meltdown, she walks out of her London office, gets on a train, and ends up in the middle of nowhere.",
        "coverImage": "https://covers.openlibrary.org/b/id/8173158-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL3425206M",
        "downloadUrl": ""
    },
    {
        "title": "The Last Letter from Your Lover",
        "author": "Jojo Moyes",
        "genre": "Romance, Fiction",
        "description": "When journalist Ellie looks through her newspaper's archives for a story, she doesn't think she'll find anything of interest.",
        "coverImage": "https://covers.openlibrary.org/b/id/7435134-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Last_Letter_from_Your_Lover",
        "downloadUrl": ""
    },
    {
        "title": "After You",
        "author": "Jojo Moyes",
        "genre": "Romance, Drama",
        "description": "The big man at the end of the bar is sweating.",
        "coverImage": "https://covers.openlibrary.org/b/id/8118938-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/After_You_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Me Before You",
        "author": "Jojo Moyes",
        "genre": "Romance, Fiction",
        "description": "Louisa Clark is an ordinary young woman living an exceedingly ordinary life—steady boyfriend, close family—who has never been farther afield than their tiny village.",
        "coverImage": "https://covers.openlibrary.org/b/id/14419339-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Me_Before_You_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Girl You Left Behind",
        "author": "Jojo Moyes",
        "genre": "Romance, Mystery, Drama",
        "description": "In 1916, French artist Edouard Lefevre leaves his wife Sophie to fight at the Front. When her town falls into German hands, his portrait of Sophie stirs the heart of the local Kommandant and causes her to risk everything - her family, reputation and life - in...",
        "coverImage": "https://covers.openlibrary.org/b/id/7284466-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL28691955M",
        "downloadUrl": ""
    },
    {
        "title": "Oxford Mystery Stories",
        "author": "Dennis Hamley",
        "genre": "Mystery, Children",
        "description": "A mystery book by Dennis Hamley, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/2327720-M.jpg",
        "detailsUrl": "https://openlibrary.org/search?q=Oxford%20Mystery%20Stories%20Dennis%20Hamley&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Stormbreaker",
        "author": "Anthony Horowitz",
        "genre": "Young Adult, Adventure",
        "description": "When the doorbell rings at three in the morning, it's never good news.",
        "coverImage": "https://covers.openlibrary.org/b/id/5081706-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Stormbreaker_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Reluctant Landlady",
        "author": "Bernadette Strachan",
        "genre": "Romance, Fiction",
        "description": "A romance book by Bernadette Strachan, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/2401922-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL53244110M",
        "downloadUrl": ""
    },
    {
        "title": "Whitethorn Woods",
        "author": "Maeve Binchy",
        "genre": "Romance, Fiction",
        "description": "When a new highway threatens to bypass the town of Rossmore and cut through Whitethorn Woods, everyone has a passionate opinion about whether the town will benefit or suffer. But young Father Flynn is most concerned with the fate of St.",
        "coverImage": "https://covers.openlibrary.org/b/id/772942-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Whitethorn_Woods",
        "downloadUrl": ""
    },
    {
        "title": "Tulips for August",
        "author": "Betty Neels",
        "genre": "Romance, Fiction",
        "description": "A romance book by Betty Neels, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/search?q=Tulips%20for%20August%20Betty%20Neels&language=eng",
        "downloadUrl": ""
    },
    {
        "title": "Together Again",
        "author": "Flora Kidd",
        "genre": "Romance, Fiction",
        "description": "Why cling to a dying dream? Five years before on her first trip to Scotland, young, impressionable Ellen had met and married the dashing Dermid Craig. But Dermid and Ellen had been separated for almost three years - longer than they'd be together.",
        "coverImage": "https://covers.openlibrary.org/b/id/13254391-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL45913285M",
        "downloadUrl": ""
    },
    {
        "title": "Regency Buck",
        "author": "Georgette Heyer",
        "genre": "Romance, Fiction",
        "description": "After their father's death, Miss Judith Tavener and her brother Peregrine travel to London to meet their guardian, the Earl of Worth, expecting an elderly gentleman. To their surprise and utter disgust, their guardian is not much older than they are.",
        "coverImage": "https://covers.openlibrary.org/b/id/6922612-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Regency_Buck",
        "downloadUrl": ""
    },
    {
        "title": "The Villa Faustino",
        "author": "Katrina Britt",
        "genre": "Romance, Fiction",
        "description": "Joanna loved her Canary Island home and valued her old friendship with Ramon, the handsome and imperious Marques de Orleron y Faustino. But she still hoped to revisit London, her birthplace.",
        "coverImage": "https://covers.openlibrary.org/b/id/7393863-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL10690920M",
        "downloadUrl": ""
    },
    {
        "title": "Another Eden",
        "author": "Nicola West",
        "genre": "Romance, Fiction",
        "description": "A romance book by Nicola West, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13722158-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL10740917M",
        "downloadUrl": ""
    },
    {
        "title": "Apple Island",
        "author": "Gladys Fullbrook",
        "genre": "Romance, Fiction",
        "description": "During Paula's final nursing exams her fiance broke off their engagement. She tried to recover from the blow by getting away from everything.",
        "coverImage": "https://covers.openlibrary.org/b/id/7420175-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32879560M",
        "downloadUrl": ""
    },
    {
        "title": "Angel Cake",
        "author": "Cathy Cassidy",
        "genre": "Children, Young Adult",
        "description": "Anya used to dream of moving to Britain to start a brand-new life. But as she sits in a school where nobody understands her: she dreams of Polish summer skies and the place where she once belonged. Then Anya meets bad boy Dan.",
        "coverImage": "https://covers.openlibrary.org/b/id/8371165-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Angel_Cake_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "Lord of the Flies",
        "author": "William Golding",
        "genre": "Fiction",
        "description": "THE BOY WITH FAIR HAIR lowered himself down the last few feet of rock and began to pick his way toward the lagoon.",
        "coverImage": "https://covers.openlibrary.org/b/id/8684447-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Lord_of_the_Flies",
        "downloadUrl": ""
    },
    {
        "title": "Icebreaker",
        "author": "Hannah Grace",
        "genre": "Romance, Young Adult, Drama",
        "description": "“Again, Anastasia!” If I hear the words again and Anastasia together in a sentence one more time, it might be the thing that finally tips me over the edge.",
        "coverImage": "https://covers.openlibrary.org/b/id/13180728-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL58342483M",
        "downloadUrl": ""
    },
    {
        "title": "Trigger Mortis",
        "author": "Anthony Horowitz",
        "genre": "Young Adult, Adventure",
        "description": "It was that moment in the day when the world has had enough.",
        "coverImage": "https://covers.openlibrary.org/b/id/10410582-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Trigger_Mortis",
        "downloadUrl": ""
    },
    {
        "title": "Artemis Fowl: The Arctic Incident",
        "author": "Eoin Colfer",
        "genre": "Fantasy, Adventure",
        "description": "THE loss of her husband had had a profound effect on Angeline Fowl.",
        "coverImage": "https://covers.openlibrary.org/b/id/8231795-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Artemis_Fowl_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Jungle Book",
        "author": "Rudyard Kipling",
        "genre": "Children, Young Adult, Adventure",
        "description": "It was seven o'clock of a very warm evening in the Seeonee hills when Father Wolf woke up from his day's rest, scratched himself, yawned, and spread out his paws one after the other to get rid of the sleepy feeling in their tips.",
        "coverImage": "https://covers.openlibrary.org/b/id/3344204-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Jungle_Book",
        "downloadUrl": ""
    },
    {
        "title": "Before I Go to Sleep",
        "author": "S. J. Watson",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by S. J. Watson, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8541749-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Before_I_Go_to_Sleep",
        "downloadUrl": ""
    },
    {
        "title": "Murder on the Orient Express",
        "author": "Agatha Christie",
        "genre": "Mystery, Children",
        "description": "It was five o'clock on a winter's morning in Syria.",
        "coverImage": "https://covers.openlibrary.org/b/id/11100465-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Murder_on_the_Orient_Express_(play)",
        "downloadUrl": ""
    },
    {
        "title": "Frame the Baron",
        "author": "John Creasey",
        "genre": "Mystery, Fiction",
        "description": "A mystery book by John Creasey, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL60818810M",
        "downloadUrl": ""
    },
    {
        "title": "The Sprite Sisters",
        "author": "Sheridan Winn",
        "genre": "Classic, Drama",
        "description": "A classic book by Sheridan Winn, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/11297877-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL32668522M",
        "downloadUrl": ""
    },
    {
        "title": "The Tattooist of Auschwitz",
        "author": "Heather Morris",
        "genre": "Drama",
        "description": "This beautiful, illuminating tale of hope and courage is based on interviews that were conducted with Holocaust survivor and Auschwitz-Birkenau tattooist Ludwig (Lale) Sokolov - an unforgettable love story in the midst of atrocity.",
        "coverImage": "https://covers.openlibrary.org/b/id/8572962-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Tattooist_of_Auschwitz",
        "downloadUrl": ""
    },
    {
        "title": "The Keeper of Lost Things",
        "author": "Ruth Hogan",
        "genre": "Romance, Mystery, Horror",
        "description": "Collecting things dropped or left behind by others and writing stories about them as a tribute to the fiancée who died the day he lost one of her keepsakes, a man bequeaths his estate to his unsuspecting assistant, who bonds with new neighbors while...",
        "coverImage": "https://covers.openlibrary.org/b/id/10827630-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL27227360M",
        "downloadUrl": ""
    },
    {
        "title": "War Horse",
        "author": "Michael Morpurgo",
        "genre": "Children, Young Adult",
        "description": "In the deadly chaos of the First World War, one horse witnesses the reality of battle from both sides of the trenches.",
        "coverImage": "https://covers.openlibrary.org/b/id/6714571-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/War_Horse_(novel)",
        "downloadUrl": ""
    },
    {
        "title": "The Woman in Black",
        "author": "Susan Hill",
        "genre": "Horror, Fiction",
        "description": "In the process of settling an estate, Arthur Kipps finds himself confronted with some very unsettling matters.",
        "coverImage": "https://covers.openlibrary.org/b/id/9959894-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Woman_in_Black:_Angel_of_Death",
        "downloadUrl": ""
    },
    {
        "title": "Carrie's War",
        "author": "Nina Bawden",
        "genre": "Children, Fiction",
        "description": "'I did a dreadful thing, the worst thing of my life, when I was twelve and a half years old, and nothing can change it' It is wartime and Carrie and her little brother Nick have been evacuated from their London home to the Welsh hills.",
        "coverImage": "https://covers.openlibrary.org/b/id/8783012-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Carrie%27s_War",
        "downloadUrl": ""
    },
    {
        "title": "The Boy in the Striped Pyjamas",
        "author": "John Boyne",
        "genre": "Young Adult, Children",
        "description": "\"One afternoon, when Bruno came home from school, he was surprised to find Maria, the family's maid, packing up all his things.\"",
        "coverImage": "https://covers.openlibrary.org/b/id/12720687-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Boy_in_the_Striped_Pyjamas",
        "downloadUrl": ""
    },
    {
        "title": "For the Love of a Sister",
        "author": "Meg Hutchinson",
        "genre": "Romance, Fiction",
        "description": "A romance book by Meg Hutchinson, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8180501-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL26454018M",
        "downloadUrl": ""
    },
    {
        "title": "King Solomon's Mines",
        "author": "H. Rider Haggard",
        "genre": "Adventure, Children",
        "description": "It is a curious thing that at my age - fifty-five last birthday - I should find myself taking up a pen to try and write a history.",
        "coverImage": "https://covers.openlibrary.org/b/id/8665393-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/King_Solomon%27s_Mines",
        "downloadUrl": ""
    },
    {
        "title": "The Mysterious Affair at Styles",
        "author": "Agatha Christie",
        "genre": "Mystery, Classic",
        "description": "The intense interest aroused in the public by what was known at the time as \"The Styles Case\" has now somewhat subsided.",
        "coverImage": "https://covers.openlibrary.org/b/id/13699667-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Mysterious_Affair_at_Styles",
        "downloadUrl": ""
    },
    {
        "title": "The Light-Bearer's Daughter",
        "author": "O. R. Melling",
        "genre": "Fantasy, Young Adult, Children",
        "description": "A fantasy book by O. R. Melling, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/8148589-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Light-Bearer%27s_Daughter",
        "downloadUrl": ""
    },
    {
        "title": "Chosen Short Stories of Thomas Hardy",
        "author": "Thomas Hardy",
        "genre": "Classic",
        "description": "A classic book by Thomas Hardy, available to borrow at the ZAS School Library.",
        "coverImage": "",
        "detailsUrl": "https://openlibrary.org/books/OL19545418M",
        "downloadUrl": ""
    },
    {
        "title": "The Virgin and the Gipsy",
        "author": "D. H. Lawrence",
        "genre": "Classic",
        "description": "A classic book by D. H. Lawrence, available to borrow at the ZAS School Library.",
        "coverImage": "https://covers.openlibrary.org/b/id/13081620-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL15121275M",
        "downloadUrl": ""
    },
    {
        "title": "The Pilgrim's Progress",
        "author": "John Bunyan",
        "genre": "Classic, Memoir",
        "description": "When at the first I took my pen in hand Thus for to write, I did not understand That I at all should make a little book In such a mode; nay, I had undertook To make another, which, when almost done, Before I was aware, I this begun.",
        "coverImage": "https://covers.openlibrary.org/b/id/8229224-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/The_Pilgrim%27s_Progress",
        "downloadUrl": ""
    },
    {
        "title": "I Don't Know How She Does It",
        "author": "Allison Pearson",
        "genre": "Romance, Comedy",
        "description": "Allison Pearson's novel ... dramatizes the dilemma of working motherhood at the start of the twenty-first century. Meet Kate Reddy, hedge-fund manager and mother of two.",
        "coverImage": "https://covers.openlibrary.org/b/id/4293079-M.jpg",
        "detailsUrl": "https://openlibrary.org/books/OL17056222M",
        "downloadUrl": ""
    },
    {
        "title": "Mother to Mother",
        "author": "Sindiwe Magona",
        "genre": "Drama, Mystery",
        "description": "An American girl is murdered by blacks in 1993 South Africa while preparing them for democracy. The novel is in the form of a letter to the girl's mother, from the mother of one of the killers, describing the way apartheid brutalized her son.",
        "coverImage": "https://covers.openlibrary.org/b/id/587714-M.jpg",
        "detailsUrl": "https://en.wikipedia.org/wiki/Mother_to_Mother",
        "downloadUrl": ""
    }
];
