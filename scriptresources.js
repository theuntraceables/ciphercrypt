
const alphabet = "abcdefghijklmnopqrstuvwxyz"
const main_alphabetlist = alphabet.split("")

var ismacbook = navigator.platform == "MacIntel";

function isALetter(key){
    if(main_alphabetlist.includes(key)){
        return true
    }
    else{
        if(alphabet.toUpperCase().split("").includes(key)){
            return true
        }
        else{
            return false
        }
    }
}


Math.randint = function(start,stop){
    return Math.floor(
        Math.random()*(stop-start+1)
    )+start
}
// based off of python random.randint()

var wins = localStorage.getItem("completed")
// console.log(wins)
if(wins == null){
    wins = []
}
else{
    wins = wins.split(" ")
    for(let i = 0; i < wins.length; i++){
        wins[i] = Number(wins[i])
    }
}
function reset_wins(){
    wins = []
    localStorage.removeItem("completed")
    victorylistbox.innerHTML = "";
    victoriesshowing = false;
}
function try_reset_wins(){
    if ((wins.length == 0 ? confirm("You haven't completed any sentences, reset anyways?") && confirm("If somehow the sentences you completed are inexplicably corrupted, this will reset that data.") : (confirm("Reset completed sentences?")) && confirm("This will clear ALL progress!") && confirm("You're sure you want to do this?") && confirm("Fully sure?") && confirm("Last chance to change your mind!"))) {
        reset_wins();
    }
}
function try_clear_everything() {
    var stringof_localstorage = getLocalStorageString();
    if (confirm(`Clear data (listed below)?\n${stringof_localstorage}`) && confirm("There's no turning back from this!")) {
        alert("Take one last look at the data you're destroying before you destroy it! This will be the last confirmation!");
        if (confirm(getLocalStorageString())) {
            localStorage.clear()
            alert("It is now gone you are never getting it back it's gone FOREVER DO YOU MISS IT IT'S TOO LATE YOUR DATA IS GONE")
            listLocalStorageToTheRespectiveElement();
        }
    }
    
}

function grindComplete() {
    localStorage.setItem("grinder", 'true');
    try {
        document.getElementById("grindmessage").style.removeProperty("display")
    } catch {}
}
function ungrind() {
    localStorage.removeItem("grinder");
    grinder = false;
    updateGrinder()
}
function updateGrinder() {
    if (grinder === 'true' || grinder === true) {
        grindComplete();
    } else {
        try {
            document.getElementById("grindmessage").style.display = 'none'
        } catch {}
    }
}
var grinder = localStorage.getItem("grinder")
updateGrinder()

/**
 * Note that this will give true if the variable is set to anything, including a function!
 */
function varDefined(varname) {
    try {
        eval(varname);
        return true;
    } catch (e) {
        return false;
    }
}
function isFunction(varname) {
    try {
        return typeof eval(varname) == typeof function(){};
    } catch (e) {
        return false;
    }
}
function isVariable(varname) {
    try {
        return typeof eval(varname) != typeof function(){};
    } catch (e) {
        return false;
    }
}
function quoteStringsAsNeeded(object) {
    if (typeof object == typeof "astring") {
        return `"${object}"`
    }
    return object;
}
function objectToString(object) {
    var returnvalue = "{"
    var first = true;
    for (const key in object) {
        returnvalue += (first ? "" : ", ") + quoteStringsAsNeeded(key) + ": " + quoteStringsAsNeeded(object[key]);
        first = false;
    }
    return returnvalue + "}";
}
function getLocalStorageString() {
    var returnValue = "(var) localStorage = {"
    var foundsomething = false;
    for (const key in localStorage) {
        if (key != "key" && key != "removeItem" && key != "length" && key != "getItem" && key != "clear" && key != "setItem") {
            returnValue += `${foundsomething ? "," : ""}\n        "${key}": "${localStorage[key]}"`
            foundsomething = true;
        }
    }
    if (!foundsomething) {
        returnValue += "\n        NONE FOUND"
    }
    returnValue += "\n}"
    return returnValue;
}
function sortObject(object) {
    return Object.fromEntries(Object.entries(object).sort());
}
function listLocalStorageToTheRespectiveElement() {
    try {
        document.getElementById("localstoragelister").innerText = objectToString(localStorage);
        alert
    } catch {}
}
listLocalStorageToTheRespectiveElement();


function update_wins(){
    if(abletosave){
        wins.push(sentence_index)
        localStorage.removeItem("completed")
        localStorage.setItem("completed",wins.join(" "))
        if(wins.length == aristocrat_sentences.length){
            alert("Congrats you somehow completed every available sentence you grinder!")
            alert("Sentence progress now resetting. You will get a 'trophy' as proof you got them all.")
            reset_wins()
            localStorage.setItem("grinder",'true')
        }
    }
}
var all_caps = false;

function toggle_forcecaps() {
    alert("You will need to refresh the page/re-run the cryptogram tool to update this change.")
    all_caps = !all_caps;
    set_forcecaps();
}

function detect_forcecaps() {
    if (localStorage.getItem("forceCaps") == null) {
        localStorage.setItem("forceCaps", "false");
    } else {
        all_caps = localStorage.getItem("forceCaps") === 'true';
    }
    document.getElementById("forcecaps_detector").checked = all_caps;
}
function set_forcecaps() {
    localStorage.setItem("forceCaps", String(all_caps));
}


if (varDefined("aristocrat_sentences")) {
    console.log(`Sentences remaining: ${aristocrat_sentences.length-wins.length} out of ${aristocrat_sentences.length} total.`)
    // console.log(wins)
}


const victorylistbox = document.getElementById("victorylist")

var victoriesshowing = false
if (!(window.location.href.split("#")[0].endsWith("index.html") || window.location.href.endsWith("/ciphercrypt/") || window.location.href.endsWith("/ciphercrypt"))) {
    window.onbeforeunload = function(event){
        this.event.preventDefault()
        event.returnValue = true
    }
}

function showvictories(){
    victoriesshowing = !victoriesshowing
    if(victoriesshowing){
        victorylistbox.innerHTML = `There are ${aristocrat_sentences.length} sentences total. You have completed ${wins.length} of them.`

        if(wins.length == 0){
            victorylistbox.innerHTML += "<br>Go and get them all!"
        }
        else{
        victorylistbox.innerHTML += "<br>Completed sentences listed below:<br>"
        }

        for(let i = 0; i < wins.length; i++){
            victorylistbox.innerHTML += `<b>ID ${wins[i]}</b>: "${aristocrat_sentences[wins[i]]}"`
            if(aristocrat_descs[wins[i]] != null){
                victorylistbox.innerHTML += `<br><i>Note(for ID ^^${wins[i]}^^) ${aristocrat_descs[wins[i]]}</i>`
            }
            if(i != wins.length-1){
                victorylistbox.innerHTML += "<br>"
            }
        }
    }
    else{
        victorylistbox.innerHTML = ''
    }
}

if (varDefined("aristocrat_sentences")) {
    var sentence_index;
    var cancontinue = false
    while(!cancontinue){
        if(wins.length == aristocrat_sentences.length){
            localStorage.removeItem("completed")
            wins = []
        }
        sentence_index = Math.randint(0,aristocrat_sentences.length-1)
        if(!wins.includes(sentence_index)){
            cancontinue = true
        }
    }
    var abletosave = true
    var urlarguments = ''
    if(this.location.href.split("?").length > 1){
        urlarguments = this.location.href.split("?")[1].replaceAll("%22","\"").replaceAll("%20"," ").split("&")
        console.log(urlarguments)
        for(let i = 0; i < urlarguments.length; i++){
            if(urlarguments[i].startsWith("sentence=")){
                sentence_index = Number(urlarguments[i].split("sentence=")[1])
            }
            else if(urlarguments[i].startsWith("id=")){
                sentence_index = Number(urlarguments[i].split("id=")[1])
            }
            else if(urlarguments[i].startsWith("sentenceid=")){
                sentence_index = Number(urlarguments[i].split("sentenceid=")[1])
            }
            else if(urlarguments[i].startsWith("index=")){
                sentence_index = Number(urlarguments[i].split("index=")[1])
            }
            else if(urlarguments[i].startsWith("sentenceindex=")){
                sentence_index = Number(urlarguments[i].split("sentenceindex=")[1])
            }
            else if(urlarguments[i].startsWith("sentence_index=")){
                sentence_index = Number(urlarguments[i].split("sentence_index=")[1])
            }
        }
    }
    if(wins.includes(sentence_index)){
        if(confirm("You've already completed this sentence before. Continue anyways?\nPress \"Cancel\" to get random new one instead.")){
            abletosave = false
        }
        else{
            window.onbeforeunload = function(){}
            window.location.replace(window.location.href.split("?")[0])
        }
    }
}

function removeallchars(thestring,bannedlist){
    var thestring = thestring.split("")
    for(let i = thestring.length-1; i > -1; i--){
        if(bannedlist.includes(thestring[i])){
            thestring.pop(i)
        }
    }
    return thestring.join("")
}

function forcetoletters(thestring){
    var thestring = thestring.split("")
    // console.log(thestring)
    for(let i = thestring.length-1; i > -1; i--){
        if(!isALetter(thestring[i])){
            thestring.splice(i,1)
        }
    }
    return thestring.join("")
}

function copylink(){
    navigator.clipboard.writeText(`${window.location.href.split("?")[0]}?id=${sentence_index}`)
}

var copiedvalue;
async function loadlink(){
    try {
        copiedvalue = await navigator.clipboard.read()
        for(let entry of copiedvalue){
            copiedvalue = (await entry.getType("text/plain")).text()
            copiedvalue.then(function(result){
                copiedvalue = result
                console.log(copiedvalue)
                if(copiedvalue.split(location.href.split("textencrypt/")[0].replaceAll("https://","")).length > 1){
                    window.location.replace(copiedvalue)
                }
            })
        }
    } catch (e){
        alert("Clipboard reading failed. This often happens on the first time when it asks for permission to read the clipboard, or if you are using the offline version.")
        console.log(e);
        
    }
    
}
try {
    document.getElementById("loadlink").addEventListener("click", loadlink)
} catch (e) {
    // console.log(e);
}


const letterfrequencyhtml = document.createElement("div")
letterfrequencyhtml.innerHTML = `E - 12.7%
T - 9.1%
A - 8.2%
O - 7.5%
I - 7.0%
N - 6.7%
S - 6.3%
H - 6.1%
R - 6.0%
D - 4.3%
L - 4.0%
U - 2.8%
C - 2.8%
M - 2.4%
W - 2.4%
F - 2.2%
G - 2.0%
Y - 2.0%
P - 1.9%
B - 1.5%
V - 0.98%
K - 0.77%
J - 0.16%
X - 0.15%
Q - 0.12%
Z - 0.074%
Obtained from <i><a href="https://en.wikipedia.org/wiki/Letter_frequency" target="_blank">here</a></i>
They don't add up to 100% for some reason?`.replaceAll("\n","<br>")
letterfrequencyhtml.classList.add("letterfrequencylister")
letterfrequencyhtml.id = 'letterfrequencylister'
var frequencyshowing = false
document.body.appendChild(letterfrequencyhtml)
letterfrequencyhtml.style.display = 'none'

var frequencybutton = null
try{
    frequencybutton = document.getElementById("letterfrequencybutton")
}
catch{
    frequencybutton = null
}

function toggleletterfrequencies(){
    frequencyshowing = !frequencyshowing
    if(frequencyshowing){
        if(frequencybutton != null){
            frequencybutton.innerText = 'Hide letter frequencies'
        }
        letterfrequencyhtml.style.removeProperty("display")
    }
    else{
        if(frequencybutton != null){
            frequencybutton.innerText = 'Show letter frequencies'
        }
        letterfrequencyhtml.style.display = 'none'
    }
}


function indexOfLetter(theletter){
    return main_alphabetlist.indexOf(theletter)
}


const calculator_modulescript = document.createElement("script")
// also made by me
calculator_modulescript.src = './calculatormodule.js'
document.body.appendChild(calculator_modulescript)



var keycooldown = 0;
const BASE_KEY_COOLDOWN = 15;
setInterval(() => {
    if(keycooldown > 0) {
        keycooldown--;
    }
}, 1);
function triggerCooldown(){
    if(keycooldown==0) {
        keycooldown = BASE_KEY_COOLDOWN;
        return true;
    } else {
    return false;
    }
}


const messages = {};

var message_id = 0;
function displayMessage(message, identifier="", rawhtml=false) {
    if(messageExists(identifier) && identifier != ""){
        return;
    }
    message_id++;
    var newelement = document.createElement("div");
    newelement.id = "message_" + message_id;
    newelement.classList.add("displayed_message");
    newelement.innerHTML = "<div id=\"contents_of_message_" + message_id + "\"></div><button onclick=\"removeMessage(" + message_id + ")\" title=\"Close\">X</button>"
    newelement["data-property"] = identifier;
    document.body.appendChild(newelement);
    messages[message_id] = {thing:newelement,identifier:identifier};
    var theelementtoedit = document.getElementById("contents_of_message_" + message_id);
    if (rawhtml) {
        theelementtoedit.innerHTML = message.replaceAll("\n","<br>");
    } else {
        theelementtoedit.innerText = message;
    }
}
function removeMessage(id) {
    document.body.removeChild(messages[id].thing);
    delete messages[id];
}
function messageExists(identifier) {
    for (const element in messages) {
        if(messages[element].identifier == identifier) {
            return true;
        }
    }
    return false;
}
var aristocrat_key = {}
function resetAristocratKey() {
    aristocrat_key = {};
}
function getSortedKey() {
    var returnvalue = {}
    for(let key in aristocrat_key){
        returnvalue[aristocrat_key[key]] = key
    }
    return sortObject(returnvalue);
}
function keyBlock(perline=13) {
    var returnvalue = "";
    var index = -1;
    var sortedthing = getSortedKey();
    for (const letter in sortedthing) {
        if (++index == perline) {
            index = 0;
            returnvalue += "\n"
        }
        if (index > 0) {
            returnvalue += '&nbsp;&nbsp;&nbsp;'
        }
        returnvalue += `<p style="color: rgb(161, 86, 29);">${letter}</p> -> <p style="color: blue;">${sortedthing[letter]}</p>`;
    }
    return returnvalue;
}

function revealSolution() {
    displayMessage(isVariable("aristocrat_key") ? (solution + "\n" + keyBlock(6)) : solution, "cheating_message", true);
}
function showKeyShortcuts() {
    displayMessage(
        "Press " + (ismacbook ? "option" : "alt") + " + c to toggle calculator (I added it because I can).",
        "keyboard_shortcuts_message"
    )
}