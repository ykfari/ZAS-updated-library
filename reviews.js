// Structured Student Reviews Data (migrated from index.html)
const initialReviews = [
    {
        "id": "static-1",
        "bookTitle": "Psychology of Notorious Serial Killers",
        "coverImage": "images/killers.jpg",
        "rating": 4,
        "studentName": "Shahd Mohammed - Grade 12C (2025)",
        "icon": "book",
        "quote": "I like this book because it delves into the minds of infamous criminals, exploring the psychological factors that drive them to commit horrible acts. it provides insight into the dark and disturbing motivations behind serial killers, offering a chilling glimpse into the human psyche, I find those type of books really entertaining",
        "status": "approved"
    },
    {
        "id": "static-2",
        "bookTitle": "FNAF: The Silver Eyes",
        "coverImage": "images/silvereyes.jpg",
        "rating": 4,
        "studentName": "Abdullah Beshir - Graduate (2025)",
        "icon": "graduate",
        "quote": "I’m not into horror books that much, but the silver eyes uses some scenarios that can actually happen in real life, The situations themselves aren’t actually what makes the situation fully scary; it’s the descriptions of how it occurs. It’s simply an immersive take on how terrifying using the uncanny valley can be, also charlie dies",
        "status": "approved"
    },
    {
        "id": "static-3",
        "bookTitle": "Before the Coffee Gets Cold",
        "coverImage": "images/coffee.jpg",
        "rating": 4,
        "studentName": "Ainoor - Grade 11C (2025)",
        "icon": "book",
        "quote": "Before the coffee gets cold is a beautifully written heart warming story .It switches between multiple protagonists with their own heartfelt stories ,relationships ,and reasons to want to use the cafe’s magic . with themes of heartbreak , love, loss and death ,it's an emotional rollercoaster but definitely worth the tears",
        "status": "approved"
    },
    {
        "id": "static-4",
        "bookTitle": "No Longer Human",
        "coverImage": "images/nohuman.jpg",
        "rating": 4,
        "studentName": "Farida Islam - Grade 12C (2025)",
        "icon": "book",
        "quote": "I liked this book because it shows the alienation and despair of Ōba Yōzō, a man who feels disconnected from himself and humanity. Since childhood, he’s struggled to understand emotions, hiding behind jokes to mask his confusion. It feels like reading the journal of a man falling apart. By the end, Yōzō sees himself as completely ruined",
        "status": "approved"
    },
    {
        "id": "static-5",
        "bookTitle": "The Perks of Being a WallFlower",
        "coverImage": "images/wallflower.jpg",
        "rating": 5,
        "studentName": "Mariam Ahmed - Grade 11A (2025)",
        "icon": "book",
        "quote": "The Perks of Being a Wallflower stuck with me. It speaks perfectly well with what it is to grow up, to feel invisible, yet still find the beauty in little things. Charlie’s story feels so real; his thoughts and emotions just make you feel seen and remind you that it is okay to be different",
        "status": "approved"
    },
    {
        "id": "static-6",
        "bookTitle": "Wonder",
        "coverImage": "images/wonder.jpg",
        "rating": 4.5,
        "studentName": "Yehia Magdy - Grade 12C (2025)",
        "icon": "book",
        "quote": "Wonder tells the beautiful story of august, a 10yr boy who struggles in life due to his face deformity, whether it be in social experiences or straight up discrimination it reinforces the idea that we need to look beyond physical appearances and look upon the uniqueness of every individual",
        "status": "approved"
    },
    {
        "id": "static-7",
        "bookTitle": "the Call of the Wild",
        "coverImage": "images/callwild.jpg",
        "rating": 5,
        "studentName": "Hager Mohamed - Grade 7 (2025)",
        "icon": "book",
        "quote": "This book is an amazing book. The book talks about a dog who is stolen from his home and thrown into the world of Yukon gold rush .what makes it great , strong emotional impact and the deep themes.",
        "status": "approved"
    },
    {
        "id": "static-8",
        "bookTitle": "A Tale of Two Cities",
        "coverImage": "images/twocities.jpg",
        "rating": 5,
        "studentName": "Mariam Mohammad - Grade 10C (2025)",
        "icon": "book",
        "quote": "I really loved how it's interesting and educational at the same time and the drama in it makes me want to continue reading more and more chapters. i recommend it to people who love exciting books and alot of actions and themes. overall I'm really impressed by the book.",
        "status": "approved"
    },
    {
        "id": "static-9",
        "bookTitle": "Of Mice And Men",
        "coverImage": "images/ofmice.jpg",
        "rating": 5,
        "studentName": "Roaa Sherif - Grade 10D (2025)",
        "icon": "book",
        "quote": "It’s about George and Lennie, two guys just hoping that they’ll finally get a place, but Lennie has a disability, so he doesn’t really understand the world, so George watches over him. They kept working, saving, and for once it actually feels close. Then, just like that, fate steps in. “Out of all the words Of Mice And Men, the saddest are, 'it might've been'",
        "status": "approved"
    },
    {
        "id": "static-10",
        "bookTitle": "Harry Potter (series)",
        "coverImage": "images/stone.jpg",
        "rating": 5,
        "studentName": "Rodayna Ahmed - Grade 10C (2025)",
        "icon": "book",
        "quote": "As someone who practically grew up with the Harry Potter books glued to my hands, the series has always played a huge role in my childhood. It was all about magic spells, brooms, mystical creatures, and the idea that an owl could possibly show up at my window with a Hogwarts letter. Reading and rereading these books always entertains me, and I never get bored of them. Every time I open one of these books, it feels like escaping into a place where everything is magical.",
        "status": "approved"
    },
    {
        "id": "static-11",
        "bookTitle": "The Help",
        "coverImage": "images/help.jpg",
        "rating": 4.5,
        "studentName": "Nada Hamdy - Grade 11C",
        "icon": "book",
        "quote": "The Help is a story about two Black maids and a young white woman who writes a book about their lives. It shows how unfair life was in the 1960s and how brave the women were to speak up. As a student, it’s a good book because it’s emotional, easy to follow, and teaches you about kindness, courage, and treating people equally. And finally its an inspiring and meaningful book",
        "status": "approved"
    },
    {
        "id": "static-12",
        "bookTitle": "Prey: Michael Crichton",
        "coverImage": "images/Prey.webp",
        "rating": 5,
        "studentName": "Asem Osama - Grade 11F",
        "icon": "book",
        "quote": "It's Probably the best book I have ever read it's full of plot twists and it's a book that raises awareness about a problem we are facing now which is the terrifyingly fast speed at which ai is evolving even though it's a relatively long book its 100% worth reading and the end was amazing.",
        "status": "approved"
    },
    {
        "id": "static-13",
        "bookTitle": "A History of American Literature",
        "coverImage": "images/american.jpg",
        "rating": 3.5,
        "studentName": "Mehesty Mohamed - Grade 10E",
        "icon": "book",
        "quote": "This book explains how American literature developed from the past to modern times. It talks about important writers, ideas, and movements. The author shows how history and culture influenced the writing. It is easy to understand and helpful for students learning about American literature.",
        "status": "approved"
    },
    {
        "id": "static-14",
        "bookTitle": "Animal Farm",
        "coverImage": "images/animalfarm.jpg",
        "rating": 5,
        "studentName": "Adam Diab (2026)",
        "icon": "book",
        "quote": "basically a bunch of farm animals kick out the humans so they can finally have an equal society, but then the pigs end up taking over and turning into the same tyrants they got rid of, which kind of proves power corrupts no matter who has it. my favorite parts were the actual rebellion against Mr. Jones and how hopeful everyone was in the beginning before things went wrong. the worst part was definitely Boxer getting betrayed and then realizing at the end that nothing actually changed. favorite quote: 'All animals are equal, but some animals are more equal than others.' genuinely one of the best books I've read.",
        "status": "approved"
    },
    {
        "id": "static-15",
        "bookTitle": "Around the World in Eighty Days",
        "coverImage": "images/80days.jpg",
        "rating": 5,
        "studentName": "Hana Mohamed – Grade 11B (2026)",
        "icon": "book",
        "quote": "Jules Verne's Around the World in Eighty Days follows Phileas Fogg, an English gentleman who bets he can circle the globe in eighty days, bringing servant Passepartout for a trip full of one disaster after another, including a detective named Fix convinced Fogg is a criminal. Along the way they rescue a woman named Aouda who joins them, and Fogg wins the bet because he forgot he gained a day traveling east. My favorite parts were rescuing Aouda and that final win. The worst parts were Fix's wrongful arrest and the missed trains and ships. Favorite line: 'Fortune favors the bold.' The best book I've read, a must read.",
        "status": "approved"
    },
    {
        "id": "static-16",
        "bookTitle": "Atomic Habits",
        "coverImage": "images/atomichabits.jpg",
        "rating": 4,
        "studentName": "Hamza Elbishery – Grade 11A (2026)",
        "icon": "book",
        "quote": "Atomic Habits is basically about how tiny changes to your daily routine add up to huge results if you stick with them long enough, and it walks you through building good habits while dropping bad ones. What I liked most was seeing how those small 1% improvements actually compound, and the way it breaks down the habit loop clearly. My only complaint is some sections got a little repetitive and didn't feel super backed by science. Favorite lines: 'Habits are the compound of self improvements,' and 'Every action you take is a vote for the type of person you wish to be.' Solid, practical read for lasting change.",
        "status": "approved"
    },
    {
        "id": "static-17",
        "bookTitle": "The Outsiders",
        "coverImage": "images/theoutsiders.webp",
        "rating": 4,
        "studentName": "Aya Samir – Grade 11A (2026)",
        "icon": "book",
        "quote": "Told from Ponyboy Curtis's point of view, a fourteen year old Greaser from the rough side of town, this book is about the tension between Greasers and rich Socs who get away with everything. My favorite moment was Ponyboy and Johnny running into a burning church to save kids, showing that being brave and good has nothing to do with social class. The worst parts were Johnny getting stabbed, Ponyboy nearly failing school, and the endless Soc vs Greaser drama. Favorite lines: 'Stay gold, Ponyboy. Stay gold,' 'Things are rough all over,' and 'I lie to myself all the time, but I never believe me.' Definitely a must read.",
        "status": "approved"
    },
    {
        "id": "static-18",
        "bookTitle": "Dead Poets Society",
        "coverImage": "images/deadpoetssociety.jpg",
        "rating": 4,
        "studentName": "Reem Sherif – Grade 11A (2026)",
        "icon": "book",
        "quote": "This one follows Mr. Keating, a teacher who pushes his students to 'seize the day' and actually means it. My favorite moments were him introducing Carpe Diem in his very first class, the students secretly bringing back the Dead Poets Society, and the ending where the boys stand on their desks for him. What bothered me was the school's strict rules crushing everyone's freedom, Neil being forced by his dad to quit acting, and Keating getting blamed and fired unfairly. Favorite quotes: 'Carpe diem. Seize the day,' 'Words and ideas can change the world,' and 'Poetry speaks to the human spirit.'",
        "status": "approved"
    },
    {
        "id": "static-19",
        "bookTitle": "The Big Three",
        "coverImage": "images/thebigthree.png",
        "rating": 5,
        "studentName": "Mahmoud Gad – Grade 11C (2026)",
        "icon": "book",
        "quote": "Robert Glazer's The Big Three breaks life into three pillars, your partner, your vocation, and your community, arguing real satisfaction comes when all three line up with your actual values. I loved the sections on the peace of that alignment, the turning point of reclaiming your agency, and the value of a supportive community. The rough parts were the 'Four Horsemen,' terror, bewilderment, frustration, and despair, plus how draining it is to live against your true self or force a career or relationship that doesn't fit. Favorite lines: 'Adversity truly introduces us to ourselves,' and 'It is always my choice.' Best book I've read, easily.",
        "status": "approved"
    },
    {
        "id": "static-20",
        "bookTitle": "The Mountain Is You",
        "coverImage": "images/themountainisyou.webp",
        "rating": 4,
        "studentName": "Menna ElMouafy – Grade 11F (2026)",
        "icon": "book",
        "quote": "Brianna Wiest digs into self-sabotage here, why our fears, habits, and negative thoughts keep getting in the way of our own growth, and why we repeat harmful patterns even when we know better. My favorite takeaways were realizing discipline and self-trust are what actually create change, and that healing yourself matters more than proving anything to other people. My only issue is some ideas repeat a bit too much, though the message still lands. Favorite lines: 'Your new life is going to cost you your old one,' and 'The mountain you are trying to climb is yourself.' Honest and motivating, I'd recommend it.",
        "status": "approved"
    },
    {
        "id": "static-21",
        "bookTitle": "The Alchemist",
        "coverImage": "images/thealchemist.webp",
        "rating": 5,
        "studentName": "Omar Abdo – Grade 11E (2026)",
        "icon": "book",
        "quote": "Santiago is a young shepherd chasing a dream of hidden treasure, and his trip from Spain all the way to Egypt teaches him a lot about courage, patience, and actually following your dreams. My favorite parts were him leaving his old life behind, crossing the desert, and slowly learning to trust his own heart. A few sections dragged a little and some ideas felt kind of confusing. Favorite quote: 'When you want something, all the universe conspires in helping you to achieve it.' Easily the best book I've read, truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-22",
        "bookTitle": "The Little Prince",
        "coverImage": "images/thelittleprince.webp",
        "rating": 5,
        "studentName": "Mostafa – Grade 11 (2026)",
        "icon": "book",
        "quote": "The Little Prince follows a young prince hopping from planet to planet, meeting all these different characters and picking up little lessons about life, love, and people along the way. It's such a simple story but it's packed with meaning underneath. I loved the emotional lessons each character teaches and how easy the language is to follow. My only issue is a couple parts felt confusing and younger readers might miss the deeper message. Favorite quote: 'It is only with the heart that one can see rightly; what is essential is invisible to the eye.' A genuinely beautiful book, highly recommend.",
        "status": "approved"
    },
    {
        "id": "static-23",
        "bookTitle": "Jane Eyre",
        "coverImage": "images/janeeyre.webp",
        "rating": 4,
        "studentName": "Khadiga Ayman – Grade 11 (2026)",
        "icon": "book",
        "quote": "Jane Eyre grows up as an orphan facing hardship after hardship but comes out strong and independent. She suffers through Lowood School but still stands up for herself, and later works as a governess at Thornfield Hall where she falls for Mr. Rochester. My favorite parts were her courage at Lowood, the romance with Rochester, and her choosing independence and self respect over everything else. The hardest parts were her rough childhood and the dark secrets at Thornfield. Favorite lines: 'I am no bird; and no net ensnares me,' and 'I am a free human being with an independent will.' This book made me cry, definitely a must read.",
        "status": "approved"
    },
    {
        "id": "static-24",
        "bookTitle": "The Pursuit of Happyness",
        "coverImage": "images/thepursuitofhappyness.webp",
        "rating": 5,
        "studentName": "Eyad Amr Bahnasi – Grade 11F (2026)",
        "icon": "book",
        "quote": "This is the true story of Chris Gardner, a salesman who becomes homeless while raising his son. With all that hardship he never gives up, and through hard work lands an internship at a brokerage firm and builds a life for them both. My favorite parts were him getting the job, his bond with his son, and his joy when it paid off. The hardest parts were sleeping in a subway bathroom, struggling with rent, and watching his son suffer. Favorite lines: 'Don't ever let somebody tell you you can't do something,' and 'You got a dream, you gotta protect it.' This one made me cry, a must watch.",
        "status": "approved"
    },
    {
        "id": "static-25",
        "bookTitle": "Ego Is the Enemy",
        "coverImage": "images/egoistheenemy.webp",
        "rating": 4,
        "studentName": "Ammar Nassar – Grade 11F (2026)",
        "icon": "book",
        "quote": "Ryan Holiday's Ego Is the Enemy is all about managing your own ego, both with yourself and with everyone around you. Honestly I think every athlete, entrepreneur, leader, or just anyone trying to do something with their life should read it. My favorite part was realizing how to actually deal with high ego coworkers, and there wasn't really a bad moment for me in this one. Favorite quote: 'I don't like work, no man does, but I like what is in the work: the chance to find yourself.' Truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-26",
        "bookTitle": "Address to the Women of America",
        "coverImage": "images/AddresstotheWomenofAmerica.jpg",
        "rating": 5,
        "studentName": "Jana Amr Abdel Razik & Tala Hamed – Grade 11F (2026)",
        "icon": "book",
        "quote": "Gloria Steinem gave this speech in 1971 at the founding of the National Women's Political Caucus, and it's a powerful call for equality. She frames the fight for women's rights not as a small reform but as a full revolution toward a fairer, humanist society free from roles based on sex or race. My favorite moment was hearing her say 'This is no simple reform. It really is a revolution,' and the impact of launching such a major advocacy group. The hardest part was realizing how strict the limits on women were in the 1970s. This speech pushed intersectional revolution forward and still feels relevant today, a must read.",
        "status": "approved"
    },
    {
        "id": "static-27",
        "bookTitle": "Great Expectations",
        "coverImage": "images/greatexpectations.webp",
        "rating": 3,
        "studentName": "Peter Antoun – Grade 11E (2026)",
        "icon": "book",
        "quote": "Pip is an orphan raised by his strict older sister and her kinder husband Joe, and everything changes after he helps an escaped convict and starts visiting Miss Havisham and Estella. Once he receives money from a mystery benefactor he moves to London to become a gentleman, assuming Miss Havisham is behind it. My favorite parts were finding out Magwitch was the real benefactor, Pip realizing who his friends are, and his loyalty to Joe. What I didn't love was Pip treating Joe badly once he got money, and how cruelly Estella treats him. Favorite line: 'I loved her against reason, against promise, against peace.' Best book I've read.",
        "status": "approved"
    },
    {
        "id": "static-28",
        "bookTitle": "Inside Out",
        "coverImage": "images/insideout.webp",
        "rating": 5,
        "studentName": "Nadine Hatem – Grade 11 (2026)",
        "icon": "book",
        "quote": "Inside Out follows Riley, a young girl adjusting to a move to a new city, guided by the five emotions running her mind, Joy, Sadness, Anger, Fear, and Disgust. It's a good lesson in dealing with change and accepting yourself. My favorite moments were Joy realizing how important Sadness is, and Bing Bong's sacrifice near the end. The hardest parts were watching Riley feel lost and unhappy, and saying goodbye to Bing Bong. Favorite line: 'Do you ever look at someone and wonder, what is going on inside their head?' Best animated movie I've seen, super emotional, must watch.",
        "status": "approved"
    },
    {
        "id": "static-29",
        "bookTitle": "I Am Legend",
        "coverImage": "images/iamlegend.webp",
        "rating": 5,
        "studentName": "Jana Mohamed Ahmed – Grade 11F (2026)",
        "icon": "book",
        "quote": "Robert Neville is a U.S. Army virologist who seems to be the last immune person in a post apocalyptic New York after a man made virus turns everyone else into nocturnal mutants called Darkseekers. Alone except for his dog, he spends his days searching for a cure while trying to survive the nights. My favorite parts were his determination to keep hoping, his bond with his dog, and the sacrifice he makes to save humanity. The hardest parts were his isolation and how heavy the loneliness gets. Favorite line: 'Hope is what keeps us alive.' Best book I've read, truly a must watch.",
        "status": "approved"
    },
    {
        "id": "static-30",
        "bookTitle": "Hard Times",
        "coverImage": "images/hardtimes.webp",
        "rating": 3,
        "studentName": "Omar Karim Kamal Ibrahim – Grade 11 (2026)",
        "icon": "book",
        "quote": "Hard Times is Dickens taking aim at Victorian industrialization and the obsession with cold facts over imagination. Set in the grim town of Coketown, it shows what happens when people value material gain over compassion. My favorite parts were Louisa realizing how empty her upbringing left her, Stephen Blackpool holding onto his integrity, and Gradgrind letting go of his rigid worldview. The worst parts were the bleak setting, the harsh treatment of workers, and an ending that didn't feel satisfying. Favorite line: 'Now, what I want is Facts. Teach these boys and girls nothing but Facts.' Heavy read, but powerful, recommended for anyone into social critique.",
        "status": "approved"
    },
    {
        "id": "static-31",
        "bookTitle": "Life of Pi",
        "coverImage": "images/pi.jpg",
        "rating": 5,
        "studentName": "Malak Mohamed Gaser Morad – Grade 11B (2026)",
        "icon": "book",
        "quote": "Life of Pi is about a boy named Pi who survives a shipwreck and ends up stranded on a lifeboat with a Bengal tiger, Richard Parker. Between storms, hunger, and loneliness he learns to survive alongside the tiger, and after 227 days at sea he reaches land and tells two versions of what happened, leaving you to decide which is true. My favorite parts were his life in India, his bond with family and animals, and what he learns about faith. The hardest parts were losing his family and the weight of that grief. Favorite line: 'It is how we understand it, no?' Favorite movie, deeply moving, must watch.",
        "status": "approved"
    },
    {
        "id": "static-32",
        "bookTitle": "Marketing",
        "coverImage": "images/marketing.png",
        "rating": 4,
        "studentName": "Yassin Moataz – Grade 10A (2026)",
        "icon": "book",
        "quote": "Philip Kotler's Marketing lays out marketing as creating value and building relationships with customers that actually last, using the 4Ps, Product, Price, Place, and Promotion, as the foundation for every strategic decision. It also gets into consumer behavior and ethical marketing. My favorite parts were seeing how the 4Ps work together and understanding what drives people's buying decisions. My only complaint is some sections got dense with business jargon. Favorite line: 'Every action you take is a vote for the type of person you wish to become.' Practical and genuinely useful, must read.",
        "status": "approved"
    },
    {
        "id": "static-33",
        "bookTitle": "Meditations",
        "coverImage": "images/meditations.webp",
        "rating": 5,
        "studentName": "Abdelrahman Ziad – Grade 11F (2026)",
        "icon": "book",
        "quote": "Meditations is Marcus Aurelius's private journal written during his military campaigns, full of timeless Stoic philosophy. It's not a polished treatise, just raw personal notes and exercises in self discipline, which makes it feel like philosophy you can actually practice daily. My favorite parts were his honesty, his reflections on nature and the universe, and how he insists self improvement must serve the greater good. The style gets repetitive and fragmented at times, but that's the point since it was never meant to be published. Favorite line: 'You have power over your mind, not outside events. Realize this, and you will find strength.' Profound and intimate, a must read.",
        "status": "approved"
    },
    {
        "id": "static-34",
        "bookTitle": "A Bronx Tale",
        "coverImage": "images/abronxtale.webp",
        "rating": 5,
        "studentName": "Omar Ahmed Atef – Grade 10E (2026)",
        "icon": "book",
        "quote": "A Bronx Tale follows Calogero growing up in the Bronx in the 1960s, torn between his hardworking honest father and Sonny, a powerful gangster who ends up becoming his mentor. As he gets older he has to actually choose between a life of crime and the values his dad taught him. My favorite parts were Sonny teaching him about respect, the biker bar scene, and his bond with his father. The rough parts were the violence, the racial tension, and Sonny's ending. Favorite lines: 'The saddest thing in life is wasted talent,' and 'Now yous can't leave.' Best movie I've ever watched, easily a must watch.",
        "status": "approved"
    },
    {
        "id": "static-35",
        "bookTitle": "The Confidence Code for Teens",
        "coverImage": "images/theconfidencecodeforteens.jpe",
        "rating": 5,
        "studentName": "Tala Hamed – Grade 11F (2026)",
        "icon": "book",
        "quote": "This book argues confidence isn't something you're just born with, it's a skill you build through taking risks, messing up, and trying again. Katty Kay and Claire Shipman really dig into how fear of failure and overthinking hold teenagers back, and how confidence actually grows from small consistent actions. My favorite parts were the honest tone, the focus on progress over perfection, and the reminder that action always comes before confidence. My only complaint is some parts felt a little generic and could've used more personal stories. Favorite lines: 'Confidence is something you build,' and 'Action comes before confidence, not the other way around.' Realistic, empowering, relevant, must read.",
        "status": "approved"
    },
    {
        "id": "static-36",
        "bookTitle": "Surrounded by Psychopaths",
        "coverImage": "images/surroundedbyphsycopaths.webp",
        "rating": 3,
        "studentName": "Hana El Garhy – Grade 11F (2026)",
        "icon": "book",
        "quote": "Thomas Erikson's Surrounded by Psychopaths teaches you how to spot subtle manipulation in everyday interactions so people can't emotionally control you as easily. My favorite parts were learning how manipulators size up your personality first, recognizing subtle guilt tripping, and just feeling stronger once you start setting real boundaries. What got old was the repetitive explanations, the constant stream of manipulative people stories, and advice that sometimes felt kind of obvious. Favorite lines: 'Not everyone who smiles at you has good intentions,' and 'Setting boundaries isn't rude, it's self respect.' Useful lessons overall but felt uneven, I've read better books on this.",
        "status": "approved"
    },
    {
        "id": "static-37",
        "bookTitle": "The Book Thief",
        "coverImage": "images/thebookthief.webp",
        "rating": 4,
        "studentName": "Yusuf Walid – Grade 11B (2026)",
        "icon": "book",
        "quote": "Set in Nazi Germany, The Book Thief follows Liesel Meminger, a young girl who finds comfort stealing and reading books despite the war, hunger, and fear. Through her friendship with Rudy Steiner and Max, a Jewish man her family is hiding, she learns about courage, loss, and how words can hurt or heal. My favorite parts were her first stolen book, her loyalty to Rudy, and Max's hopeful handwritten stories. The hardest parts were the bombing scenes and the deaths of people she loves. Favorite line: 'I have hated the words and I have loved them, and I hope I have made them right.' Emotional and powerful, unforgettable.",
        "status": "approved"
    },
    {
        "id": "static-38",
        "bookTitle": "The Scorpio Races",
        "coverImage": "images/thescorpioraces.webp",
        "rating": 4,
        "studentName": "Nurai Tarek M. Weheba – Grade 11 (2026)",
        "icon": "book",
        "quote": "On the island of Thisby, riders risk their lives every November racing deadly water horses out of the sea. The story follows Sean Kendrick, a returning champion, and Puck Connolly, the first girl to ever enter the race, as Sean chases freedom and Puck fights to keep her family together. My favorite parts were Sean teaching Puck how to connect with a water horse, the tense final race, and the quiet respect between them. The rough parts were a brutal beach attack, the constant hostility toward Puck, and a rushed subplot with her brother. Favorite line: 'I am so very tired of being afraid.' Gripping and atmospheric, must read.",
        "status": "approved"
    },
    {
        "id": "static-39",
        "bookTitle": "The Tell-Tale Heart",
        "coverImage": "images/thetelltaleheart.webp",
        "rating": 5,
        "studentName": "Ahmed Ashraf – Grade 11B (2026)",
        "icon": "book",
        "quote": "This one follows a man haunted by the pale blue eye of the old man he lives with, and driven by fear and obsession he ends up murdering him and hiding the body under the floorboards. When the police show up his guilt builds until he hears a heartbeat getting louder and louder, and finally confesses. My favorite parts were the murder itself, the investigation, and that terrifying heartbeat. The worst parts were dismembering the body and the narrator losing it at the end. Favorite line: 'It grew louder, louder, louder!' Best book I've read, genuinely a must read.",
        "status": "approved"
    },
    {
        "id": "static-40",
        "bookTitle": "It Starts With Us",
        "coverImage": "images/itstartswithus.jpe",
        "rating": 4,
        "studentName": "Maryem Mohamed Gaber – Grade 11D (2026)",
        "icon": "book",
        "quote": "This is the sequel to It Ends With Us, picking up with Lily Bloom's life after her divorce from Ryle as she reconnects with her first love, Atlas Corrigan. Told from both Lily and Atlas's perspectives, it reveals how hard Atlas's childhood was and how deep his feelings for Lily still run. My favorite parts were Lily's courage to break the cycle of abuse, finding love again, and the hopeful new start with Atlas. The hardest parts were the painful memories of her past and facing that trauma. The biggest lesson was that choosing yourself comes first. Emotional, empowering, heartfelt, a must read.",
        "status": "approved"
    },
    {
        "id": "static-41",
        "bookTitle": "Pride and Prejudice",
        "coverImage": "images/prideandprejudice.webp",
        "rating": 5,
        "studentName": "Nouray Mohamed – Grade 11 (2026)",
        "icon": "book",
        "quote": "Jane Austen's classic follows Elizabeth Bennet, sharp and independent, and Mr. Darcy, a wealthy but prideful gentleman, as they clash before slowly falling for each other in early 19th century England. My favorite parts were Elizabeth's wit and confidence, Darcy's growth through real self reflection, and that pivotal letter scene that changes everything between them. The only slow parts were some of the social event descriptions, though they capture the culture of the time well. Favorite line: 'Till this moment I never knew myself.' Timeless and beautifully written, truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-42",
        "bookTitle": "The Secret Garden",
        "coverImage": "images/secretgarden.jpg",
        "rating": 5,
        "studentName": "Hanna Wael – Grade 11C (2026)",
        "icon": "book",
        "quote": "Mary Lennox is a lonely, spoiled girl sent to live with her uncle in Yorkshire after her parents die, and she discovers a hidden garden that transforms her life along with everyone around her. My favorite parts were her finding the key to the garden, Colin taking his first steps, and the garden finally blooming with life. The harder parts were Mary's neglected childhood and Colin's sadness and anger from being sick so long. Favorite line: 'Where you tend a rose, my lad, a thistle cannot grow.' Best book I've read, truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-43",
        "bookTitle": "The Lottery",
        "coverImage": "images/thelottery.webp",
        "rating": 4,
        "studentName": "Yousef Osama – Grade 11A (2026)",
        "icon": "book",
        "quote": "This chilling short story follows a village that blindly keeps up an old tradition every single year, and it all seems pretty normal until the shocking ending reveals just how cruel following tradition without question can be. My favorite part was that twist at the very end, it really makes you sit and think about human behavior. The worst part was obviously the brutal outcome of the lottery itself. Favorite line: 'Lottery in June, corn be heavy soon.' Thought provoking and honestly unsettling, truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-44",
        "bookTitle": "Ratatouille",
        "coverImage": "images/ratatoiulle.webp",
        "rating": 4,
        "studentName": "Loujy Elsalmly – Grade 11E (2026)",
        "icon": "book",
        "quote": "Ratatouille follows Remy, a rat who dreams of becoming a chef in Paris despite everyone's fear of rats, and he forms an unlikely partnership with Linguini, a young kitchen worker, proving talent can come from anywhere. My favorite parts were Remy secretly cooking in the restaurant, the final dish served to the food critic, and Anton Ego's childhood memory that changes his review. The harder parts were Remy's separation from his family and the tension when his secret almost got out. Favorite line: 'Not everyone can become a great artist, but a great artist can come from anywhere.' Inspiring and heartfelt, a must watch.",
        "status": "approved"
    },
    {
        "id": "static-45",
        "bookTitle": "The Ron Clark Story",
        "coverImage": "images/theronclarkstory.webp",
        "rating": 5,
        "studentName": "Zeyad – Grade 11 (2026)",
        "icon": "book",
        "quote": "This 2006 biographical drama is based on the real life of Ron Clark, a teacher who leaves a comfortable job in North Carolina to teach unmotivated, disruptive students in Harlem. He wins them over with patience, creativity, and empathy, from songs and chants to visiting their homes. My favorite parts were his creative teaching methods, his refusal to give up on any student, and the class winning a national academic competition. A few scenes felt overly dramatic, but they still landed the emotional point. Favorite line: 'I believe that if someone tells you that you can do something, you will.' Realistic and deeply motivating, must watch.",
        "status": "approved"
    },
    {
        "id": "static-46",
        "bookTitle": "Harriet Tubman: Conductor on the Underground Railroad",
        "coverImage": "images/HarrietTubmanConductorontheUndergroundRailroad.jpe",
        "rating": 5,
        "studentName": "Malak Karim – Grade 8 (2026)",
        "icon": "book",
        "quote": "This book tells the true story of Harriet Tubman, born into slavery in the early 1820s, who despite a severe childhood injury escaped to freedom and became a conductor on the Underground Railroad, risking her life to lead others out. She later worked as a scout, spy, and nurse for the Union Army during the Civil War. My favorite parts were her escape, her courage helping others, and how her legacy is remembered today. The hardest parts were her injury and the cruelty of slavery. Favorite line: 'I never ran my train off the track, and I never lost a passenger.' Best book I've read, truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-47",
        "bookTitle": "Little Women",
        "coverImage": "images/littlewomen.jpeg",
        "rating": 5,
        "studentName": "Hamza Mohamed – Grade 8 (2026)",
        "icon": "book",
        "quote": "Little Women follows the four March sisters, Meg, Jo, Beth, and Amy, growing up in New England during the Civil War while their father is away fighting. Guided by their mother, each learns kindness, patience, and hard work while chasing her own dreams. My favorite parts were the sisters helping poorer families despite having little themselves, Jo pursuing her dream of becoming a writer, and her friendship with Laurie. The hardest parts were Beth's illness and the emotional weight of that storyline. Favorite line: 'I am not afraid of storms, for I am learning how to sail my ship.' Best book I've read, truly a must read.",
        "status": "approved"
    },
    {
        "id": "static-48",
        "bookTitle": "Great Expectations",
        "coverImage": "images/greatexpectations.webp",
        "rating": 4,
        "studentName": "Sarah Amr - Grade 11D (2026)",
        "icon": "book",
        "quote": "Great Expecatations by Charles Dickens is a novel about a poor orphan named Pip who unexpectedly gains wealth and hopes to become a gentleman only to learn that true worth comes from loyalty, love, and moral growth rather than social status. The best parts are when Pip helps the escaped convict Magwitch and when he learns the truth about his benefactor. Favorite line: \"Suffering has been stronger than all other teachings.\" It's a must read.",
        "status": "approved"
    },
    {
        "id": "static-49",
        "bookTitle": "The Dark Is Rising",
        "coverImage": "images/thedarkisrising.webp",
        "rating": 5,
        "studentName": "Karma Ahmed – Grade 8 (2026)",
        "icon": "book",
        "quote": "Will Stanton discovers on his 11th birthday that he's the last of the Old Ones, immortal guardians of the Light, and has to travel through time gathering six magical Signs, Iron, Bronze, Wood, Stone, Fire, and Water, before the Dark can plunge the world into endless winter. My favorite parts were the magical, snowy English countryside and the moment all six Signs finally come together. The scarier parts were the threat of being hunted by the Rider, Will's isolation from his family, and the eerie pressure over the whole village. Favorite line: 'Fear is a ghost, Will Stanton. It is not a thing.' Haunting and unforgettable.",
        "status": "approved"
    },
    {
        "id": "static-50",
        "bookTitle": "The Pursuit of Happyness",
        "coverImage": "images/images.jpg",
        "rating": 5,
        "studentName": "Kenzy Hossam – Grade 11D (2026)",
        "icon": "book",
        "quote": "A touching story of Chris Gardner, a struggling salesman who never gives up on his dream of a better life for his son. I think the best moments are Chris getting the job and all the father-son bonding. My favorite quote is \"Don't ever let somebody tell you you can't do something. Not even me.\"",
        "status": "approved"
    },
    {
        "id": "static-51",
        "bookTitle": "Roll of Thunder, Hear My Cry",
        "coverImage": "images/rollofthunderhearmycry.webp",
        "rating": 4,
        "studentName": "Miza Adel – Grade 8 (2026)",
        "icon": "book",
        "quote": "Set in 1930s Mississippi, this follows the Logan family fighting for their land against systemic racism, seen through Cassie Logan as she loses her innocence witnessing the harsh realities of the Jim Crow South. It builds to Papa setting fire to the cotton fields to save T.J. from a lynch mob, showing resilience and courage. My favorite part was the sacrifice Papa makes for T.J. The hardest parts were the Berry family's burning and Cassie's encounter in Strawberry. Favorite line: 'All that belongs to you, as long as you live, you look even at the sky and know that you are somebody.' Emotional and moving, a must read.",
        "status": "approved"
    },
    {
        "id": "static-52",
        "bookTitle": "Tale of Two Cities",
        "coverImage": "images/twocities.jpg",
        "rating": 5,
        "studentName": "Mayar Hany – Grade 11D (2025)",
        "icon": "book",
        "quote": "Tale of Two Cities by Charles Dickens tells the story of love, sacrifice, and redemption during the French Revolution. It follows Charles Darnay, who flees France to escape persecution, and Sydney Carton, a disillusioned lawyer who finds purpose through selfless sacrifice. The novel explores themes of justice, revenge, and resurrection against the backdrop of social upheaval in London and Paris. Why it’s unique: It’s set during the French Revolution and mixes history with unforgettable characters, showing themes like love, sacrifice, and redemption. What I like: The characters are deep, the story is emotional, and it teaches about courage and human nature. What I don’t like: Some parts are slow with long descriptions, and the old-fashioned language can be tricky. Favorite part: Sydney Carton’s sacrifice at the guillotine—it’s heartbreaking but inspiring. Why I picked it: I love stories with history, adventure, and strong moral lessons.",
        "status": "approved"
    },
    {
        "id": "static-53",
        "bookTitle": "The Alchemist",
        "coverImage": "images/thealchemist.webp",
        "rating": 4,
        "studentName": "Logine Yousef – Grade 11 (2025)",
        "icon": "book",
        "quote": "The Alchemist tells the story of a young shepherd named Santiago who dreams of discovering a hidden treasure near the pyramids of Egypt. Encouraged by a recurring dream and a wise king named Melchizedek, Santiago decides to leave his comfortable life in Spain and follow his dream. During his journey, Santiago faces many challenges, including losing his money, working at a crystal shop, and traveling across the desert. Along the way, he meets different people who teach him valuable lessons about patience, faith, and listening to his heart. He also learns about the concept of the “Personal Legend,” which represents one’s true purpose in life. In the end, Santiago realizes that the real treasure is not just gold, but the wisdom and self-discovery he gains throughout his journey. The story teaches readers that following their dreams leads to personal growth and fulfillment When Santiago meets King Melchizedek and learns about the “Personal Legend” When he decides not to give up after losing his money When he understands that the true treasure was within himself When he feels lost and close to giving up his dream When Santiago is robbed when he first arrives in Africa “When you want something, all the universe conspires in helping you to achieve it.” “It’s the possibility of having a dream come true that makes life interesting.”",
        "status": "approved"
    },
    {
        "id": "static-54",
        "bookTitle": "The Silent Patient",
        "coverImage": "images/thesilent.webp",
        "rating": 4,
        "studentName": "Rahma Bassem – Grade 11A (2025)",
        "icon": "book",
        "quote": "The Silent Patient by Alex Michaelides is a psychological thriller that revolves around mystery, trauma, and the hidden truths of the human mind. The novel begins with a shocking crime: Alicia Berenson, a talented and well-known painter, murders her husband, Gabriel Berenson, by shooting him multiple times. After the incident, Alicia completely stops speaking and never explains her actions. Her silence turns her into a disturbing mystery and leads to her placement in a psychiatric institution. Years later, Theo Faber, a psychotherapist with a strong interest in criminal psychology, becomes fascinated by Alicia’s case. He believes that understanding her silence is the key to uncovering the truth behind the murder. Determined to help her and satisfy his own curiosity, Theo secures a position at the mental health facility where Alicia is being held. As Theo works with Alicia, the story explores her past through therapy sessions and personal diary entries written before the crime. These entries reveal Alicia’s emotional struggles, her troubled childhood, and her growing sense of fear and paranoia within her marriage. At the same time, Theo’s personal life and mental state begin to show cracks, suggesting that he, too, is affected by unresolved trauma. The novel slowly builds tension as secrets emerge and characters reveal their true selves. In a shocking twist near the end, the truth about the murder is revealed, completely changing the reader’s perception of both Alicia and Theo. The ending explains Alicia’s silence and highlights how guilt, manipulation, and psychological damage can drive people to extreme actions. Overall, The Silent Patient is a suspenseful and intense novel that keeps readers questioning reality until the final pages.",
        "status": "approved"
    },
    {
        "id": "static-55",
        "bookTitle": "The Alchemist",
        "coverImage": "images/thealchemist.webp",
        "rating": 4,
        "studentName": "Ahmed Tork (2025)",
        "icon": "book",
        "quote": "The Alchemist tells the story of Santiago, a young shepherd who follows his dream of finding a hidden treasure near the Egyptian pyramids. During his journey, he meets different people who teach him important lessons about life, courage, and faith. The story focuses on self-discovery and shows that the journey is often more important than the destination. Main Themes: Following dreams, self-discovery, faith and perseverance, courage and destiny. What Makes the Book Unique: The book combines a simple story with deep life lessons. It inspires readers to believe in themselves and shows how dreams can guide us toward our purpose. Personal Opinion & Reflection: What I liked: The book is inspiring and motivational. What I disliked: Some parts were slow. Favorite lesson: Fear should not stop us from chasing our dreams. Why I chose this book: It gives hope and confidence. Important Quote & Recommendation: “When you want something, all the universe conspires in helping you to achieve it.” Recommendation: This book is suitable for teenagers and students looking for motivation and life lessons.",
        "status": "approved"
    },
    {
        "id": "static-56",
        "bookTitle": "The Alchemist",
        "coverImage": "images/thealchemist.webp",
        "rating": 4,
        "studentName": "Malak Ahmed – Grade 11D (2025)",
        "icon": "book",
        "quote": "The Alchemist is a novel written by Paulo Coelho that tells the story of a young shepherd named Santiago who lives in Spain. Santiago enjoys his simple life with his sheep, but he always feels that there is something more waiting for him. He often thinks about traveling and discovering the world. One night, he starts having the same dream many times about a treasure hidden near the pyramids in Egypt. This dream makes him confused at first, but later it becomes the reason he decides to change his life. Santiago meets an old man named Melchizedek, who tells him about the idea of a “Personal Legend,” which means a person’s true dream or purpose in life. The old man explains that many people give up on their dreams because of fear, comfort, or doubt. After this conversation, Santiago feels motivated and decides to sell his sheep and follow his dream, even though he feels scared and unsure about what will happen next. When Santiago travels to Africa, his journey does not go as planned. He is robbed as soon as he arrives and loses all his money. This moment makes him feel lonely and disappointed, and he even thinks about giving up and going back home. However, he decides to stay strong and look for a job instead of quitting. He starts working at a crystal shop, where he learns important lessons about patience, responsibility, and hard work. Over time, Santiago helps the shop become more successful, which makes him believe in himself again. After leaving the crystal shop, Santiago continues his journey across the desert. During this part of the story, he faces fear, danger, and uncertainty. He meets an Englishman who is searching for knowledge and later meets the Alchemist, a wise man who changes the way Santiago thinks. The Alchemist teaches him to listen to his heart, trust the signs around him, and not allow fear to control his decisions. As Santiago gets closer to the pyramids, he becomes more confident and mature. When he finally reaches them, he is surprised to learn that the treasure is not there. Instead, he discovers that the real treasure is buried back in Spain, near the place where his journey began. Santiago realizes that the journey itself helped him grow, learn, and understand himself better. In the end, the story shows that dreams are important and that the path to achieving them teaches valuable life lessons. Santiago’s journey proves that believing in yourself and following your dreams can change your life completely. Best Moments: • Santiago deciding to follow his dream. • Santiago working at the crystal shop. • Santiago meeting the Alchemist. Worst Moments: • Santiago getting robbed in Africa. • The desert journey was long and boring. • Santiago feeling afraid and confused. Favorite Quotes: • “When you want something, the universe helps you.” • “Fear is the biggest enemy of dreams.” • “Follow your heart.” • “Your treasure is where your heart is.”",
        "status": "approved"
    },
    {
        "id": "static-57",
        "bookTitle": "The Alchemist",
        "coverImage": "images/thealchemist.webp",
        "rating": 4,
        "studentName": "Mazen Islam - Grade 11C (2025)",
        "icon": "book",
        "quote": "The Alchemist is a novel about a young shepherd named Santiago who has a dream about finding a treasure near the pyramids of Egypt. He leaves his home in Spain and travels to many places. During his journey, he meets different people and faces many challenges. In the end, Santiago learns important lessons about following his dreams and believing in himself. Best Moments: Santiago deciding to follow his dream. Meeting new people during his journey. Worst Moments: When he loses his money. When he feels afraid. Favourite Quotes: \"When you want something, all the universe conspires in helping you to achieve it.\" \"It's the possibility of having a dream come true that makes life interesting.\" \"People learn, early in their lives, what is their reason for being.\" \"There is only one thing that makes a dream impossible to achieve: the fear of failure.\" I liked this book because it is interesting and inspiring. It teaches us not to give up on our dreams. I recommend this book to students of my age.",
        "status": "approved"
    },
    {
        "id": "static-58",
        "bookTitle": "The Little Prince",
        "coverImage": "images/thelittleprince.webp",
        "rating": 5,
        "studentName": "Remas Mahrous – Grade 11 (2025)",
        "icon": "book",
        "quote": "A young prince travels to different planets. He meets many characters and learns important life lessons. The story focuses on love, friendship, and responsibility. My Feelings About This Book: Best book I've ever read. A must-read for everyone. The story is emotional and touching. Best Moments: Meeting the fox and learning about true friendship. The special bond between the prince and his rose. Worst / Saddest Moments: When the Little Prince decides to leave the pilot. Saying goodbye at the end of the story. Favourite Quotes: “It is only with the heart that one can see rightly.” “You become responsible, forever, for what you have tamed.”",
        "status": "approved"
    },
    {
        "id": "static-59",
        "bookTitle": "The Little Prince",
        "coverImage": "images/thelittleprince.webp",
        "rating": 5,
        "studentName": "Rahaf Wael – Grade 11C (2025)",
        "icon": "book",
        "quote": "The Little Prince is a famous novel written by the French author Antoine de Saint-Exupéry. It is a short story, but it has deep meanings and important life lessons. Summary: The story is about a young prince who travels from his small planet to different planets in space. During his journey, he meets many strange adults, such as a king, a businessman, and a geographer. Each character represents a problem in human behavior. When the Little Prince arrives on Earth, he meets a fox who teaches him the true meaning of friendship and love. Themes: The main themes of the book are friendship, love, responsibility, and seeing with the heart instead of the eyes. One of the most famous messages in the book is that “what is essential is invisible to the eye.” Opinion: I like this book because it is simple to read but very meaningful. It teaches important lessons about life, relationships, and how adults sometimes forget what truly matters. Both children and adults can enjoy this book. Recommendations: I strongly recommend The Little Prince to students because it is short, easy to understand, and full of valuable lessons.",
        "status": "approved"
    },
    {
        "id": "static-60",
        "bookTitle": "To Kill a Mockingbird",
        "coverImage": "images/mockingbird.jpg",
        "rating": 5,
        "studentName": "Shaza Hussam – Grade 11C (2025)",
        "icon": "book",
        "quote": "To Kill a Mockingbird tells the story of Scout Finch, a young girl in 1930s Alabama. Scout and her brother Jem learn about morality, justice, and empathy as their father, Atticus Finch, defends Tom Robinson, a Black man falsely accused of raping a white woman. The novel explores racism, prejudice, and courage, showing the importance of standing up for what is right. Best Moments: Atticus defending Tom Robinson in court. Meeting Boo Radley and realizing he is kind. Lessons Scout learns about empathy and understanding others. Worst Moments: The unfair trial of Tom Robinson. The death of Tom Robinson. Witnessing townspeople's prejudice and hatred. Favourite Quotes: \"You never really understand a person until you consider things from his point of view.\" \"The one thing that doesn't abide by majority rule is a person's conscience.\" \"People generally see what they look for, and hear what they listen for.\" \"Real courage is when you know you're licked before you begin, but you begin anyway and see it through no matter what.\"",
        "status": "approved"
    },
    {
        "id": "static-61",
        "bookTitle": "Interstellar",
        "coverImage": "images/interestellar.jpg",
        "rating": 5,
        "studentName": "Yaseen Tarek – Grade 11 (2025)",
        "icon": "book",
        "quote": "Interstellar is a science-fiction movie set in a future where Earth is slowly becoming uninhabitable due to dust storms and lack food food. Cooper, a former NASA pilot, joins a space mission to find a new planet for humanity by traveling through a wormhole near Saturn. As he journeys through space, time passes differently, creating emotional and painful separations between him and his family. The movie explores survival, sacrifice, love, time, and humanity's hope for the future. Best Moments: Cooper watching years of messages from his children. The docking scene with intense music and tension. Cooper falling into the black hole to save humanity. Worst Moments: Emotional pain caused by time passing on Earth. Dr. Mann's betrayal. Cooper missing his children growing up. Favourite Quotes: \"Love is the one thing we're capable of perceiving that transcends dimensions of time and space.\" \"Do not go gentle into that good night.\" \"We used to look up at the sky and wonder at our place in the stars.\"",
        "status": "approved"
    },
    {
        "id": "static-62",
        "bookTitle": "It Starts With Us",
        "coverImage": "images/startswithus.webp",
        "rating": 5,
        "studentName": "Maryam Mohamed Gaber – Grade 11D (2025)",
        "icon": "book",
        "quote": "It Starts with Us continues Lily Bloom's story after leaving an abusive relationship. The novel focuses on healing, motherhood, and rebuilding love with Atlas Corrigan. It shows that real love should be safe, respectful, and supportive. Best Moments: Lily reconnecting with Atlas. Lily choosing a healthy future. Atlas standing up for Lily. Worst Moments: Ryle's anger and how it affects Lily. Lily's emotional struggle with her past. Favourite Quotes: \"You can stop swimming now, Lily. We finally reached the shore.\" \"You are not bad for wanting good things for yourself.",
        "status": "approved"
    },
    {
        "id": "static-63",
        "bookTitle": "The Road Not Taken",
        "coverImage": "images/theroadnottaken.webp",
        "rating": 5,
        "studentName": "Omar Alaa – Grade 8 (2026)",
        "icon": "book",
        "quote": "Robert Frost's classic poem is about a traveler who reaches a fork in a yellow wood and has to choose between two paths, eventually picking the one 'less traveled by,' knowing it will shape his life forever. My favorite part was him pausing to reflect before making that bold choice, and realizing later how much that decision mattered. The hardest part was the sadness of knowing he could never go back and try the other path. Favorite line: 'And that has made all the difference.' Timeless and deeply meaningful, a must read.",
        "status": "approved"
    }
];
