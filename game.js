let strtbtn = document.querySelector("#strtbtn");
let hint = document.querySelector("#hint");
let box = document.querySelectorAll(".container");
let playAgain = document.querySelector("#playAgain");

let hints = [
    "A common red fruit that keeps the doctor away",
    "You sleep on this soft piece of furniture",
    "Opposite of dark",
    "Essential clear liquid for life",
    "Expression of happiness on your face",
    "You read its pages in a library",
    "Flat surface on legs; you work or eat at it",
    "Baked from flour and comes in a loaf",
    "A small furry animal that loves cheese",
    "Green living organism rooted in soil",
    "A wild cat with black stripes",
    "You write on this with a pencil",
    "A large grey animal with a trunk",
    "Round rubber thing you kick or throw in sports",
    "It wags its tail and barks",
    "Meows and purrs; a popular house pet",
    "A color that is a mix of red and white",
    "Hard natural material used in buildings",
    "A musical instrument with black and white keys",
    "Goes up and down; found on playgrounds",
    "A shape with three sides",
    "Worn around your wrist to tell time",
    "A bright star at the center of our solar system",
    "You look at your reflection in this",
    "A sweet treat made from cacao beans",
    "A yellow curved fruit",
    "A fast bird that flies long distances",
    "A vehicle that runs on tracks",
    "A body of slow water found in wetlands",
    "Falls from clouds on a rainy day",
    "A place where you go to learn",
    "You use this to cut food or whittle wood",
    "A cold white precipitation that falls in winter",
    "A shout of joy or encouragement from a crowd",
    "A medical professional who performs operations",
    "To combine two things into a single one",
    "A narrow passage between two buildings",
    "The flat cutting edge of a knife or sword",
    "A long pointed weapon used by medieval knights",
    "A hard outer covering of a crab or tortoise",
    "A sweet golden liquid produced by bees",
    "A sudden bright flash of light in a storm",
    "To hit someone with a closed fist",
    "A feeling of deep dread or anxiety",
    "An entrance lobby of a building",
    "The highest pointed tip of a mountain",
    "A signal light used to warn or attract attention",
    "A thin flat piece cut from a larger object",
    "A palm tree leaf that spreads like a fan",
    "A sudden sharp increase in electrical power",
    "Transparent material fitted into window frames",
    "A light midday meal between breakfast and dinner",
    "To move through water using your limbs",
    "A structure spanning water to allow crossing",
    "A tool made of a feather used for writing",
    "A thick woody vine climbing through jungles",
    "A musical study piece for one instrument",
    "Anger expressed openly and aggressively",
    "A small round mark or spot on something",
    "To sharply rotate around a fixed point",
    "A deep narrow canyon with steep rocky sides",
    "A small fast stream of water flowing downhill",
    "An outer garment worn in cold weather",
    "A protective cover placed over a book",
    "A flat floating platform used on water",
    "To slide uncontrollably on a slippery surface",
    "A self-evident truth accepted without proof",
    "A sudden violent muscle contraction",
    "A core belief or principle of a faith or group",
    "A brief written note or reminder",
    "An opening or connecting point in a network",
    "A feeling of dizziness or lightheadedness",
    "A rigid load-bearing framework in construction",
    "A small decorative badge pinned to clothing",
    "A person forced to leave their native country",
    "A period of economic stagnation and decline",
    "The path a planet traces around a star",
    "A layer of material woven from interlocking threads",
    "A pointed metal fastener driven through material",
    "A person who acts as a go-between for two parties",
    "A mark or stain that is difficult to remove",
    "A substance used to preserve or pickle food",
    "A system of coded symbols to represent language",
    "A mild and gentle wind or breeze",
    "A fragment of a broken ceramic or glass object",
    "The hard mineral deposit formed inside an oyster",
    "An upward current of warm air used by soaring birds",
    "The pointed tip at the top of a church tower",
    "A dried plum used in cooking or eating",
    "Strong winds blowing hard and steadily",
    "The science of heredity and genetic variation",
    "A written symbol representing a musical note",
    "A long deep cut or wound made by a blade",
    "A sudden loud cracking sound like a whip",
    "The sharp tip of a pin, thorn, or needle",
    "A thick irregular lump or mass of a substance",
    "A small hollow or indentation on a surface",
    "To curve or flex something out of its straight shape",
    "A sharp rocky ridge on a mountain summit",
    "A feeling of nervous unease or doubt"
];

let answers = [
    "apple",
    "futon",
    "light",
    "water",
    "smile",
    "novel",
    "table",
    "bread",
    "mouse",
    "plant",
    "tiger",
    "paper",
    "hippo",
    "balls",
    "hound",
    "tabby",
    "blush",
    "stone",
    "piano",
    "swing",
    "delta",
    "watch",
    "solar",
    "glass",
    "cocoa",
    "bunch",
    "swift",
    "train",
    "bayou",
    "drops",
    "grade",
    "knife",
    "flake",
    "cheer",
    "nurse",
    "merge",
    "alley",
    "blade",
    "lance",
    "shell",
    "honey",
    "flash",
    "punch",
    "dread",
    "foyer",
    "crest",
    "flare",
    "slice",
    "frond",
    "surge",
    "panes",
    "lunch",
    "crawl",
    "spans",
    "quill",
    "liana",
    "etude",
    "wrath",
    "speck",
    "pivot",
    "gorge",
    "brook",
    "cloak",
    "cover",
    "barge",
    "skids",
    "axiom",
    "spasm",
    "creed",
    "brief",
    "nexus",
    "giddy",
    "truss",
    "lapel",
    "exile",
    "slump",
    "orbit",
    "weave",
    "rivet",
    "envoy",
    "blots",
    "brine",
    "runes",
    "draft",
    "shard",
    "pearl",
    "therm",
    "spire",
    "prune",
    "gales",
    "genet",
    "clefs",
    "slash",
    "clack",
    "point",
    "clump",
    "notch",
    "bends",
    "arete",
    "qualm"
];

let count = 0;
let boxNumber = 0;
let typedWord = "";
let typeCount = -1;

function strtgame() {
    boxNumber = 0;
    typeCount = -1;
    typedWord = "";

    box.forEach(b => b.textContent = "");
    box.forEach(b => b.style.backgroundColor = "");
    box.forEach(b => b.style.backgroundImage = "");

    count = Math.floor(Math.random() * answers.length);
    hint.textContent = hints[count];
}

strtbtn.addEventListener("click", strtgame);

window.addEventListener("keypress", function (e) {
    if (typeCount >= box.length - 1) return;

    boxNumber++;
    typeCount++;
    box[typeCount].textContent = e.key;
    typedWord += e.key;

    if (boxNumber % 5 === 0) {
        if (typedWord === answers[count]) {
            hint.textContent = "Correct!";
            for (let i = 0; i < boxNumber; i++) {
                box[i].style.background = "radial-gradient(ellipse, rgba(124, 58, 237, 0.15) 0%, transparent 70%)";
            }
            setTimeout(() => strtgame(), 1000);
        } else {
            hint.textContent = "Wrong! Try again.";
            for (let i = 0; i < boxNumber; i++) {
                box[i].style.background = "radial-gradient(ellipse, rgba(124, 58, 237, 0.15) 0%, transparent 70%)";
            }
            setTimeout(() => wrngAnswer(), 1000);
        }
    }
    Check();
});

playAgain.addEventListener("click", function () {
    hints.splice(count, 1);
    answers.splice(count, 1);
    strtgame();
});

function wrngAnswer() {
    hint.textContent = hints[count];
    typedWord = "";
}

function Check() {
    let copyAnswer = answers[count].split('');
    let copyTypedWord = typedWord.split('');

    let currentIndex = copyTypedWord.length - 1;
    let currentChar = copyTypedWord[currentIndex];

    if (copyAnswer[currentIndex] === currentChar) {
        box[typeCount].style.backgroundColor = "green";
    } else if (copyAnswer.includes(currentChar)) {
        box[typeCount].style.backgroundColor = "yellow";
    } else {
        box[typeCount].style.backgroundColor = "gray";
    }
}
