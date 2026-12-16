// Each line carries the expression that gives it its timing.
export type Mood =
  | "happy"
  | "curious"
  | "sly"
  | "sleepy"
  | "shocked"
  | "cool"
  | "shy"
  | "thinking"
  | "suspicious"
  | "excited"
  | "annoyed"
  | "proud"
  | "nervous"
  | "sad"
  | "confused"
  | "laughing"
  | "focused"
  | "dizzy"
  | "innocent"
  | "bored";
export type Line = readonly [Mood, string];

export const dialogue = {
  about: [
    ["sly", "That’s the other King. He handles the deadlines."],
    [
      "proud",
      "Michael’s from Imo. This little corner of the web was built in Lagos.",
    ],
    [
      "curious",
      "Want a peek at his notebook? Try the page about two blue ticks.",
    ],
    ["laughing", "He built a physics test and then had to sit it himself."],
    ["happy", "Ask him about the teacher whose notes became Richmirabel."],
    ["focused", "Michael builds the screen and the API behind it."],
    ["thinking", "He uses TypeScript up front and Python behind the scenes."],
    [
      "innocent",
      "I keep his place in the notebook. Pixel keeps sitting on it.",
    ],
    [
      "excited",
      "Open ‘Right now’ in the notebook. There’s a house key involved.",
    ],
    ["cool", "Client work, physics and code. I take care of the dancing."],
  ],
  gallery: [
    ["curious", "What would you check before renting a room? Try Fanecto."],
    ["sly", "Every project has a crown. You know what to do."],
    ["focused", "Short on time? Quick view puts all six in a list."],
    ["happy", "Try a sketch here, then open the title for the full story."],
    ["excited", "You can actually paint the Modeals wall. I’ve checked."],
    ["cool", "Two fashion projects. I’m still wearing the same hoodie."],
    [
      "thinking",
      "Richmirabel has one physics question for you. No timer, I promise.",
    ],
    ["curious", "Which project caught your eye?"],
    ["proud", "I helped test the buttons."],
    ["focused", "Check the little details."],
    ["excited", "Try collecting the crowns!"],
    ["shy", "That’s me in the Dameen demo. Leave me a reply."],
  ],
  fanTour: [
    ["curious", "Would you take this studio? Check the inspection first."],
    [
      "focused",
      "The neighbourhood is public. The exact address goes to the inspector.",
    ],
    ["sly", "My first question would be ‘Are cats allowed?’"],
    ["thinking", "A photo can’t tell you if the taps work."],
    [
      "proud",
      "Michael connected the listings to the API and added inspection reports.",
    ],
    ["happy", "Students can compare inspectors before agreeing a fee."],
    [
      "innocent",
      "This one’s still in testing. The little house here is a demo.",
    ],
    ["excited", "Follow the pin from the listing to the report."],
  ],
  richTour: [
    ["curious", "Twelve metres in three seconds. How fast did we go?"],
    ["happy", "This one started with a teacher’s handwritten physics notes."],
    ["nervous", "180 questions in a practice paper. Let’s start with one."],
    [
      "focused",
      "Teachers check the questions before students get to see them.",
    ],
    ["thinking", "English gets 60 questions. Each elective gets 40."],
    [
      "excited",
      "A student workspace and a teacher dashboard. I’d like a desk too.",
    ],
    ["sly", "Try the speed question. I’ll keep my eyes on my own paper."],
    [
      "proud",
      "Michael built this for science students preparing for WAEC and JAMB.",
    ],
  ],
  dameTour: [
    [
      "curious",
      "Ever lost your place when a new message came in? Michael worked on that.",
    ],
    ["happy", "Try replying to the tiny version of me."],
    ["focused", "One grey tick means sent. Two blue ticks mean seen."],
    [
      "thinking",
      "Dameen belongs to Feranmi. Michael contributes to chat and comments.",
    ],
    ["sly", "Go on, press the heart. I’ll act surprised."],
    ["proud", "Michael added a shortcut back to the latest chat message."],
    [
      "excited",
      "Scroll down for the actual pull requests behind those details.",
    ],
    [
      "innocent",
      "That little chat stays in this demo. Pixel won’t get a notification.",
    ],
  ],
  teffach: [
    ["cool", "A burgundy tie with this hoodie? Hear me out."],
    ["curious", "Try all three colours. Which one would you wear?"],
    [
      "focused",
      "The photos came in different shapes. Keeping the fabric visible took work.",
    ],
    ["proud", "Michael built a showroom for ties, socks and branded clothing."],
    ["thinking", "When the product’s this small, every stripe matters."],
    ["sly", "Apparently a tie can be the star of an entire website."],
    ["happy", "From the collection to an enquiry, the path is short."],
    ["shy", "I’ve been practising the knot. It keeps coming out as a bow."],
  ],
  atelier: [
    ["curious", "What if a website turned pages like a printed lookbook?"],
    ["happy", "Big photographs, a few words, then room for the next piece."],
    [
      "focused",
      "Michael changed the order of images and text for small screens.",
    ],
    ["cool", "Try the jackets. I’m taking notes for my next outfit."],
    [
      "proud",
      "The label’s story, collection and enquiries all have a place here.",
    ],
    ["thinking", "A two-page spread has to feel right on a phone too."],
    ["sly", "I’m available for the next runway show. Tiny sizes only."],
    ["excited", "Use the arrows to turn the page. I like the last look."],
  ],
  modeals: [
    ["excited", "Grab the slider. You’re in charge of the paint."],
    ["sly", "No ladders required. A relief at my height."],
    [
      "focused",
      "Michael split painting, decoration and renovation into separate services.",
    ],
    ["curious", "Would you hand over your keys before seeing a finished job?"],
    [
      "happy",
      "You can go from a finished room to a quote request on your phone.",
    ],
    ["thinking", "That wall gives me ideas for my own room."],
    [
      "proud",
      "The site puts examples of the team’s work beside their services.",
    ],
    ["innocent", "Any paw prints in the wet paint are purely decorative."],
  ],
  playground: [
    ["sly", "You take X. I’ll bring my pencil."],
    ["excited", "Six project crowns unlock my gold hoodie."],
    ["happy", "Draw a tiny icon in Pixel Studio and take it home."],
    ["cool", "The photo booth lets you keep a sticker of me."],
    ["curious", "How many pairs can you remember at once?"],
    ["innocent", "I’ve never lost a game. Please ignore the scoreboard."],
    ["proud", "Your passport keeps track of what you find on this browser."],
    ["thinking", "Should I keep the glasses? Try them on me in the booth."],
    ["sly", "Fancy a quick match?"],
    ["cool", "Meet me on the grid."],
    ["thinking", "What should we draw?"],
    ["excited", "Let’s try a new outfit!"],
  ],
  postcard: [
    ["sly", "I’m Michael’s smallest reference. Ask me anything."],
    ["proud", "I’d hire Michael. He gave me a whole room."],
    ["excited", "Is this a project brief? I’ll get my bow tie."],
    ["innocent", "I told Michael I’d handle recruitment."],
    ["happy", "A simple hello works too."],
    ["curious", "What are you building, and who’s it for? Start there."],
    ["focused", "A deadline in mind? That’s useful to include."],
    ["sly", "I’ll leave the actual reply to Michael."],
    ["proud", "Your note goes straight to Michael’s private inbox."],
    ["thinking", "One thing you’d like to fix is enough to start."],
    ["excited", "There’s a WhatsApp shortcut here too."],
    ["shy", "You can mention me. Just leave out the dancing."],
  ],
  guestWall: [
    ["curious", "Which bit would you show a friend?"],
    ["happy", "A nickname and a sticker make a lovely little signature."],
    ["focused", "Michael checks every note before it goes on the wall."],
    ["sly", "Be honest. Did Pixel steal the show?"],
    ["thinking", "A favourite detail makes a great note."],
    ["proud", "Keep private details off the wall. It’s open to everyone."],
    ["excited", "If we played X and O, you can put the score in writing."],
    ["innocent", "Pixel would sign with a paw print. I’d pick a crown."],
  ],
  inspected: [
    ["focused", "Access confirmed. Now let’s check the report."],
    ["curious", "Who’s visiting the property? Here’s your inspector."],
    ["happy", "That’s the visit arranged. Ready to look inside?"],
  ],
  report: [
    ["proud", "Water, power and access. There’s the checklist."],
    ["focused", "That’s what the inspector checked on this visit."],
    ["happy", "Now you’ve got more to go on than a picture."],
  ],
  correct: [
    ["excited", "Exactly! Four metres every second."],
    ["proud", "Four it is. I’ll put the calculator away."],
    ["happy", "Full marks. Fancy a job teaching Pixel?"],
  ],
  retry: [
    ["thinking", "How far in just one of those three seconds?"],
    ["curious", "Try sharing twelve metres across three seconds."],
    ["focused", "Distance over time. Give it another go."],
  ],
  liked: [
    ["shy", "Oh! A little purple heart for me?"],
    ["happy", "One like. I’m telling Pixel."],
    ["innocent", "I promised I’d act surprised!"],
  ],
  replied: [
    ["happy", "There’s your reply, right under my question."],
    ["proud", "Look at us, having a whole conversation."],
    ["sly", "Only we can see that one here."],
  ],
  tieLook: [
    ["thinking", "Would you match the socks or let them clash?"],
    ["proud", "Those diagonal stripes have won me over."],
    ["cool", "That one could work with my crown."],
    ["curious", "Is this the one, or should we keep looking?"],
  ],
  jacketLook: [
    ["cool", "I can picture this with the sleeves rolled up."],
    ["excited", "Now we’re ready for the runway."],
    ["curious", "Keep this look or turn another page?"],
    ["sly", "Do you think that pocket would fit Pixel?"],
  ],
  painted: [
    ["laughing", "Pixel, don’t lean on that wall yet."],
    ["excited", "A whole new room with one roller."],
    ["sly", "Let’s call that the first coat."],
  ],
  stroll: [
    ["happy", "Coming over!"],
    ["curious", "Over here?"],
    ["focused", "Watch the pencil. I’m on my way."],
    ["sly", "You’re giving me a tour of my own room."],
    ["excited", "Race you there!"],
    ["cool", "Good spot. I can see the whole room."],
  ],
  welcome: [
    ["happy", "Welcome! I’m Little King."],
    ["proud", "I’m Little King. Welcome in!"],
    ["excited", "Welcome! Little King here."],
    ["shy", "Hi, I’m Little King. Welcome!"],
    ["cool", "Welcome! I’m Little King, your guide."],
  ],
  introduce: [
    ["proud", "Michael built this place. I’ll show you around."],
    ["happy", "This is Michael’s portfolio. I’m your guide."],
    ["sly", "Michael writes the code. I test the buttons."],
    ["excited", "Michael builds apps in Lagos. Want a tour?"],
    ["curious", "Want to see what Michael’s been building?"],
  ],
  cap: [
    ["cool", "The crown’s on my cap. Look closely."],
    ["sly", "I call this casual royalty."],
    ["proud", "A little shade for a Lagos afternoon."],
    ["excited", "Now I’m ready for the team photo."],
  ],
  beanie: [
    ["happy", "It’s like a hug for my head."],
    ["laughing", "The pom-pom has its own dance moves."],
    ["innocent", "No one has to know about my hair."],
    ["shy", "Is it too warm in Lagos for this?"],
  ],
  headphones: [
    ["focused", "These are my coding headphones."],
    ["sly", "I can still hear the snack cupboard."],
    ["cool", "My playlist is mostly keyboard clicks."],
    ["laughing", "Pixel thinks these are extra ears."],
  ],
  royal: [
    ["proud", "Back in office."],
    ["happy", "Ah, there’s my crown."],
    ["suspicious", "Has Pixel been wearing this again?"],
    ["cool", "A perfect fit, as usual."],
  ],
  noHat: [
    ["shy", "How’s my hair?"],
    ["curious", "Do I look shorter now?"],
    ["happy", "Finally, a breeze!"],
  ],
  scarf: [
    ["sleepy", "Emergency nap blanket."],
    ["happy", "A little green goes a long way."],
    ["suspicious", "Pixel, that fringe is off limits."],
    ["proud", "I tied it myself. Eventually."],
  ],
  bow: [
    ["excited", "Is Michael taking me to an interview?"],
    ["proud", "Ready to meet the client."],
    ["cool", "A tiny nod to TEFFACH."],
    ["shy", "Is my bow straight?"],
  ],
  star: [
    ["excited", "My very own shooting star!"],
    ["proud", "Employee of the month. Again."],
    ["innocent", "I awarded this to myself."],
    ["happy", "A little sunshine on my hoodie."],
  ],
  trainers: [
    ["excited", "Race you to the window!"],
    ["cool", "New shoes. Same dance moves."],
    ["sly", "Now you’ll have to catch me."],
    ["happy", "The red ones! Good choice."],
  ],
  simplify: [
    ["cool", "Keeping it simple."],
    ["happy", "A bit more room to move."],
    ["thinking", "What should we try next?"],
    ["proud", "The hoodie can take it from here."],
  ],
  blueLook: [
    ["happy", "Back to my favourite blue."],
    ["proud", "That’s my signature colour."],
    ["sly", "Matches Michael’s name on the homepage."],
  ],
  plumLook: [
    ["shy", "Plum suits me, right?"],
    ["happy", "This one makes the gold pop."],
    ["cool", "Plum for the premiere."],
  ],
  greenLook: [
    ["happy", "I match the plant in my room."],
    ["sly", "Perfect camouflage for the garden."],
    ["proud", "Green gets my vote."],
  ],
  orangeLook: [
    ["excited", "Sunset in Lagos!"],
    ["laughing", "Pixel thinks I’m a tangerine."],
    ["happy", "A little burst of orange."],
  ],
  goldLook: [
    ["proud", "Six crowns. You earned this one."],
    ["excited", "The golden hoodie! We did it!"],
    ["cool", "That’s the full passport look."],
  ],
  lilacLook: [
    ["happy", "Lilac feels like Sunday morning."],
    ["shy", "Soft purple. I like it."],
    ["cool", "Straight out of a pastel sketchbook."],
  ],
  midnightLook: [
    ["focused", "Night shift uniform."],
    ["sly", "Perfect for sneaking past Pixel."],
    ["cool", "Midnight, even at noon."],
  ],
  cherryLook: [
    ["excited", "Cherry red! You can’t miss me."],
    ["proud", "Red carpet ready."],
    ["sly", "I’m the cherry on top."],
  ],
  shuffleLook: [
    ["shocked", "Oh! I didn’t see this coming."],
    ["sly", "Did Pixel pick this one?"],
    ["excited", "Where’s the runway?"],
    ["thinking", "Let me get a second opinion."],
  ],
  resetLook: [
    ["happy", "Hello again, old faithful."],
    ["proud", "The original Little King."],
    ["cool", "Blue hoodie. Gold crown. Classic."],
  ],
  sticker: [
    ["happy", "One tiny King to go."],
    ["proud", "That’s my good side."],
    ["sly", "Autographs after the show."],
  ],
  hello: [
    ["happy", "How’s the tour going?"],
    ["proud", "Michael built this. I supervise."],
    ["shy", "Oh! You spotted me."],
    ["sly", "Here for the crown?"],
    ["curious", "Taking the scenic route?"],
    ["cool", "You found the boss."],
    ["excited", "A visitor! Quick, look busy."],
    ["innocent", "I was definitely working."],
    ["thinking", "Tour or a quick game?"],
    ["happy", "Glad you stopped by."],
    ["confused", "Did Michael send you?"],
    ["shocked", "How did you find me?"],
    ["nervous", "Is my hoodie on straight?"],
    ["laughing", "That tickles!"],
    ["cool", "I know a secret door."],
    ["shy", "I practised this wave."],
    ["proud", "Welcome to my corner."],
    ["sly", "You look like competition."],
  ],
  again: [
    ["curious", "Something on my face?"],
    ["sly", "You called? Again?"],
    ["happy", "Still here!"],
    ["suspicious", "Checking if I blink?"],
    ["shocked", "Oh! Another tap."],
    ["bored", "Yes, your button works."],
    ["thinking", "Is this a secret code?"],
    ["innocent", "Did I miss a meeting?"],
    ["shy", "That’s quite a close-up."],
    ["confused", "Are we counting taps?"],
    ["laughing", "Okay, that one tickled."],
    ["nervous", "Easy on the curls."],
    ["cool", "I charge by the tap."],
    ["excited", "High five! Other hand!"],
    ["proud", "Yes, I drew that smile."],
    ["sly", "I can do this all day."],
  ],
  many: [
    ["annoyed", "Michael, we have a situation."],
    ["dizzy", "I see two of you."],
    ["suspicious", "Is your finger stuck?"],
    ["bored", "Should I get a chair?"],
    ["nervous", "Careful. Loose crown."],
    ["shocked", "Who gave you turbo mode?"],
    ["confused", "Are you playing drums?"],
    ["thinking", "I should install a doorbell."],
    ["laughing", "Okay, you win!"],
    ["shy", "I’m going into hiding."],
    ["sly", "Bet you can’t catch me."],
    ["focused", "Preparing my escape."],
  ],
  duck: [
    ["sly", "Nobody here."],
    ["nervous", "Time to hide!"],
    ["innocent", "You can’t see me."],
    ["shy", "Just a pair of eyes."],
    ["laughing", "Peekaboo!"],
  ],
  welcomeBack: [
    ["happy", "Hey, a familiar face!"],
    ["excited", "You found your way back!"],
    ["cool", "Saved you a seat."],
    ["sly", "Missed the royal wave?"],
    ["curious", "Back for another look?"],
    ["proud", "Welcome back to my desk."],
  ],
  rival: [
    ["focused", "You again! I’ve been practising."],
    ["sly", "Rematch? I brought two pencils."],
    ["nervous", "Still good at X and O?"],
    ["innocent", "That loss was a warm-up."],
    ["proud", "I’ve studied your moves."],
  ],
  dance: [
    ["excited", "Watch the footwork!"],
    ["cool", "No music. Just rhythm."],
    ["dizzy", "Too many spins!"],
    ["proud", "I made that up."],
    ["laughing", "My shoes took over."],
    ["shy", "Don’t tell Pixel."],
    ["focused", "Left. Right. Crown."],
    ["sly", "Your turn now."],
    ["happy", "Tiny feet, big finish."],
    ["shocked", "Where’s the floor?"],
    ["nervous", "Hope the crown stays on."],
    ["innocent", "That was a rehearsal."],
    ["cool", "One royal shuffle."],
    ["excited", "Encore!"],
    ["confused", "Was that the right foot?"],
  ],
  glasses: [
    ["cool", "How many fingers?"],
    ["shocked", "Oh! There are pixels."],
    ["focused", "Now I can see the bugs."],
    ["proud", "Professor King."],
    ["shy", "Do these suit me?"],
    ["sly", "Instant qualifications."],
    ["curious", "Has that always been there?"],
    ["thinking", "I look ten ideas smarter."],
  ],
  bare: [
    ["confused", "Where did everyone go?"],
    ["happy", "Hello, eyebrows."],
    ["shy", "Better like this?"],
    ["proud", "Still very handsome."],
    ["suspicious", "Who moved the screen?"],
    ["sly", "Back to my secret identity."],
  ],
  thought: [
    ["thinking", "Where did Pixel go?"],
    ["sly", "One more game, maybe…"],
    ["curious", "What’s behind that door?"],
    ["bored", "I could use a stretch."],
    ["focused", "Time to practise my wave."],
    ["sleepy", "A tiny nap sounds nice."],
    ["nervous", "Did I leave the lamp on?"],
    ["innocent", "That button looks tempting."],
    ["happy", "I like this corner."],
    ["confused", "Wait. Which way is up?"],
  ],
  contact: [
    ["happy", "I’ll get the envelope."],
    ["focused", "Michael reads the notes."],
    ["shy", "Tell him I said hi."],
    ["proud", "Royal mail, right here."],
  ],
  guest: [
    ["happy", "Make a little mark."],
    ["curious", "Which sticker is yours?"],
    ["sly", "Pixel signs with a paw."],
    ["proud", "I look after the wall."],
  ],
  lost: [
    ["confused", "Did we take a wrong turn?"],
    ["nervous", "I left my map at home."],
    ["innocent", "I was following you."],
    ["focused", "Let’s retrace our steps."],
  ],
  morning: [
    ["sleepy", "Morning! Pixel woke me up at sunrise."],
    ["happy", "Morning light, clean desk. Give me five minutes."],
    ["excited", "First job of the day. Find Pixel’s breakfast."],
  ],
  afternoon: [
    ["focused", "Come in. I’m testing a theory about cats and keyboards."],
    ["happy", "Welcome to my room! Pixel gets the sunny spot."],
    ["curious", "Want to see what’s on my desk?"],
  ],
  evening: [
    ["cool", "Evening in Lagos. Best view in the house."],
    ["happy", "Just in time. Pixel’s about to start his night shift."],
    ["proud", "I saved you the seat by the window."],
  ],
  late: [
    ["sleepy", "Keep it down. I just got Pixel to sleep."],
    ["innocent", "One last line of code. I said that an hour ago."],
    ["bored", "It’s late in Lagos. Even my cursor is yawning."],
  ],
  room: [
    ["curious", "Did the little door give me away?"],
    ["proud", "Welcome home. I drew the view myself."],
    ["sly", "You can sit anywhere Pixel hasn’t claimed."],
    ["happy", "Come in! I’ll move the controller."],
    ["shy", "I’d have tidied up if I knew you were coming."],
    ["excited", "You made it! Let me introduce Pixel."],
    ["suspicious", "How did you crack the secret knock?"],
    ["innocent", "The paw prints were already here."],
    ["thinking", "Do cats need their own desks?"],
    ["laughing", "Pixel thinks you came to see him."],
    ["cool", "This is where I practise my victory dance."],
    ["focused", "I’m on bug duty. Pixel handles actual bugs."],
    ["confused", "You didn’t happen to see a tiny pencil outside?"],
    ["bored", "Finally, someone who can talk back."],
    ["shocked", "You’re quiet. I didn’t hear the door!"],
  ],
  questions: [
    ["curious", "What would you like to know?"],
    ["proud", "My area of expertise. Go ahead."],
    ["sly", "You ask. I’ll do my best to keep Pixel out of it."],
    ["focused", "Pick a question. Ask twice for another detail."],
  ],
  michael: [
    [
      "happy",
      "Michael Anyanwu. Developer in Lagos, roots in Imo. Most people call him King.",
    ],
    [
      "proud",
      "Michael builds both sides of an app. The screens you see and the bits that answer them.",
    ],
    [
      "sly",
      "Around here we’re both King. Michael’s the one with the deadlines.",
    ],
    [
      "thinking",
      "Michael splits his time between physics revision, client work and student projects.",
    ],
    [
      "focused",
      "Michael uses React and TypeScript for screens. He still likes plain HTML and CSS.",
    ],
    [
      "cool",
      "Look behind Michael’s apps and you’ll often find Python, FastAPI and PostgreSQL.",
    ],
  ],
  fanecto: [
    [
      "curious",
      "Would you rent a room from photos alone? Fanecto helps students arrange an inspection.",
    ],
    [
      "proud",
      "On Fanecto, students can compare inspectors and agree a fee before the visit.",
    ],
    [
      "focused",
      "Fanecto shows the neighbourhood. Only the assigned inspector gets the exact location.",
    ],
    [
      "thinking",
      "An inspector needs a way in. Fanecto lets the landlord or agent arrange access.",
    ],
    [
      "happy",
      "Fanecto turns a visit into a report a student can read before deciding.",
    ],
    [
      "innocent",
      "Fanecto’s still in testing. My room, for the record, is taken.",
    ],
  ],
  richmirabel: [
    [
      "happy",
      "Richmirabel turns a teacher’s notes into lessons and timed exam practice.",
    ],
    [
      "focused",
      "Richmirabel is for science students preparing for WAEC and JAMB. Physics comes first.",
    ],
    [
      "proud",
      "Teachers get their own space in Richmirabel to check questions before students see them.",
    ],
    [
      "shocked",
      "A Richmirabel practice paper has 180 questions. I need a longer pencil.",
    ],
    [
      "thinking",
      "Richmirabel picks 60 English questions, then 40 from each of your three electives.",
    ],
    [
      "curious",
      "Richmirabel started with handwritten physics notes. Now you can practise against the clock.",
    ],
  ],
  dameen: [
    [
      "happy",
      "Dameen is Feranmi’s social app. Michael contributes to chat, comments and forms.",
    ],
    [
      "focused",
      "Michael worked on Dameen’s receipts. One grey tick for sent, two blue for seen.",
    ],
    [
      "proud",
      "Reading old messages on Dameen? Michael worked on keeping your place when a new one arrives.",
    ],
    [
      "excited",
      "Michael added a shortcut to jump straight back to the latest message on Dameen.",
    ],
    [
      "thinking",
      "Michael worked on how Dameen’s forms handle focus in light and dark mode.",
    ],
    [
      "curious",
      "Michael proposed replies on Dameen’s Peek that survive even if the first comment goes away.",
    ],
  ],
  crown: [
    ["sly", "They call Michael King. I got the crown. Pretty good deal."],
    ["shy", "It makes me a little taller in the group photo."],
    ["proud", "Someone has to be in charge of this rug."],
    ["innocent", "I found it in the margins of a sketch. It fit."],
    ["laughing", "Without it, people keep asking if I’m the intern."],
    ["suspicious", "Did Pixel send you to ask that?"],
  ],
  light: [
    ["shocked", "The sun! In my face!"],
    ["focused", "Good. Now I can find that pencil."],
    ["curious", "Can you see the paw prints now?"],
    ["cool", "Perfect lighting for a portrait."],
    ["happy", "There’s my desk!"],
  ],
  dark: [
    ["nervous", "Those two bright eyes? Just Pixel."],
    ["sleepy", "Oh good. Nap mode."],
    ["suspicious", "Who turned the sky off?"],
    ["focused", "Lamp on. Back to work."],
    ["sly", "We’re officially up past bedtime."],
  ],
  stars: [
    ["thinking", "Which light on the bridge would you pick for a star?"],
    ["happy", "I love the way Lagos lights up."],
    ["sleepy", "That moon looks like a pillow."],
    ["curious", "Do you think Pixel can count the stars?"],
  ],
  sun: [
    ["happy", "There’s the bridge again!"],
    ["proud", "Best window in Lagos."],
    ["curious", "That cloud looks like a fish. Don’t tell Pixel."],
    ["shy", "I like watching the skyline with company."],
  ],
  pet: [
    ["happy", "You found the purr button."],
    ["curious", "Hear that? That’s his little motor."],
    ["sly", "Congratulations. You work for Pixel now."],
    ["shy", "He never rolls over for me."],
    ["proud", "That’s Pixel. Head of quality control."],
    ["excited", "Look at that tail go!"],
    ["laughing", "He’s making biscuits on the rug."],
    ["innocent", "He says he hasn’t been fed. He has."],
    ["bored", "There goes my favourite seat."],
    ["thinking", "I wonder what he named us."],
    ["cool", "That slow blink means you’re in."],
    ["confused", "How did he get fur on my screen?"],
    ["suspicious", "He’s being sweet. He wants something."],
    ["nervous", "Watch the claws near my hoodie."],
    ["focused", "Chin scratches. That’s the trick."],
  ],
  theft: [
    ["shocked", "Pixel! That’s my crown!"],
    ["suspicious", "I turn my back for one second…"],
    ["confused", "Do I have to call him Your Majesty now?"],
    ["sad", "He does look good in it, though."],
  ],
  returned: [
    ["proud", "Order restored. Thank you."],
    ["happy", "It’s a bit furry, but it’s mine."],
    ["nervous", "That was almost a change of government."],
    ["sly", "Next time I’m wearing a chin strap."],
  ],
  keys: [
    ["shocked", "Pixel, get off my keyboard!"],
    ["nervous", "That’s the Enter key, Pixel."],
    ["suspicious", "What exactly are you typing?"],
    ["focused", "Hold on. He’s writing something."],
  ],
  deploy: [
    ["annoyed", "Great. You’ve just deployed to production."],
    ["confused", "Why is the homepage called Meow now?"],
    ["laughing", "He named every button ‘Feed me’."],
    ["shocked", "That actually fixed the bug."],
  ],
  jokes: [
    ["sly", "Why does Pixel sit on the laptop?"],
    ["curious", "What does a king draw on a bad day?"],
    ["innocent", "Why did I put a crown on the fridge?"],
    ["thinking", "What’s Pixel’s favourite key?"],
    ["happy", "Why did I lose at X and O?"],
    ["cool", "What’s my fastest dance move?"],
  ],
  punchlines: [
    ["laughing", "He likes to keep an eye on the mouse."],
    ["sad", "A royal mess."],
    ["proud", "I wanted a ruler that could keep its cool."],
    ["sly", "Escape. He’s halfway out the door."],
    ["innocent", "I spent three turns making the O perfectly round."],
    ["excited", "The quick step. It’s also my entire walk."],
  ],
  invite: [
    ["sly", "You’re X. I’ll draw the Os!"],
    ["happy", "Pick a square. I’ve got the pencil."],
    ["excited", "You go first. I insist."],
    ["proud", "I’ve sharpened my pencil."],
    ["cool", "X is yours. Ready?"],
  ],
  think: [
    ["thinking", "Hmm…"],
    ["focused", "Let’s see…"],
    ["suspicious", "Aha…"],
    ["nervous", "Uh-oh."],
    ["confused", "Wait…"],
    ["curious", "Here?"],
    ["sly", "I see."],
    ["focused", "My turn."],
  ],
  drawO: [
    ["focused", "Steady hand…"],
    ["proud", "One perfect O."],
    ["cool", "Round we go!"],
    ["sly", "Right here."],
    ["thinking", "A little curve…"],
    ["happy", "Nearly there."],
  ],
  move: [
    ["sly", "Your move. Make it count!"],
    ["proud", "That’s a good circle."],
    ["cool", "Over to you."],
    ["happy", "What’s your next move?"],
    ["curious", "What are you planning?"],
    ["excited", "Go on. Pick one!"],
    ["focused", "Eyes on the corners."],
    ["suspicious", "You’re plotting something."],
    ["thinking", "Interesting choice."],
    ["innocent", "Nothing to see here."],
    ["shy", "That O’s a bit wonky."],
    ["bored", "I could use a bigger board."],
    ["laughing", "I nearly drew a square!"],
    ["nervous", "Don’t get too clever."],
    ["cool", "The pencil is yours."],
  ],
  tight: [
    ["nervous", "It’s getting crowded!"],
    ["focused", "Every square counts now."],
    ["suspicious", "I see what you’re doing."],
    ["confused", "Where did all the space go?"],
    ["nervous", "I might need a new plan."],
  ],
  last: [
    ["focused", "One square left!"],
    ["sly", "Tough choice, that one."],
    ["thinking", "Just one little gap."],
    ["happy", "Last X. Go for it!"],
  ],
  loss: [
    ["shocked", "Wait. Where did that line come from?"],
    ["sly", "That was a practice round."],
    ["shy", "Nobody needs to know."],
    ["sad", "My pencil slipped."],
    ["proud", "Okay, that was beautiful."],
    ["annoyed", "I demand a recount."],
    ["curious", "Can you teach me that?"],
    ["innocent", "I let you win. Probably."],
    ["bored", "Best of seven?"],
    ["dizzy", "I was watching the wrong row."],
    ["confused", "How did I miss that?"],
    ["happy", "You earned that stamp!"],
    ["nervous", "Please don’t tell Pixel."],
    ["laughing", "I really walked into that one."],
    ["focused", "I need a rematch."],
    ["cool", "Respect. Your board."],
    ["sad", "There goes my winning speech."],
    ["shy", "You can borrow my crown."],
  ],
  win: [
    ["excited", "Three in a row! Rematch?"],
    ["proud", "I’m framing this board."],
    ["sly", "The crown stays here."],
    ["cool", "That’s how I roll."],
    ["shy", "Did you see that, Pixel?"],
    ["happy", "Good game! Another?"],
    ["laughing", "My pencil did a little dance."],
    ["shocked", "Wait, I won?"],
    ["focused", "That was the plan."],
    ["innocent", "Who, me? Competitive?"],
    ["proud", "Royal circles for the win."],
    ["cool", "I’ll sign the board later."],
    ["happy", "You nearly had me."],
    ["sly", "Still fancy a rematch?"],
    ["excited", "Victory shuffle!"],
  ],
  tie: [
    ["happy", "We’re evenly matched."],
    ["confused", "Can we borrow a tenth square?"],
    ["proud", "Two excellent players."],
    ["bored", "All that ink for a draw."],
    ["curious", "One more to settle it?"],
    ["cool", "We’ll share the crown."],
    ["thinking", "A draw. How fitting."],
    ["sly", "Let’s call that a truce."],
    ["excited", "Nobody lost!"],
    ["nervous", "That was close."],
    ["laughing", "We filled the whole page."],
    ["sad", "No victory dance today."],
    ["shy", "I thought you had me."],
    ["focused", "Next round decides it."],
    ["happy", "Good game, partner."],
  ],
} as const satisfies Record<string, readonly Line[]>;

export type Cue = keyof typeof dialogue;

export const jobPitch: Line = [
  "excited",
  "Is this the part where I finally get Michael a job?",
];

const routes: Record<string, Cue> = {
  "/": "hello",
  "/about": "about",
  "/work": "gallery",
  "/work/fanecto": "fanTour",
  "/work/richmirabel": "richTour",
  "/work/dameen": "dameTour",
  "/work/teffach": "teffach",
  "/work/atelier-lagos": "atelier",
  "/work/modeals": "modeals",
  "/contact": "postcard",
  "/guestbook": "guestWall",
  "/playground": "playground",
  "/room": "room",
};

export function pageCue(path: string): Cue {
  return routes[path] ?? "lost";
}

export function createVoice(random = Math.random) {
  const used = new Map<Cue, Set<number>>();
  const previous = new Map<Cue, number>();
  let last: Mood | undefined;
  return (cue: Cue): Line => {
    const lines: readonly Line[] = dialogue[cue];
    const picked = used.get(cue) ?? new Set<number>();
    if (picked.size === lines.length) picked.clear();
    const available = lines
      .map((_, i) => i)
      .filter(
        (i) =>
          !picked.has(i) && (lines.length === 1 || i !== previous.get(cue)),
      );
    const fresh = available.filter((i) => lines[i][0] !== last);
    const pool = fresh.length ? fresh : available;
    const index = pool[Math.floor(random() * pool.length)];
    previous.set(cue, index);
    picked.add(index);
    used.set(cue, picked);
    last = lines[index][0];
    return lines[index];
  };
}

export function lagosGreeting(now = new Date()): Cue {
  const hour = (now.getUTCHours() + 1) % 24;
  return hour < 6 || hour >= 22
    ? "late"
    : hour < 12
      ? "morning"
      : hour < 17
        ? "afternoon"
        : "evening";
}
