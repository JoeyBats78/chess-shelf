// The card library. Edit freely: add a word by typing it with an emoji after it, separated by commas.
// After adding an emoji that was not used before, run tools/build-pics.mjs (without it, the device's own emoji shows).

// Speech sounds. i = beginning, m = middle, f = end of the word.
const SOUNDS = [
{ id:'p', name:'P', group:'Early sounds',
  i:'pig🐷, pizza🍕, penguin🐧, panda🐼, pear🍐, peach🍑, pineapple🍍, pancakes🥞, popcorn🍿, parrot🦜, paint🎨, pencil✏️, pie🥧, potato🥔, peacock🦚, pumpkin🎃, parachute🪂, puzzle🧩',
  m:'apple🍎, hippo🦛, happy😀, puppy🐶, superhero🦸, octopus🐙, paper📄, teapot🫖, caterpillar🐛, sleeping😴, leopard🐆, helicopter🚁, shopping🛍️, newspaper📰, pepper🫑',
  f:'cup🥤, soup🍲, sheep🐑, ship🚢, soap🧼, sleep😴, map🗺️, stop🛑, grape🍇, jeep🚙, clap👏, microscope🔬, telescope🔭, envelope✉️, tulip🌷, sweep🧹, lollipop🍭, laptop💻, cap🧢' },
{ id:'b', name:'B', group:'Early sounds',
  i:'bear🐻, bee🐝, banana🍌, balloon🎈, book📖, boat⛵, bus🚌, bat🦇, bike🚲, bird🐦, butterfly🦋, bacon🥓, bell🔔, boot🥾, bed🛏️, box📦, baby👶, beaver🦫, bagel🥯',
  m:'robot🤖, rabbit🐰, cowboy🤠, rainbow🌈, ladybug🐞, football🏈, baseball⚾, basketball🏀, cabbage🥬, bubbles🫧, hamburger🍔, cucumber🥒, notebook📓, strawberry🍓, acrobat🤸, lobster🦞, skateboard🛹, snowboard🏂',
  f:'web🕸️, crab🦀, bathtub🛁, globe🌐, ice cube🧊, light bulb💡, lab🧪, taxi cab🚕, doorknob🚪, bear cub🐻, corn on the cob🌽, scrub🧽' },
{ id:'m', name:'M', group:'Early sounds',
  i:'monkey🐵, mouse🐭, moon🌙, milk🥛, mushroom🍄, map🗺️, monster👹, motorcycle🏍️, magnet🧲, mermaid🧜‍♀️, mango🥭, mail📬, moose🫎, mask😷, medal🏅, microphone🎤, mountain⛰️, mosquito🦟, mammoth🦣',
  m:'hammer🔨, camel🐫, lemon🍋, tomato🍅, camera📷, family👩👨👧, hamster🐹, flamingo🦩, diamond💎, snowman⛄, woman👩, llama🦙, thermometer🌡️, computer🖥️, helmet⛑️, swimming🏊',
  f:'drum🥁, broom🧹, ice cream🍦, thumb👍, game🎮, arm💪, worm🪱, gym🏋️, ram🐏, stream🏞️, blossom🌸, museum🏛️, storm⛈️, swim🏊' },
{ id:'n', name:'N', group:'Early sounds',
  i:'nose👃, nest🪺, net🥅, newspaper📰, needle🪡, notebook📓, night🌃, necklace📿, nut🥜, ninja🥷, noodles🍜, knot🪢, nail💅, nap😴, numbers🔢, knitting🧶',
  m:'banana🍌, peanut🥜, pineapple🍍, dinosaur🦕, piano🎹, money💰, honey🍯, bunny🐰, tennis🎾, canoe🛶, volcano🌋, tornado🌪️, unicorn🦄, genie🧞, rhino🦏, snowman⛄',
  f:'sun☀️, moon🌙, lion🦁, train🚂, balloon🎈, corn🌽, crown👑, pen🖊️, dragon🐉, onion🧅, raccoon🦝, bacon🥓, dolphin🐬, pumpkin🎃, penguin🐧, clown🤡, violin🎻, rain🌧️, chicken🐔, spoon🥄' },
{ id:'h', name:'H', group:'Early sounds',
  i:'horse🐴, hat🎩, house🏠, heart❤️, hand✋, honey🍯, hippo🦛, helicopter🚁, hamster🐹, hamburger🍔, hammer🔨, hedgehog🦔, hook🪝, hockey🏒, headphones🎧, hug🤗, hot dog🌭, hotel🏨, hospital🏥, helmet⛑️',
  m:'grasshopper🦗, beehive🐝, superhero🦸, keyhole🗝️, fishhook🎣, unhappy🙁, firehouse🚒, birdhouse🐦' },
{ id:'w', name:'W', group:'Early sounds',
  i:'whale🐳, watermelon🍉, wolf🐺, worm🪱, watch⌚, window🪟, wave👋, witch🧙‍♀️, wizard🧙, waffle🧇, web🕸️, wind🌬️, wood🪵, water💧, world🌍, wing🪽, wink😉',
  m:'sandwich🥪, kiwi🥝, highway🛣️, tower🗼, cobweb🕸️, runway🛬, railway🛤️, firewood🪵, spider web🕷️🕸️' },
{ id:'y', name:'Y', group:'Early sounds',
  mix:'yo-yo🪀, yarn🧶, yacht🛥️, yellow🟡, yawn🥱, yoga🧘, yes✅, yell😫, yummy😋, yolk🍳, unicorn🦄, onion🧅, crayon🖍️, computer🖥️, royal👑, barbecue🍖' },
{ id:'t', name:'T', group:'Early sounds',
  i:'tiger🐯, taco🌮, turtle🐢, tomato🍅, tent⛺, tooth🦷, turkey🦃, teapot🫖, telescope🔭, toilet🚽, taxi🚕, tornado🌪️, telephone☎️, teddy bear🧸, tulip🌷, tongue👅, tie👔, top hat🎩, T-rex🦖, toolbox🧰',
  m:'guitar🎸, potato🥔, hotel🏨, hot dog🌭, laptop💻, helicopter🚁, detective🕵️, astronaut👩‍🚀, doctor🧑‍⚕️, octopus🐙, water💧, butter🧈, letter✉️, battery🔋, spaghetti🍝',
  f:'cat🐱, hat👒, goat🐐, boat⛵, bat🦇, foot🦶, boot👢, nut🌰, carrot🥕, robot🤖, rocket🚀, parrot🦜, coconut🥥, donut🍩, peanut🥜, rabbit🐰, kite🪁, jet✈️, jacket🧥, basket🧺, yacht🛥️' },
{ id:'d', name:'D', group:'Early sounds',
  i:'dog🐶, duck🦆, dinosaur🦕, donut🍩, door🚪, dolphin🐬, deer🦌, dice🎲, diamond💎, doctor🧑‍⚕️, dancing💃, dodo bird🦤, desert🏜️, daisy🌼, dish🍽️, disco🪩',
  m:'spider🕷️, ladybug🐞, medal🏅, radio📻, avocado🥑, tornado🌪️, teddy bear🧸, wedding💒, crocodile🐊, video game🎮, noodles🍜, shadow👤, judo🥋, soda🥤',
  f:'bed🛏️, bread🍞, cloud☁️, slide🛝, salad🥗, wood🪵, food🍱, road🛣️, sad😢, mad😠, red🔴, thread🧵, bird🐦, sword🗡️, toad🐸, mermaid🧜‍♀️, skateboard🛹, lemonade🍋, shield🛡️' },
{ id:'k', name:'K', sub:'and hard C', group:'K, G, F, V and NG',
  i:'cat🐱, cow🐮, cake🎂, car🚗, key🔑, kite🪁, king🤴, koala🐨, carrot🥕, candy🍬, camel🐫, kangaroo🦘, corn🌽, cookie🍪, cactus🌵, castle🏰, candle🕯️, camera📷, cupcake🧁, coconut🥥, kiwi🥝, canoe🛶',
  m:'pancakes🥞, cookie🍪, monkey🐵, chicken🐔, raccoon🦝, bacon🥓, taco🌮, rocket🚀, broccoli🥦, jacket🧥, turkey🦃, bucket🪣, ticket🎫, hockey🏒, avocado🥑, volcano🌋, unicorn🦄, popcorn🍿',
  f:'duck🦆, book📖, cake🎂, snake🐍, truck🚚, sock🧦, bike🚲, shark🦈, milk🥛, clock⏰, rock🪨, backpack🎒, snowflake❄️, steak🥩, lock🔒, fork🍴, lipstick💄, music🎵, brick🧱, peacock🦚' },
{ id:'g', name:'G', sub:'hard G', group:'K, G, F, V and NG',
  i:'goat🐐, ghost👻, guitar🎸, gorilla🦍, goose🪿, garlic🧄, girl👧, game🎮, gift🎁, goggles🥽, golf⛳, gold medal🥇, goal🥅, garden🏡, gear⚙️, gas⛽, good job👍',
  m:'tiger🐯, hamburger🍔, kangaroo🦘, penguin🐧, bagel🥯, alligator🐊, magnet🧲, finger☝️, eagle🦅, jaguar🐆, yoga🧘, luggage🧳, triangle📐, dragon🐉',
  f:'dog🐶, pig🐷, frog🐸, egg🥚, leg🦵, flag🚩, bug🐛, mug☕, hedgehog🦔, hot dog🌭, ladybug🐞, bag👜, log🪵, fog🌫️, hug🤗, plug🔌, tag🏷️, jug🏺' },
{ id:'f', name:'F', group:'K, G, F, V and NG',
  i:'fish🐟, fox🦊, fire🔥, foot🦶, fairy🧚, feather🪶, fork🍴, football🏈, fan🪭, farmer🧑‍🌾, family👩👨👧, ferris wheel🎡, finger☝️, ferry⛴️, fortune cookie🥠, firefighter🧑‍🚒, fist✊, phone📱',
  m:'elephant🐘, dolphin🐬, coffee☕, waffle🧇, sofa🛋️, buffalo🐃, office🏢, trophy🏆, microphone🎤, headphones🎧, telephone☎️, puffer fish🐡, saxophone🎷, goldfish🐠',
  f:'leaf🍃, giraffe🦒, wolf🐺, elf🧝, scarf🧣, golf⛳, chef🧑‍🍳, cough😷, laugh😂, beef🥩, photograph🖼️, surf🏄, loaf🍞, sniff👃, reef🪸, half🌗' },
{ id:'v', name:'V', group:'K, G, F, V and NG',
  i:'volcano🌋, violin🎻, van🚐, vampire🧛, volleyball🏐, vegetable🥦, video game🎮, vase🏺, vest🦺, valentine💌, village🏘️, vitamins💊',
  m:'beaver🦫, envelope✉️, river🏞️, clover🍀, diver🤿, television📺, beverage🧃, lava🌋, movie🎬, avocado🥑, waving👋, ivy🌿, shaving🪒, silver medal🥈',
  f:'glove🧤, wave🌊, dove🕊️, olive🫒, love❤️, high five🖐️, dive🤿, drive🚗, detective🕵️, beehive🐝, locomotive🚂' },
{ id:'ng', name:'NG', group:'K, G, F, V and NG',
  m:'finger☝️, singer🧑‍🎤, kangaroo🦘, penguin🐧, triangle📐, flamingo🦩, mango🥭, hungry😋, angry😡, bongo drum🪘',
  f:'king🤴, ring💍, wing🪽, swimming🏊, fishing🎣, running🏃, sing🎤, boomerang🪃, climbing🧗, dancing💃, sleeping😴, spring🌷, surfing🏄, skiing⛷️, fencing🤺, ping-pong🏓, evening🌆' },
{ id:'s', name:'S', group:'Later sounds',
  i:'sun☀️, sock🧦, soap🧼, sandwich🥪, seal🦭, sushi🍣, soup🍲, salad🥗, saxophone🎷, scissors✂️, sailboat⛵, salt🧂, soccer⚽, sofa🛋️, sunflower🌻, superhero🦸, surfing🏄, sad😢, sandal👡, city🏙️, circus🎪, cereal🥣, Saturn🪐',
  m:'dinosaur🦕, baseball⚾, castle🏰, bracelet📿, pencil✏️, bicycle🚲, motorcycle🏍️, princess👸, glasses👓, medicine💊, rhinoceros🦏, faucet🚰, croissant🥐, dancer💃, racing🏎️, message💬, missing🤷',
  f:'bus🚌, ice🧊, mouse🐭, house🏠, dice🎲, horse🐴, goose🪿, rice🍚, juice🧃, octopus🐙, cactus🌵, dress👗, lettuce🥬, necklace📿, compass🧭, police👮, moose🫎, face😀, circus🎪, glass🥛, lacrosse🥍' },
{ id:'z', name:'Z', group:'Later sounds',
  i:'zebra🦓, zombie🧟, zoo🦁🐘, zero⭕, zipper🤐, zucchini🥒, zap⚡, zigzag〰️',
  m:'lizard🦎, scissors✂️, puzzle🧩, daisy🌼, present🎁, wizard🧙, music🎵, razor🪒, blizzard🌨️, freezing🥶, dizzy😵‍💫, desert🏜️, museum🏛️, lazy🦥, buzzing🐝, grizzly bear🐻, snoozing😴',
  f:'cheese🧀, nose👃, rose🌹, bees🐝🐝, shoes👟, keys🔑🔑, eyes👀, trees🌲🌲, peas🫛, sneeze🤧, sunglasses🕶️, headphones🎧, noise🔊, prize🏆, fries🍟, toes🦶, stars🌟🌟' },
{ id:'sh', name:'SH', group:'Later sounds',
  i:'sheep🐑, ship🚢, shark🦈, shoe👟, shell🐚, shirt👕, shower🚿, shopping🛍️, shield🛡️, shorts🩳, sheriff🤠, shooting star🌠, shocked😱, shampoo🧴, chef🧑‍🍳, shamrock☘️, shush🤫',
  m:'fishing🎣, washing machine🧺, sushi🍣, ocean🌊, station🚉, lotion🧴, dishes🍽️, tissue🧻, milkshake🥤, flashlight🔦, seashell🐚, musician🧑‍🎤, magician🪄, parachute🪂, vacation🏖️, potion🧪',
  f:'fish🐟, toothbrush🪥, paintbrush🖌️, dish🍽️, trash🗑️, wash🧼, jellyfish🪼, splash💦, crash💥, goldfish🐠, wish🌠, mustache🥸, leash🦮, cash💵, flash📸, blush😊' },
{ id:'ch', name:'CH', group:'Later sounds',
  i:'cheese🧀, chicken🐔, cherry🍒, chair🪑, chocolate🍫, chipmunk🐿️, chopsticks🥢, chess♟️, chick🐥, child🧒, chestnut🌰, cheetah🐆, champion🏆, cheerleader📣, chimpanzee🐒, chili pepper🌶️, cheeks☺️',
  m:'teacher🧑‍🏫, kitchen🍳, hatching🐣, beach ball🏖️, archery🏹, lunchbox🍱, inchworm🐛, watching TV📺, peaches🍑🍑, touchdown🏈, picture🖼️, adventure🗺️, statue🗽, marching🥁, matching🧦',
  f:'witch🧙‍♀️, watch⌚, beach🏖️, peach🍑, sandwich🥪, couch🛋️, lunch🍱, ouch🤕, inch📏, catch🤾, stopwatch⏱️, wrench🔧, speech🗣️, touch👆, search🔍' },
{ id:'j', name:'J', sub:'and soft G', group:'Later sounds',
  i:'jellyfish🪼, jeans👖, jacket🧥, jet✈️, juice🧃, jaguar🐆, juggling🤹, giraffe🦒, jewel💎, jack-o’-lantern🎃, genie🧞, jeep🚙, gym🏋️, jar🫙, joker🃏, judo🥋, judge🧑‍⚖️, jungle🌴🐒',
  m:'magic🪄, badger🦡, pigeon🐦, vegetables🥕🥦, engine🚂, angel👼, fire engine🚒, ninja🥷, danger⚠️, ginger🫚, detergent🧴, projector📽️, soldier💂',
  f:'orange🍊, cabbage🥬, bridge🌉, badge📛, sponge🧽, garbage🗑️, package📦, page📄, bandage🩹, luggage🧳, judge🧑‍⚖️, stage🎭, village🏘️, message💬, cottage🏡' },
{ id:'thv', name:'TH', sub:'quiet, as in “thumb”', group:'Later sounds', kw:'voiceless',
  i:'thumb👍, thinking🤔, thermometer🌡️, thunder⛈️, theater🎭, thirsty🥤, thank you🙏, thorn🌹, thigh🦵, thread🧵, thief🥷',
  m:'toothbrush🪥, bathtub🛁, birthday🎂, marathon🏃, python🐍, athlete🤾, healthy🥗, toothpaste🦷🪥, author✍️, earthquake🌍💥',
  f:'tooth🦷, bath🛀, mouth👄, math🧮, earth🌍, broth🍲, north🧭, month📅, mammoth🦣, breath🌬️, growth🌱' },
{ id:'thd', name:'TH', sub:'noisy, as in “this”', group:'Later sounds', kw:'voiced',
  mix:'feather🪶, mother👩, father👨, grandmother👵, grandfather👴, weather⛅, clothing👕, breathing😮‍💨, this👇, that➡️, them👥, those👟👟, these🥕🥕, brother👦, leather👜, bathing🛀' },
{ id:'l', name:'L', group:'Later sounds',
  i:'lion🦁, lemon🍋, leaf🍃, lobster🦞, ladybug🐞, lollipop🍭, laptop💻, lizard🦎, ladder🪜, leg🦵, lock🔒, llama🦙, lips👄, leopard🐆, lightning⚡, lettuce🥬, letter💌, log🪵, laugh😂, lipstick💄',
  m:'balloon🎈, dolphin🐬, jellyfish🪼, koala🐨, alien👽, violin🎻, gorilla🦍, helicopter🚁, telescope🔭, elephant🐘, volleyball🏐, broccoli🥦, salad🥗, tulip🌷, police👮, polar bear🐻‍❄️, umbrella☂️, watermelon🍉, alligator🐊, ruler📏, olive🫒',
  f:'ball🏀, bell🔔, snail🐌, whale🐳, squirrel🐿️, owl🦉, seal🦭, camel🐫, turtle🐢, apple🍎, pencil✏️, wheel🛞, shell🐚, nail💅, school🏫, candle🕯️, castle🏰, bagel🥯, crystal ball🔮, pretzel🥨, hotel🏨, waffle🧇, doll🪆' },
{ id:'r', name:'R', group:'R family',
  i:'rabbit🐰, robot🤖, rainbow🌈, rocket🚀, ring💍, rose🌹, raccoon🦝, rhino🦏, rooster🐓, ram🐏, rat🐀, race car🏎️, rice🍚, radio📻, ruler📏, rock🪨, rain🌧️, roller skate🛼, rugby🏉, ribbon🎀, roller coaster🎢, road🛣️, wrench🔧, rowboat🚣',
  m:'carrot🥕, parrot🦜, giraffe🦒, cherry🍒, strawberry🍓, gorilla🦍, kangaroo🦘, orange🍊, arrow🏹, fairy🧚, sheriff🤠, parachute🪂, cereal🥣, marathon🏃, carousel🎠, hero🦸, ferris wheel🎡, battery🔋, ferry⛴️, mirror🪞, siren🚨, safari🦓🦁, zero⭕, pirate ship🏴‍☠️⛵',
  f:'star⭐, car🚗, bear🐻, deer🦌, fire🔥, door🚪, tiger🐯, spider🕷️, chair🪑, guitar🎸, pear🍐, ear👂, tire🛞, dinosaur🦕, flower🌸, hammer🔨, jar🫙, vampire🧛, beaver🦫, ladder🪜' },
{ id:'ar', name:'AR', sub:'as in “star”', group:'R family', kw:'vocalic r r-colored',
  mix:'star⭐, car🚗, guitar🎸, jar🫙, shark🦈, farmer🧑‍🌾, heart❤️, scarf🧣, shopping cart🛒, target🎯, yarn🧶, garlic🧄, card🃏, artist🧑‍🎨, barber💈, party🥳, marker🖍️, garden🏡' },
{ id:'or', name:'OR', sub:'as in “corn”', group:'R family', kw:'vocalic r r-colored',
  mix:'corn🌽, horse🐴, fork🍴, popcorn🍿, door🚪, unicorn🦄, storm⛈️, sword🗡️, tornado🌪️, orange🍊, dinosaur🦕, score💯, story📖, sports🏅, store🏪, north🧭, snore😴, morning🌅, fortune cookie🥠, shorts🩳, scorpion🦂, thorn🌹' },
{ id:'er', name:'ER', sub:'as in “bird”', group:'R family', kw:'vocalic r r-colored ir ur',
  mix:'tiger🐯, spider🕷️, burger🍔, bird🐦, turtle🐢, shirt👕, girl👧, flower🌸, butter🧈, ladder🪜, hammer🔨, worm🪱, earth🌍, purse👛, turkey🦃, surfer🏄, otter🦦, beaver🦫, badger🦡, feather🪶, lobster🦞, nurse🧑‍⚕️, purple🟣' },
{ id:'air', name:'AIR', sub:'as in “bear”', group:'R family', kw:'vocalic r r-colored are',
  mix:'bear🐻, chair🪑, pear🍐, haircut💇, square🟥, airplane✈️, fairy🧚, polar bear🐻‍❄️, teddy bear🧸, scared😱, share🤝, wheelchair🧑‍🦽, repair🔧, fair🎡, airmail✉️✈️' },
{ id:'ear', name:'EAR', sub:'as in “deer”', group:'R family', kw:'vocalic r r-colored eer',
  mix:'deer🦌, ear👂, beard🧔, tear😢, cheer📣, gear⚙️, year📅, steer🐂, engineer🧑‍🔧, hearing aid🦻, spear🔱, cereal🥣' },
{ id:'ire', name:'IRE', sub:'as in “fire”', group:'R family', kw:'vocalic r r-colored',
  mix:'fire🔥, tire🛞, vampire🧛, wire🔌, firefighter🧑‍🚒, fireworks🎆, fire truck🚒, tired😫, siren🚨, firecracker🧨, pirate🏴‍☠️' },
{ id:'sbl', name:'S blends', sub:'sp, st, sk, sl, sm, sn, sw', group:'Blends', kw:'cluster',
  i:'spider🕷️, spoon🥄, sponge🧽, spaceship🛸, spaghetti🍝, star⭐, stop🛑, strawberry🍓, steak🥩, stadium🏟️, stethoscope🩺, skateboard🛹, skunk🦨, skiing⛷️, school🏫, scorpion🦂, scarf🧣, screwdriver🪛, sloth🦥, sled🛷, slide🛝, sleep😴, smile😊, snail🐌, snake🐍, snowman⛄, swan🦢, swimming🏊, squid🦑, squirrel🐿️',
  f:'ghost👻, nest🪺, toast🍞, vest🦺, fist✊, mask🎭, disk💿, beast👹' },
{ id:'lbl', name:'L blends', sub:'bl, cl, fl, gl, pl, sl', group:'Blends', kw:'cluster',
  i:'blueberry🫐, blowfish🐡, black cat🐈‍⬛, blossom🌸, clown🤡, cloud☁️, clock⏰, clover🍀, clap👏, clipboard📋, flower🌼, flag🚩, flamingo🦩, fly🪰, flashlight🔦, flute🪈, flip-flop🩴, glove🧤, globe🌐, glasses👓, glass of milk🥛, plate🍽️, plane✈️, plant🪴, plug🔌, planet🪐, playground🛝, sloth🦥, sled🛷, slice🍕' },
{ id:'rbl', name:'R blends', sub:'br, cr, dr, fr, gr, pr, tr', group:'Blends', kw:'cluster',
  i:'broccoli🥦, bread🍞, bride👰, brick🧱, broom🧹, brain🧠, bridge🌉, crab🦀, crown👑, crayon🖍️, crocodile🐊, cricket🦗, croissant🥐, cry😭, dragon🐉, drum🥁, dress👗, drop💧, frog🐸, fries🍟, freezing🥶, grapes🍇, green apple🍏, grandma👵, pretzel🥨, prince🤴, princess👸, present🎁, tree🌳, train🚂, truck🚚, trophy🏆, trumpet🎺, tractor🚜, triangle📐, trash🗑️, troll🧌' },
];

// Language goals. One card per line:  level | picture | question | answer
// level 1 = grades 1-2, 2 = grades 3-5, 3 = grades 6-7. "scene:on:🐱📦" draws the cat on the box.
const LANGUAGE = [
{ id:'who', name:'Who questions', group:'WH questions', kw:'wh question answering who', cards:`
1|🔥🏠|Who puts out fires?|a firefighter
1|🦷|Who takes care of your teeth?|a dentist
1|🏫🍎|Who helps you learn at school?|a teacher
1|✈️|Who flies an airplane?|a pilot
1|🐶🤒|Who helps sick animals?|a vet
1|🚌|Who drives you to school in the morning?|a bus driver
1|🍞|Who bakes bread and cakes?|a baker
1|📬|Who brings the mail?|a mail carrier
1|🤒|Who helps you when you are sick?|a doctor or nurse
2|📚|Who helps you find a book at school?|a librarian
2|💇|Who cuts your hair?|a barber or hairdresser
2|🚀🌙|Who travels to space?|an astronaut
2|🚰💦|Who fixes a leaky pipe?|a plumber
2|🌽🚜|Who grows corn and raises cows?|a farmer
2|🔍👣|Who looks for clues to solve a mystery?|a detective
3|🏛️|Who decides what happens in a courtroom?|a judge
3|🏗️|Who designs buildings before they are built?|an architect
3|📰|Who writes news stories?|a reporter or journalist`},
{ id:'what', name:'What questions', group:'WH questions', kw:'wh question answering what', cards:`
1|🌧️|What do you use to stay dry in the rain?|an umbrella or raincoat
1|🐝|What do bees make?|honey
1|⏰|What tells you the time?|a clock or watch
1|🐔|What does a chicken lay?|eggs
1|🪥|What do you do with a toothbrush?|brush your teeth
1|🥶|What do you wear when it is cold?|a coat, hat and mittens
1|🍲|What do you use to eat soup?|a spoon
1|🐮|What do we get from cows?|milk
1|🌈|What do you see in the sky after rain?|a rainbow
2|🔨|What do you hit with a hammer?|a nail
2|🧊☀️|What happens to ice in the sun?|it melts
2|🌱|What does a plant need to grow?|water, sunlight and soil
2|🧲|What does a magnet stick to?|some metals, like iron
2|🐛|What does a caterpillar turn into?|a butterfly or moth
3|🌋|What comes out of a volcano?|lava, ash and gas
3|🧭|What does a compass help you do?|find directions`},
{ id:'where', name:'Where questions', group:'WH questions', kw:'wh question answering where', cards:`
1|🐟|Where do fish live?|in water
1|😴|Where do you sleep?|in a bed
1|📚|Where can you borrow books?|at the library
1|🦁🐘|Where can you see lions and elephants?|at the zoo
1|🍦|Where do you keep ice cream so it doesn’t melt?|in the freezer
1|👟|Where do your shoes go?|on your feet
1|🐦|Where do birds lay eggs?|in a nest
1|🎬🍿|Where do you go to see a movie on a big screen?|a movie theater
2|✈️|Where do you go to get on an airplane?|the airport
2|💊|Where do you buy medicine?|a pharmacy or drugstore
2|🐻|Where do bears sleep in winter?|in a den or cave
2|🌵|Where does a cactus grow?|in the desert
2|🐧|Where do most penguins live?|in the south, many in Antarctica
2|💵|Where do people keep their money safe?|at a bank
3|🗿|Where would you go to see old things from history?|a museum
3|🎭|Where do actors perform a play?|on a stage or in a theater`},
{ id:'when', name:'When questions', group:'WH questions', kw:'wh question answering when', cards:`
1|🥣|When do you eat breakfast?|in the morning
1|⭐🌙|When can you see the stars?|at night
1|🎂|When do you blow out candles?|on your birthday
1|☂️|When do you use an umbrella?|when it rains
1|🧼|When should you wash your hands?|before eating, after the bathroom
1|⛄|When can you build a snowman?|in winter, when it snows
1|😴|When do you go to bed?|at night
2|🍂|When do the leaves fall off the trees?|in the fall (autumn)
2|🩹|When do you need a bandage?|when you get a cut
2|🚦|When can cars go at a traffic light?|when the light is green
2|📞🚒|When should you call 911?|in an emergency
2|🧴☀️|When do you put on sunscreen?|before going out in the sun
3|🙏|When should you say sorry?|when you hurt someone or make a mistake
3|🗳️|When do people vote?|during an election`},
{ id:'why', name:'Why questions', group:'WH questions', kw:'wh question answering why reasoning', cards:`
1|🧥|Why do we wear coats?|to stay warm
1|🪥|Why do we brush our teeth?|to keep them clean and healthy
1|😴|Why do we sleep?|because our bodies need rest
1|🧼|Why do we wash our hands?|to get rid of germs
1|😢|Why might someone cry?|because they are sad or hurt
1|🥤|Why do we drink water?|because we are thirsty
2|⛑️🚲|Why do you wear a helmet on a bike?|to protect your head
2|🍕🔥|Why should you wait before eating hot pizza?|so you don’t burn your mouth
2|🚗|Why do cars have seat belts?|to keep people safe
2|🤫📚|Why do people whisper in a library?|so others can read
2|🦒|Why does a long neck help a giraffe?|to reach leaves high in trees
2|🧊🥛|Why do we keep milk in the fridge?|so it doesn’t go bad
3|♻️|Why do people recycle?|to reuse things and make less trash
3|🐻❄️|Why do some animals hibernate?|there is little food in winter, so they save energy
3|🤝|Why is it important to keep a promise?|so people can trust you`},
{ id:'how', name:'How questions', group:'WH questions', kw:'wh question answering how explain sequencing steps', cards:`
1|🥪|How do you make a sandwich?|Tell the steps: first, next, last
1|🧼|How do you wash your hands?|Tell the steps: first, next, last
1|🪥|How do you brush your teeth?|Tell the steps: first, next, last
1|🎂|How do you know it’s someone’s birthday?|cake, candles, presents, singing
2|⛄|How do you build a snowman?|Tell the steps: first, next, then, last
2|🌱|How do you plant a seed?|dig, drop it in, cover it, water it
2|🎁|How do you wrap a present?|Tell the steps: first, next, then, last
2|🐶|How do you take care of a dog?|food, water, walks, love
2|🥣|How do you make a bowl of cereal?|Tell the steps: first, next, last
3|🙋|How would you join a game at recess?|Watch, ask politely, take turns
3|🎮|How do you play your favorite game?|Tell the goal, the rules and how to win
3|🍕|How would you explain pizza to an alien?|Describe the parts, shape and taste`},

{ id:'past', name:'Past tense: regular verbs', group:'Verbs and grammar', kw:'past tense verbs -ed regular grammar', cards:`
1|🦘|Today I jump. Yesterday I ___.|jumped
1|🍳|Today Dad cooks. Yesterday Dad ___.|cooked
1|🎨|Today she paints. Yesterday she ___.|painted
1|⚽|Today they kick the ball. Yesterday they ___ the ball.|kicked
1|🚶|Today we walk. Yesterday we ___.|walked
1|💃|Today she dances. Yesterday she ___.|danced
1|🧼|Today I wash the dog. Yesterday I ___ the dog.|washed
1|🎮|Today we play. Yesterday we ___.|played
1|📺|Today he watches TV. Yesterday he ___ TV.|watched
2|🐶|The dog barks. Last night the dog ___.|barked
2|🧗|Today I climb. Last week I ___.|climbed
2|🪴|Today she plants a seed. Last week she ___ a seed.|planted
2|🧳|Today we pack. Last night we ___.|packed
2|😂|Today they laugh. Yesterday they ___.|laughed
2|🚪|Today he opens the door. Yesterday he ___ the door.|opened
2|🤹|Today the clown juggles. Yesterday the clown ___.|juggled
2|😭|Today the baby cries. Yesterday the baby ___.|cried`},
{ id:'irreg', name:'Past tense: irregular verbs', group:'Verbs and grammar', kw:'past tense verbs irregular grammar', cards:`
1|🍕|Today I eat pizza. Yesterday I ___ pizza.|ate
1|🏃|Today we run. Yesterday we ___.|ran
1|🏊|Today she swims. Yesterday she ___.|swam
1|😴|Today the cat sleeps. Yesterday the cat ___.|slept
1|🥛|Today I drink milk. Yesterday I ___ milk.|drank
1|🐦|Today the bird flies. Yesterday the bird ___.|flew
1|🏫|Today we go to school. Yesterday we ___ to school.|went
1|👀|Today I see a frog. Yesterday I ___ a frog.|saw
2|✍️|Today he writes a story. Yesterday he ___ a story.|wrote
2|🚗|Today Mom drives. Yesterday Mom ___.|drove
2|🎤|Today they sing. Yesterday they ___.|sang
2|🏺|Oh no, I break the vase! Yesterday I ___ the vase.|broke
2|🤾|Today I throw the ball. Yesterday I ___ the ball.|threw
2|⚾|Today she catches the ball. Yesterday she ___ the ball.|caught
2|🎁|Today he gives a gift. Yesterday he ___ a gift.|gave
2|🧒📖|Today the teacher reads. Yesterday the teacher ___.|read (sounds like “red”)
3|🧑‍🏫|Today she teaches. Last year she ___.|taught
3|🏗️|Today they build a tower. Last month they ___ a tower.|built
3|🥶|Today the lake freezes. Last night the lake ___.|froze
3|🛒|Today we buy milk. Last week we ___ milk.|bought`},
{ id:'ing', name:'Action words: is / are + ing', group:'Verbs and grammar', kw:'present progressive verbs ing actions is are', cards:`
1|🏃|What is the person doing?|The person is running.
1|😴|What is the person doing?|The person is sleeping.
1|🏊|What is the person doing?|The person is swimming.
1|💃|What is she doing?|She is dancing.
1|🚴|What is the person doing?|The person is riding a bike.
1|🎣|What is someone doing with this pole?|Someone is fishing.
1|😭|What is this face doing?|It is crying.
1|🥱|What is this face doing?|It is yawning.
1|🏄|What is the person doing?|The person is surfing.
1|🧗|What is the person doing?|The person is climbing.
1|🤹|What is the person doing?|The person is juggling.
1|⛷️|What is the person doing?|The person is skiing.
1|🐣|What is the chick doing?|The chick is hatching.
1|👯|What are they doing?|They are dancing.
1|🤼|What are they doing?|They are wrestling.`},
{ id:'plural', name:'Plurals: regular and irregular', group:'Verbs and grammar', kw:'plurals plural nouns s es grammar', cards:`
1|🐱🐱|One cat. Two ___.|cats
1|🐶🐶🐶|One dog. Three ___.|dogs
1|📦📦|One box. Two ___.|boxes
1|🚌🚌|One bus. Two ___.|buses
1|🌹🌹|One rose. Two ___.|roses
1|🦊🦊|One fox. Two ___.|foxes
1|🦶🦶|One foot. Two ___.|feet
1|🦷🦷🦷|One tooth. Three ___.|teeth
1|🐭🐭|One mouse. Two ___.|mice
1|🧒🧒|One child. Two ___.|children
2|🍃🍃🍃|One leaf. Many ___.|leaves
2|🐺🐺|One wolf. Two ___.|wolves
2|🪿🪿|One goose. Two ___.|geese
2|🐑🐑🐑|One sheep. Three ___.|sheep
2|👩👩|One woman. Two ___.|women
2|🍓🍓🍓|One strawberry. Three ___.|strawberries
2|🫎🫎|One moose. Two ___.|moose
3|🌵🌵|One cactus. Two ___.|cacti or cactuses
3|🐙🐙|One octopus. Two ___.|octopuses`},
{ id:'pronoun', name:'Pronouns: he, she, they, him, her', group:'Verbs and grammar', kw:'pronouns he she they his her him their', cards:`
1|👧🍎|The girl is hungry. ___ wants an apple.|She
1|👦⚽|The boy plays soccer. ___ kicks the ball.|He
1|👧👦|The kids are happy. ___ are laughing.|They
1|👑👸|This crown belongs to the queen. It is ___ crown.|her
1|🤴🐴|This horse belongs to the prince. It is ___ horse.|his
1|🐶🦴|The dog has a bone. ___ is chewing.|It (or He / She)
1|👧🎁|This gift is for Mia. Give it to ___.|her
1|👦🎁|This gift is for Leo. Give it to ___.|him
2|👩👨👧🏠|The family bought a house. It is ___ house.|their
2|🙋🍕|You and I ordered pizza. ___ ordered pizza.|We
2|🎒👧|Whose backpack is it? It belongs to Ana. It is ___.|hers
2|👥🎟️|The tickets are for Sam and Kim. Give the tickets to ___.|them
3|👦🪞|Ben looked in the mirror. He saw ___.|himself
3|👧🍰|Ella baked the cake with no help. She did it by ___.|herself`},
{ id:'conj', name:'Joining words: because, but, so', group:'Verbs and grammar', kw:'conjunctions because but so complex sentences compound', cards:`
1|😂|Finish it: I laughed because ___.|any reason that makes sense
1|🌧️|Finish it: It was raining, so ___.|any result that makes sense
1|🥦|Finish it: I like pizza, but ___.|something different or opposite
2|🐶|Finish it: The dog barked because ___.|any reason that makes sense
2|🚌|Finish it: I missed the bus, so ___.|any result that makes sense
2|🦖|Finish it: I would hug a dinosaur, but ___.|a problem or opposite idea
2|🍪|Finish it: You can have a cookie if ___.|a condition
2|😴|Finish it: Before I go to bed, ___.|something you do first
2|🥪|Finish it: After I eat lunch, ___.|something you do next
3|⛈️|Finish it: Although it was stormy, ___.|a surprising result
3|🏆|Finish it: Unless we practice, ___.|what will happen without it
3|🎢|Finish it: While I was on the roller coaster, ___.|something at the same time`},
{ id:'fixit', name:'Fix the silly sentence', group:'Verbs and grammar', kw:'grammar error correction syntax subject verb agreement', cards:`
1|🐱|Fix it: Him is my cat.|He is my cat.
1|🐶|Fix it: The dog are big.|The dog is big.
1|🍎🍎|Fix it: I have two apple.|I have two apples.
1|🏫|Fix it: I goed to school.|I went to school.
1|👧|Fix it: Her is running.|She is running.
2|🐭🐭|Fix it: I saw three mouses.|I saw three mice.
2|🍕|Fix it: We eated all the pizza.|We ate all the pizza.
2|🐦|Fix it: The birds is singing.|The birds are singing.
2|🥛|Fix it: He don’t like milk.|He doesn’t like milk.
2|🎮|Fix it: Me and him played a game.|He and I played a game.
3|📖|Fix it: This book is more better.|This book is better.
3|🙅|Fix it: I don’t have no homework.|I don’t have any homework.`},

{ id:'opp', name:'Opposites', group:'Vocabulary', kw:'antonyms opposites vocabulary', cards:`
1|🔥|What is the opposite of hot?|cold
1|🐘|What is the opposite of big?|small
1|😀|What is the opposite of happy?|sad
1|🌞|What is the opposite of day?|night
1|🐇|What is the opposite of fast?|slow
1|⬆️|What is the opposite of up?|down
1|💦|What is the opposite of wet?|dry
1|🔊|What is the opposite of loud?|quiet
2|🪨|What is the opposite of hard?|soft or easy
2|🪶|What is the opposite of light?|heavy or dark
2|🦸|What is the opposite of brave?|scared or cowardly
2|🏆|What is the opposite of win?|lose
2|🧹|What is the opposite of messy?|neat or tidy
2|🏺|What is the opposite of ancient?|modern or new
3|💰|What is the opposite of generous?|selfish or stingy
3|🔬|What is the opposite of complicated?|simple
3|📈|What is the opposite of increase?|decrease`},
{ id:'syn', name:'Words that mean the same', group:'Vocabulary', kw:'synonyms vocabulary', cards:`
1|🐘|What is another word for big?|large, huge, giant
1|😀|What is another word for happy?|glad, joyful
1|🐇|What is another word for fast?|quick, speedy
1|🐭|What is another word for small?|little, tiny
1|😱|What is another word for scared?|afraid, frightened
1|😠|What is another word for mad?|angry, upset
2|🧠|What is another word for smart?|clever, bright
2|😴|What is another word for tired?|sleepy, exhausted
2|🥶|What is another word for cold?|chilly, freezing
2|🤪|What is another word for silly?|goofy, funny
2|💰|What is another word for rich?|wealthy
2|🎁|What is another word for gift?|present
3|⚠️|What is another word for dangerous?|risky, hazardous
3|🌸|What is another word for beautiful?|gorgeous, lovely
3|🏁|What is another word for finish?|complete, conclude
3|🧩|What is another word for difficult?|challenging, tough`},
{ id:'cat', name:'Name three', group:'Vocabulary', kw:'categories category naming word finding', cards:`
1|🦁🐮|Name 3 animals.|any three
1|🍎🍌|Name 3 fruits.|apple, banana, grapes…
1|🟥🟦|Name 3 colors.|any three
1|👕👖|Name 3 things you wear.|any three
1|🚗🚌|Name 3 things that go.|car, bus, train…
1|🧸🪀|Name 3 toys.|any three
1|🔺🟥|Name 3 shapes.|circle, square, triangle…
1|🦈🐙|Name 3 animals that live in the ocean.|shark, whale, octopus…
2|🥦🥕|Name 3 vegetables.|carrot, broccoli, corn…
2|🎸🥁|Name 3 musical instruments.|guitar, drum, piano…
2|🔨🔧|Name 3 tools.|hammer, saw, wrench…
2|⚽🏀|Name 3 sports.|any three
2|🌧️☀️|Name 3 kinds of weather.|rain, snow, sun…
2|🍳🥄|Name 3 things in a kitchen.|any three
2|🧀🥛|Name 3 foods made from milk.|cheese, yogurt, ice cream…
3|🪐🌍|Name 3 planets.|Mars, Saturn, Earth…
3|🦎🐍|Name 3 reptiles.|snake, lizard, turtle…
3|😀😢|Name 3 emotions besides happy and sad.|angry, nervous, proud…
3|🗺️|Name 3 countries.|any three`},
{ id:'odd', name:'Which one doesn’t belong?', group:'Vocabulary', kw:'categories odd one out exclude reasoning association', cards:`
1|🐶🐱🍕🐰|Which one doesn’t belong? Why?|pizza: the others are animals
1|🍎🍌🍇🚗|Which one doesn’t belong? Why?|car: the others are fruit
1|👕👖🧦🐟|Which one doesn’t belong? Why?|fish: the others are clothes
1|🚗🚌🚚🎂|Which one doesn’t belong? Why?|cake: the others are vehicles
1|⚽🏀🎾🥄|Which one doesn’t belong? Why?|spoon: the others are balls
1|☀️🌙⭐👟|Which one doesn’t belong? Why?|shoe: the others are in the sky
2|🐟🐙🦈🐔|Which one doesn’t belong? Why?|chicken: the others live in the sea
2|🎸🥁🎻🔨|Which one doesn’t belong? Why?|hammer: the others make music
2|🥕🥦🌽🍰|Which one doesn’t belong? Why?|cake: the others are vegetables
2|🦅🦆🦉🐴|Which one doesn’t belong? Why?|horse: the others are birds
2|🧤🧣⛸️🏖️|Which one doesn’t belong? Why?|beach: the others are for winter
2|✈️🚁🚀🚂|Which one doesn’t belong? Why?|train: the others fly
3|🐝🦋🐞🕷️|Which one doesn’t belong? Why?|spider: it has 8 legs and isn’t an insect
3|🐳🐬🦈🦭|Which one doesn’t belong? Why?|shark: it is a fish, the others are mammals
3|🍦🧊⛄🍲|Which one doesn’t belong? Why?|soup: the others are cold`},
{ id:'desc', name:'Describe it', group:'Vocabulary', kw:'describing attributes adjectives function parts object description', cards:`
1|🍎|Describe it: color, shape, taste.|red, round, sweet, crunchy, a fruit
1|⛄|Describe it: color, parts, how it feels.|white, round, cold, carrot nose
1|🍕|Describe it: shape, parts, taste.|triangle, cheese, crust, yummy
1|🐘|Describe it: size, color, parts.|big, gray, trunk, big ears
1|🚲|Describe it: parts and what it does.|wheels, pedals, you ride it
1|🎈|Describe it: color, shape, what it does.|round, light, floats, pops
2|🦒|Give 3 clues so a friend could guess it.|animal, very tall, long neck, spots
2|☂️|Give 3 clues so a friend could guess it.|you hold it, keeps rain off, opens and closes
2|🍿|Give 3 clues so a friend could guess it.|snack, crunchy, pops, movies
2|🎸|Give 3 clues so a friend could guess it.|instrument, strings, you strum it
2|🌵|Give 3 clues so a friend could guess it.|plant, desert, prickly, green
2|🐙|Give 3 clues so a friend could guess it.|ocean animal, eight arms, squishy
3|🔭|Describe its category, function and parts.|a tool, for seeing far away, tube and lenses
3|🌋|Describe its category, look and what happens.|a mountain, it can erupt, lava
3|🧭|Describe its category, function and parts.|a tool, shows direction, needle`},
{ id:'compare', name:'Same and different', group:'Vocabulary', kw:'compare contrast similarities differences', cards:`
1|🐱🐶|How are these the same? How are they different?|both pets; one meows, one barks
1|🍎🍊|How are these the same? How are they different?|both fruit; different color and taste
1|🚗🚌|How are these the same? How are they different?|both have wheels; a bus carries more people
1|☀️🌙|How are these the same? How are they different?|both in the sky; day and night
2|🦋🐦|How are these the same? How are they different?|both fly; insect and bird
2|✏️🖍️|How are these the same? How are they different?|both draw; a crayon is wax
2|🐢🐌|How are these the same? How are they different?|both slow with shells; reptile and mollusk
2|🎸🎻|How are these the same? How are they different?|both have strings; strum and bow
2|⛵🚢|How are these the same? How are they different?|both float; wind and engine
3|📖🎬|How are these the same? How are they different?|both tell stories; reading and watching
3|🐸🦎|How are these the same? How are they different?|both small and cold-blooded; amphibian and reptile
3|🌪️🌋|How are these the same? How are they different?|both natural and dangerous; weather and lava`},
{ id:'multi', name:'Words with two meanings', group:'Vocabulary', kw:'multiple meaning words homonyms homographs vocabulary', cards:`
1|🦇⚾|Tell me two meanings of “bat”.|the flying animal; the stick for baseball
1|💍🔔|Tell me two meanings of “ring”.|jewelry; the sound a bell makes
2|🐕🌳|Tell me two meanings of “bark”.|the sound a dog makes; the outside of a tree
2|🌊👋|Tell me two meanings of “wave”.|water in the ocean; moving your hand hello
2|⌚👀|Tell me two meanings of “watch”.|a small clock; to look at something
2|💡🪶|Tell me two meanings of “light”.|not dark; not heavy
2|🪰✈️|Tell me two meanings of “fly”.|an insect; to move through the air
2|🐟⚖️|Tell me two meanings of “scale”.|on a fish; for weighing things
2|🦆🙇|Tell me two meanings of “duck”.|a bird; to bend down fast
2|💅🔨|Tell me two meanings of “nail”.|on your finger; what a hammer hits
2|🌴✋|Tell me two meanings of “palm”.|a tree; the inside of your hand
3|🏦🏞️|Tell me two meanings of “bank”.|a place for money; the side of a river
3|🌸🏃|Tell me two meanings of “spring”.|a season; to jump
3|🎁📅|Tell me two meanings of “present”.|a gift; right now`},

{ id:'prep', name:'Where is it? on, under, next to', group:'Understanding and thinking', kw:'prepositions spatial concepts on under in behind between next to above', cards:`
1|scene:on:🐱📦|Where is the cat?|on the box
1|scene:under:🐶🪑|Where is the dog?|under the chair
1|scene:next:🐸🍄|Where is the frog?|next to the mushroom
1|scene:above:🐝🌻|Where is the bee?|above the flower
1|scene:on:🐔🚌|Where is the chicken?|on the bus (on top!)
1|scene:next:🦆🚗|Where is the duck?|next to the car
1|scene:under:🐭🛏️|Where is the mouse?|under the bed
1|scene:behind:🦁🌳|Where is the lion?|behind the tree
1|scene:between:🐰🌲|Where is the rabbit?|between the trees
1|scene:behind:👻📦|Where is the ghost?|behind the box
1|scene:between:🐷🚚|Where is the pig?|between the trucks
2|scene:above:🛸🏠|Where is the spaceship?|above (over) the house
2|scene:front:🐧🏠|Where is the penguin?|in front of the house
2|scene:front:🦖🏫|Where is the T-rex?|in front of the school
2|scene:on:🐮🏰|Where is the cow?|on top of the castle`},
{ id:'dir', name:'Following directions', group:'Understanding and thinking', kw:'following directions listening one step two step multi-step', cards:`
1|👏|Clap 3 times.|listener does it
1|👃|Touch your nose, then touch your toes.|2 steps
1|🐸|Hop like a frog, then sit down.|2 steps
1|🙆|Put your hands on your head and turn around.|2 steps
1|👋|Wave hello, then say your name.|2 steps
2|🦶|Stomp two times, clap once, then freeze.|3 steps
2|✋|Before you clap, touch your ear.|ear first, then clap
2|🐘|Make an elephant trunk, spin around, then say “toot toot”.|3 steps
2|👍|After you blink twice, give a thumbs up.|blink first, then thumbs up
2|👂|Touch your left ear with your right hand.|crosses over
3|🧠|Point to the ceiling, tap your knees twice, then whisper a color.|3 steps
3|🤔|If you had breakfast, clap. If not, stomp.|conditional
3|🔢|Count backward from 5, then name an animal, then smile.|3 steps`},
{ id:'infer', name:'Be a detective: make a guess', group:'Understanding and thinking', kw:'inferencing inference predicting reasoning clues', cards:`
1|🎂🎈|There are balloons, a cake and candles. What is happening?|a birthday party
1|🌧️👢|Sam has boots, a raincoat and an umbrella. What is the weather?|it is raining
1|🥱|Mia keeps yawning and rubbing her eyes. How does she feel?|tired
1|🍿🎬|It is dark. There is popcorn and a big screen. Where are we?|at the movies
2|🐶🦴|There are muddy paw prints on the clean floor. What happened?|a dog came in with muddy feet
2|🍪|The cookie jar is empty and Leo has crumbs on his face. What happened?|Leo ate the cookies
2|🚒|You hear a siren and see a red truck racing by. Where is it going?|to a fire or emergency
2|🏖️|Ana packs a towel, sunscreen and a bucket. Where is she going?|the beach
2|🧳✈️|Dad packed a suitcase and checked his ticket. What will he do?|go on a trip
2|🤧|Max has a red nose and a box of tissues. What is wrong?|he has a cold or allergies
3|📱😬|Jo checks her phone, gasps and runs out with one shoe on. What might have happened?|she is late or got big news
3|🏆😢|The team hung their heads as the other side cheered. What happened?|they lost the game
3|🕯️🔦|The lights went out and everyone looked for flashlights. What happened?|the power went out`},
{ id:'idiom', name:'Funny sayings (idioms)', group:'Understanding and thinking', kw:'idioms figurative language expressions sayings', cards:`
2|🐱🐶|It’s raining cats and dogs. What does it mean?|it is raining very hard
2|🍰|That test was a piece of cake. What does it mean?|it was very easy
2|🧊|Let’s break the ice. What does it mean?|help people start talking
2|🐝|She is as busy as a bee. What does it mean?|she is working hard
2|🦋|I have butterflies in my stomach. What does it mean?|I feel nervous
2|🫘|Don’t spill the beans! What does it mean?|don’t tell the secret
2|🥔|He is a couch potato. What does it mean?|he sits around a lot
2|👂|I’m all ears. What does it mean?|I’m listening carefully
3|🌙|That happens once in a blue moon. What does it mean?|very rarely
3|🐘|There’s an elephant in the room. What does it mean?|a big problem nobody is talking about
3|🦶|She got cold feet. What does it mean?|she got too nervous to do it
3|🪨|I’m stuck between a rock and a hard place. What does it mean?|both choices are bad
3|🐔|Don’t count your chickens before they hatch. What does it mean?|don’t plan on something until it happens
3|🔥|He added fuel to the fire. What does it mean?|he made a problem worse`},
{ id:'social', name:'What would you do?', group:'Understanding and thinking', kw:'social skills pragmatics feelings problem solving perspective', cards:`
1|😢|Your friend is crying. What could you say or do?|ask what’s wrong, offer help
1|🧸|Someone takes your toy. What could you say?|“Please give it back. I was using that.”
1|🙋|You need help in class. What do you do?|raise your hand and ask
1|🥤|You spill your drink. What do you do?|say sorry, clean it up
2|🎮|You lose a game. What could you say?|“Good game!”
2|👧👦|A new kid sits alone at lunch. What could you do?|invite them to sit with you
2|🎁|You get a gift you don’t like. What could you say?|“Thank you!” and be kind
2|😡|You feel really mad. What could you do to calm down?|breathe, take a break, talk
2|💬|Your friend keeps talking about trains. How do you join in?|ask a question about it
3|🤫|A friend tells you a secret that worries you. What do you do?|tell a trusted adult
3|😬|You disagree with your group’s idea. What could you say?|“I see it differently. What if we…”
3|📱|Someone posts something mean about a classmate. What do you do?|don’t share it, support them, tell an adult`},

{ id:'rhyme', name:'Rhyming', group:'Sounds in words', kw:'rhyme rhyming phonological awareness', cards:`
1|🐱|What rhymes with cat?|hat, bat, mat…
1|🐶|What rhymes with dog?|frog, log, fog…
1|⭐|What rhymes with star?|car, jar, far…
1|🐝|What rhymes with bee?|tree, key, knee…
1|🎂|What rhymes with cake?|snake, lake, bake…
1|🐻|What rhymes with bear?|chair, pear, hair…
1|🌙|What rhymes with moon?|spoon, balloon, soon…
1|🦊|What rhymes with fox?|box, socks, rocks…
1|🐭|What rhymes with mouse?|house, blouse…
1|👑|What rhymes with king?|ring, sing, wing…
2|🌸|What rhymes with flower?|shower, tower, power…
2|🧀|What rhymes with cheese?|bees, knees, sneeze…`},
{ id:'syll', name:'Long words: clap the beats', group:'Sounds in words', kw:'multisyllabic syllables phonological awareness long words', cards:`
1|🍌|Say it and clap the beats: banana|3 beats: ba-nan-a
1|🐘|Say it and clap the beats: elephant|3 beats: el-e-phant
1|🦕|Say it and clap the beats: dinosaur|3 beats: di-no-saur
1|🐙|Say it and clap the beats: octopus|3 beats: oc-to-pus
1|🦋|Say it and clap the beats: butterfly|3 beats: but-ter-fly
2|🐛|Say it and clap the beats: caterpillar|4 beats: cat-er-pil-lar
2|🍉|Say it and clap the beats: watermelon|4 beats: wa-ter-mel-on
2|🚁|Say it and clap the beats: helicopter|4 beats: hel-i-cop-ter
2|🐊|Say it and clap the beats: alligator|4 beats: al-li-ga-tor
2|🌡️|Say it and clap the beats: thermometer|4 beats: ther-mom-e-ter
2|🏍️|Say it and clap the beats: motorcycle|4 beats: mo-tor-cy-cle
3|🦛|Say it and clap the beats: hippopotamus|5 beats: hip-po-pot-a-mus
3|🥶|Say it and clap the beats: refrigerator|5 beats: re-frig-er-a-tor
3|🔬|Say it and clap the beats: microscopic|4 beats: mi-cro-scop-ic
3|🦏|Say it and clap the beats: rhinoceros|4 beats: rhi-noc-er-os`},
{ id:'firstsound', name:'First and last sounds', group:'Sounds in words', kw:'phonemic awareness initial final sound identification', cards:`
1|🐟|What is the first sound in fish?|f
1|🌞|What is the first sound in sun?|s
1|🐶|What is the last sound in dog?|g
1|🚌|What is the last sound in bus?|s
1|🧀|What is the first sound in cheese?|ch
1|🐑|What is the last sound in sheep?|p
1|👟|What is the first sound in shoe?|sh
1|🥛|What is the last sound in milk?|k
2|🐱|Say cat. Now change the c to h.|hat
2|🌧️|Say rain. Now change the r to tr.|train
2|🐌|Say snail. Now take away the s.|nail
2|🛑|Say top. Now put an s on the front.|stop`},
];
