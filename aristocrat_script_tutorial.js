"use strict";

window.onbeforeunload = function(event){}
document.addEventListener("contextmenu",function(event){event.preventDefault()})

console.log("Welcome to the Aristocrat (K1) Tutorial. You shouldn't need the console open.")

var solution = "Welcome, I hope you'll like the ciphertext practice machine, it's here to help. It took me a while to make."


var tutorial_step = 'intro'

function returntomain(){
    if(!winned){
        if(confirm("End tutorial progress and return to main page?")){
            window.location.replace("./index.html")
        }
    }
    else{
        window.location.replace("./index.html")
    }
}

function rerun(){
    if(confirm("Reset tutorial?")){
        window.location.reload()
    }
}



var untouched_color = '#0addd3'
document.getElementById("promptboxmain").style.color = untouched_color



encrypt_alphabet()
console.log("Expand thing below to view key")
var SpoilerHider1 = {
    Info:"Expand this to view key!",
    Key:{}
}
for(let key in aristocrat_key){
    SpoilerHider1.Key[aristocrat_key[key]] = key
}
console.log(SpoilerHider1)
console.log("Expand thing above to view key")

var encrypt_aristocrat = encryptToAristocrat(solution)



var letter_occurences = {}
for(let i = 0; i < main_alphabetlist.length; i++){
    letter_occurences[main_alphabetlist[i]] = 0
}

var encrypt_list = encrypt_aristocrat.split("")
for(let i = 0; i < encrypt_list.length; i++){
    if(isALetter(encrypt_list[i])){
        letter_occurences[encrypt_list[i].toLowerCase()]++
    }
}
// console.log(letter_occurences)


// console.log(encryptToAristocrat("I am here in your face IIII"))


var promptboxmain = document.getElementById("promptboxmain")
promptboxmain.innerText = encrypt_aristocrat



const trybeat_box = document.getElementById("trybeat")
trybeat_box.innerText = encrypt_aristocrat
function update_trybeat(){
    trybeat_box.style.removeProperty("font-weight")
    trybeat_box.style.removeProperty("color")
    var trysolve_list = encrypt_aristocrat.split("")
    var original_trysolve_list = encrypt_aristocrat.split("")
    var temp_key = {}
    for(let i = 0; i < main_alphabetlist.length; i++){
        var quick_inputvalue = input_boxes[main_alphabetlist[i]].getElementsByTagName('textarea')[0].value
        if(quick_inputvalue == '' || quick_inputvalue == ' '){
            quick_inputvalue = main_alphabetlist[i]
        }
        temp_key[main_alphabetlist[i]] = quick_inputvalue
    }
    for(let i = 0; i < trysolve_list.length; i++){
        if(main_alphabetlist.includes(trysolve_list[i].toLowerCase())){
            var upperCase = false
            if(isUpper(trysolve_list[i])){
                upperCase = true
            }
            trysolve_list[i] = temp_key[trysolve_list[i].toLowerCase()]
            if(upperCase){
                trysolve_list[i] = trysolve_list[i].toUpperCase()
            }
        }
    }
    var tried_solution = trysolve_list.join("")
    trybeat_box.innerHTML = ''
    reset_reds()
    var showedonce = []
    var showedtwice = []
    for(let letter in input_boxes){
        let theletter = input_boxes[letter].getElementsByTagName("textarea")[0].value
        if(showedonce.includes(theletter)){
            if(!showedtwice.includes(theletter)){
                showedtwice.push(theletter)
            }
        }
        else{
            showedonce.push(theletter)
        }
    }
    for(let i in showedtwice){
        if(showedtwice[i] != ''){
            for(let letter in input_boxes){
                if(input_boxes[letter].getElementsByTagName("textarea")[0].value == showedtwice[i]){
                    letter_color(letter,'red')
                    input_boxes[letter].getElementsByTagName("textarea")[0].style.color = 'red'
                }
            }
        }
    }
    for(let i = 0; i < trysolve_list.length; i++){
        var quick_element = document.createElement("p")
        if(trysolve_list[i] === original_trysolve_list[i]){
            if(isALetter(trysolve_list[i])){
                if(input_boxes[trysolve_list[i].toLowerCase()].getElementsByTagName("textarea")[0].value == ''){
                    quick_element.style.fontWeight = 'bold'
                    quick_element.style.color = untouched_color
                }
                else{
                    quick_element.style.color = 'red'
                    letter_color(trysolve_list[i].toLowerCase(),'red')
                    input_boxes[trysolve_list[i].toLowerCase()].getElementsByTagName("textarea")[0].style.color = 'red'
                }
            }
        }
        if(showedtwice.includes(trysolve_list[i].toLowerCase())){
            quick_element.style.color = 'red'
        }
        quick_element.innerText = tried_solution[i]
        if(isALetter(tried_solution[i])){
            if(tried_solution[i] == original_trysolve_list[i] && tried_solution[i] != input_boxes[trysolve_list[i].toLowerCase()].getElementsByTagName("textarea")[0].value){
                quick_element.innerText = '_'
            }
        }

        trybeat_box.appendChild(quick_element)
    }
    if(tried_solution == solution){
        you_won()
    }

}

function reset_reds(){
    for(let letter in input_boxes){
        input_boxes[letter].getElementsByTagName("p")[0].style.color = 'black'
        if(input_boxes[letter].getElementsByTagName("textarea")[0].style.color != 'gray'){
            input_boxes[letter].getElementsByTagName("textarea")[0].style.color = 'black'
        }
    }
}
function letter_color(letter,color='red'){
    var quick_list = trybeat_box.getElementsByTagName("p")
    for(let i in quick_list){
        if(quick_list[i].innerText == letter){
            quick_list[i].style.color = color
        }
    }
    input_boxes[letter].getElementsByTagName("p")[0].style.color = color
}


var winned = false


function you_won(){
    document.getElementById("promptboxmain").style.removeProperty("color")
    input_boxes['a'].getElementsByTagName("textarea")[0].select()
    input_boxes['a'].getElementsByTagName("textarea")[0].blur()
    winned = true
    canedit = false
    document.getElementById("youwon").style.display = 'block'
    document.getElementById("trybeat").style.display = 'none'
    promptboxmain.innerText = solution
    setTimeout(function(){
        for(let letter in input_boxes){
            input_boxes[letter].getElementsByTagName("textarea")[0].readOnly = "true"
        }
        document.getElementById("descriptionbox").innerHTML = `<b>Congratulations, you have completed the tutorial. Now go complete a puzzle without my help.</b>`
        document.getElementById("descriptionwrapper").style.removeProperty("display")
        document.body.removeChild(document.getElementById("removemeonwin"))
        document.body.removeChild(document.getElementById("deletemeonwin"))
    },50)
}

document.getElementById("descriptionwrapper").style.display = 'none'

var canedit = true


var SpoilerHider = {
    Info:"Expand this to view solution!",
    Solution:[null]
}
SpoilerHider.Solution[0] = solution
console.log("Expand thing below to view solution")
console.log(SpoilerHider)
console.log("Expand thing above to view solution")



const input_boxes = {}
const answering_box = document.getElementById("answering_box")

answering_box.addEventListener("contextmenu", function(event){event.preventDefault()})

// creation of the boxes
for(let letter in aristocrat_key){
    input_boxes[letter] = document.createElement("div")
    input_boxes[letter].classList.add("input_boxes")
    let quicktext = document.createElement("p")
    quicktext.innerText = letter
    input_boxes[letter].appendChild(
        quicktext
    )
    let quicktextbox = document.createElement("textarea")
    quicktextbox.id = `input_box_${letter}`
    quicktextbox.maxLength = '1'
    quicktextbox.classList.add("input_box")
    quicktextbox.classList.add("tutorial_input_box")


    input_boxes[letter].appendChild(quicktextbox)
    let frequencylabel = document.createElement("p")
    frequencylabel.innerText = String(letter_occurences[letter])
    if(frequencylabel.innerText == '0'){
        frequencylabel.style.color = 'gray'
        input_boxes[letter].getElementsByTagName("textarea")[0].style.color = 'gray'
    }
    frequencylabel.classList.add("occurrence_label")
    input_boxes[letter].appendChild(frequencylabel)
    answering_box.appendChild(input_boxes[letter])
    if(letter == 'm'){
        answering_box.appendChild(document.createElement("br"))
        answering_box.appendChild(document.createElement("br"))
        answering_box.appendChild(document.createElement("br"))
        answering_box.appendChild(document.createElement("br"))
        answering_box.appendChild(document.createElement("br"))
    }
    input_boxes[letter].addEventListener("keydown",function(event){keydown(this,event)})

}

var aletter = ''
var bletter = ''
var cletter = ''
var dletter = ''
var eletter = ''
var fletter = ''
var gletter = ''
var hletter = ''
var iletter = ''
var jletter = ''
var kletter = ''
var lletter = ''
var mletter = ''
var nletter = ''
var oletter = ''
var pletter = ''
var qletter = ''
var rletter = ''
var sletter = ''
var tletter = ''
var uletter = ''
var vletter = ''
var wletter = ''
var xletter = ''
var yletter = ''
var zletter = ''

const redhinttext = document.getElementById("redhint")

var ydone = false
var udone = false

for(let letter in aristocrat_key){
    if(letter != 'e' && letter != 'y' && letter != 'u'){
        eval(`${letter}letter = aristocrat_key["${letter}"]`)
        input_boxes[aristocrat_key[letter]].getElementsByTagName("textarea")[0].addEventListener("click",function(event){
            if(tutorial_step == `await_${letter}`){
                tutorial_step = `typefor${letter}`
                redhinttext.innerText = `Type "${letter}"`
            }
        })
    }
    else if(letter == 'e'){
        eletter = aristocrat_key[letter]
        input_boxes[aristocrat_key[letter]].getElementsByTagName("textarea")[0].addEventListener("click",function(event){
            if(tutorial_step == "intro"){
                tutorial_step = "typefore"
                redhinttext.innerText = "Type \"e\""
            }
        })
    }
    else if(letter == 'u'){
        uletter = aristocrat_key[letter]
        input_boxes[aristocrat_key[letter]].getElementsByTagName("textarea")[0].addEventListener("click",function(event){
            if(tutorial_step == 'await_dual' && udone == false){
                tutorial_step = "typeforu"
                redhinttext.innerText = "Type \"u\""
            }
        })
    }
    else if(letter == 'y'){
        yletter = aristocrat_key[letter]
        input_boxes[aristocrat_key[letter]].getElementsByTagName("textarea")[0].addEventListener("click",function(event){
            if(tutorial_step == 'await_dual' && ydone == false){
                tutorial_step = "typefory"
                redhinttext.innerText = "Type \"y\""
            }
        })
    }
}


function tutorial_fontsize(fontsize){
    var fontsize = String(fontsize)
    fontsize = fontsize.split("px")[0]
    document.documentElement.style.setProperty('--tutorial_fontsize',`${fontsize}px`)
}

function tutorial_text(text){
    var text = text.replaceAll("~u~","<untouched>").replaceAll("~/u~","</untouched>")
    // console.log(text)
    document.getElementById("tutorialprompt").innerHTML = `<span>${text}</span>`
}


function clearall(){
    if(!winned){
        for(let letter in input_boxes){
            input_boxes[letter].getElementsByTagName("textarea")[0].innerText = ''
        }
        update_trybeat()
    }
}
const bannedKeys = [
    'Tab','`','=','-','1','2','3','4','5','6','7','8','9','0',
    '~','!','@','#','$','%','^','&','*','(',')','_','+','[',']',
    '\\','|',',','<','.','>','/','?','\'','"',';',':','{','}','\n'
]

document.addEventListener("keydown",function(event){
    if(bannedKeys.includes(event.key)){
        event.preventDefault()
    }
    if(event.key == '`' || event.key == '1'){
        input_boxes['a'].getElementsByTagName("textarea")[0].select()
    }
    else if(event.key == '9' || event.key == '0'){
        input_boxes['z'].getElementsByTagName("textarea")[0].select()
    }
})

var pressedshift = false

document.addEventListener("keyup",function(event){
    if(event.key == 'Shift'){
        pressedshift = false
    }
})



function keydown(htmlelement,event){
    if(!triggerCooldown()) {
        return;
    }
    var key = event.key
    var letterindex = htmlelement.getElementsByTagName("p")[0].innerText
    if(tutorial_step == 'intro' || (tutorial_step == 'typefore' && letterindex != eletter)){
        event.preventDefault()
        redhinttext.innerText = `Click the "${eletter}" box.`
        return
    }
    else if(tutorial_step.split("wait").length > 1){
        event.preventDefault()
        return
    }
    else if(tutorial_step.split("for").length > 1 && letterindex != eval(`${tutorial_step.split("for")[1]}letter`)){
        event.preventDefault()
        return
    }
    if(tutorial_step == 'typefore' && letterindex == eletter && key == 'e'){
        tutorial_fontsize(15)
        tutorial_text(
            `Nice job, you can see that every instance of "~u~${eletter}~/u~" in the encrypted sentence has<br>been swapped with`
            +" \"e\" in the solving sentence below it!<br>"
            +"The goal is to have each letter swapped with its corresponding \"key\" letter, to create"
            +"<br>a readable sentence with no grammar or spelling errors!<br>"
            +"Of course, sometimes on official tests the complete sentences will sometimes intentionally have spelling/grammar errors,"
            +"<br>but that's unfair and I wouldn't do that to you (on purpose)."
            +"<br><br>Up next, the second most common letter in the alphabet is \"t\"."
            +`<br>Often the letter that appears second most (in this case ~u~${tletter}~/u~) is \"t\".`
            +`<br>Click the \"~u~${tletter}~/u~\" box and type \"t\".`
        )
        tutorial_step = 'await_t'
        redhinttext.innerText = `Now click the "${tletter}" box`
    }
    else if(tutorial_step == 'typefort' && letterindex == tletter && key == 't'){
        tutorial_fontsize(15)
        tutorial_text(
            `Good. The rest of the letters are like this.`
            +"<br>You can guess letters in ways other than simple frequencies as well.<br>"
            +`As you can see here, the second word in the sentence (\"~u~${iletter.toUpperCase()}~/u~\") is only 1 letter long.`
            +"<br>In the English language, there are only 2 1-letter words: \"I\" and \"a\".<br>"
            +`Since \"~u~${iletter.toUpperCase()}~/u~\" is uppercase but isn't starting the sentence, we know it is \"I\",`
            +"<br>since the word \"I\" is always capitalized and that's the only possible reason \"~u~" + iletter.toUpperCase() + "~/u~\""
            +" is being capitalized.<br><i>Note that sentences will typically be in all caps for official tests, this is just because I needed ideas for the tutorial!<br>"
            +"Typically you will go by letter frequencies instead (a is slightly more common than i).</i><br>"
            +`Click the "~u~${iletter}~/u~" box and type "i".`
        )
        tutorial_step = 'await_i'
        redhinttext.innerText = `Now click the "${iletter}" box`
    }
    else if(tutorial_step == 'typefori' && letterindex == iletter && key == 'i'){
        tutorial_fontsize(15)
        tutorial_text(
            `There's another 1-letter word as well, "~u~${aletter}~/u~" (fourth-last word).<br>`
            +"Since \"i\" is already taken(each letter gets 1 key letter), we know this is \"a\"."
            +`<br>Click the "~u~${aletter}~/u~" box and type "a".`
        )
        tutorial_step = 'await_a'
        redhinttext.innerText = `Now click the "${aletter}" box`
    }
    else if(tutorial_step == 'typefora' && letterindex == aletter && key == 'a'){
        tutorial_fontsize(15)
        tutorial_text(
            `Nice. Another way to determine the key is by common words.<br>`
            +`The sixth word of the phrase, "~u~${tletter}${hletter}${eletter}~/u~", has so far been decrypted to "t~u~_~/u~e".`
            +"<br>When a three-letter word starts with \"t\" and ends with \"e\", it almost always has \"h\" in the middle,"
            +"<br>since \"the\" is a really common word."
            +`<br>Click the "~u~${hletter}~/u~" box and type "h".`
        )
        tutorial_step = 'await_h'
        redhinttext.innerText = `Now click the "${hletter}" box`
    }
    else if(tutorial_step == 'typeforh' && letterindex == hletter && key == 'h'){
        tutorial_fontsize(15)
        tutorial_text(
            `Okay, now notice how the second-last word is "~u~${tletter}${oletter}~/u~",`
            +`<br>and has decrypted to "t~u~_~/u~". The only letter that can follow "t" in a 2-letter word is "o",`
            +"<br>since \"to\" is the only 2-letter word starting with \"t\"."
            +`<br>Click the "~u~${oletter}~/u~" box and type "o".`
        )
        tutorial_step = 'await_o'
        redhinttext.innerText = `Now click the "${oletter}" box`
    }
    else if(tutorial_step == 'typeforo' && letterindex == oletter && key == 'o'){
        tutorial_fontsize(15)
        tutorial_text(
            `The first word after the comma is "~u~${iletter}${tletter}'${sletter}~/u~",`
            +`<br>and has decrypted so far to "it'~u~_~/u~". It could be either "it'd" or "it's",`
            +"<br>and since \"it'd\" isn't very common, let's go with \"it's\"."
            +"<br>Guessing like this is a big part in text ciphers like the aristocrat."
            +`<br>Click the "~u~${sletter}~/u~" box and type "s".`
        )
        tutorial_step = 'await_s'
        redhinttext.innerText = `Now click the "${sletter}" box`
    }
    else if(tutorial_step == 'typefors' && letterindex == sletter && key == 's'){
        tutorial_fontsize(15)
        tutorial_text(
            `The third-last word before the period is "~u~${hletter}${eletter}${rletter}${eletter}~/u~",`
            +`<br>and has decrypted so far to "he~u~_~/u~e". Hopefully you are able to figure out this word is "here".`
            +`<br>Click the "~u~${rletter}~/u~" box and type "r".`
        )
        tutorial_step = 'await_r'
        redhinttext.innerText = `Now click the "${rletter}" box`
    }
    else if(tutorial_step == 'typeforr' && letterindex == rletter && key == 'r'){
        tutorial_fontsize(15)
        tutorial_text(
            `Next, look at the third word, "~u~${hletter}${oletter}${pletter}${eletter}~/u~".`
            +`<br>So far it has become "ho~u~_~/u~e", and can either be "hole" or "hope".`
            +`<br>"hope" is a much more common word, so let's go with that.`
            +`<br>Click the "~u~${pletter}~/u~" box and type "p".`
        )
        tutorial_step = 'await_p'
        redhinttext.innerText = `Now click the "${pletter}" box`
    }
    else if(tutorial_step == 'typeforp' && letterindex == pletter && key == 'p'){
        tutorial_fontsize(15)
        tutorial_text(
            `The sixth-last word, "~u~${hletter}${eletter}${lletter}${pletter}~/u~", is now "he~u~_~/u~p".<br>`
            +`This word must be "help", so click the "~u~${lletter}~/u~" box and type "l".`
        )
        tutorial_step = 'await_l'
        redhinttext.innerText = `Now click the "${lletter}" box`
    }
    else if(tutorial_step == 'typeforl' && letterindex == lletter && key == 'l'){
        tutorial_fontsize(15)
        tutorial_text(
            `Notice how the third-last word is "~u~${wletter}${hletter}${iletter}${lletter}${eletter}~/u~"?`
            +`<br>This word ("~u~_~/u~hile") is almost certainly going to be "while".<br>`
            +`<br>Click the "~u~${wletter}~/u~" box and type "w".`
        )
        tutorial_step = 'await_w'
        redhinttext.innerText = `Now click the "${wletter}" box`
    }
    else if(tutorial_step == 'typeforw' && letterindex == wletter && key == 'w'){
        tutorial_fontsize(15)
        tutorial_text(
            `See the eighth word, "~u~${pletter}${rletter}${aletter}${cletter}${tletter}${iletter}${cletter}${eletter}~/u~"?`
            +`<br>Currently it is "pra~u~_~/u~ti~u~_~/u~e", and you hopefully can tell that is "practice".`
            +`<br>Click the "~u~${cletter}~/u~" box and type "c".`
        )
        tutorial_step = 'await_c'
        redhinttext.innerText = `Now click the "${cletter}" box`
    }
    else if(tutorial_step == 'typeforc' && letterindex == cletter && key == 'c'){
        tutorial_fontsize(15)
        tutorial_text(
            `The first word, "~u~${wletter.toUpperCase()}${eletter}${lletter}${cletter}${oletter}${mletter}${eletter}~/u~", is now `
            +`"Welco~u~_~/u~e".<br>`
            +`This will become "Welcome". Click the "~u~${mletter}~/u~" box and type "m".`
        )
        tutorial_step = 'await_m'
        redhinttext.innerText = `Now click the "${mletter}" box`
    }
    else if(tutorial_step == 'typeform' && letterindex == mletter && key == 'm'){
        tutorial_fontsize(15)
        tutorial_text(
            `The fifth word, "~u~${lletter}${iletter}${kletter}${eletter}~/u~", has now been decrypted to "li~u~_~/u~e".`
            +`<br>It could be "lime" or "like", and "like" is much more common, so let's go with "like".`
            +`<br>Click the "~u~${kletter}~/u~" box and type "k".`
        )
        tutorial_step = 'await_k'
        redhinttext.innerText = `Now click the "${kletter}" box`
    }
    else if(tutorial_step == 'typefork' && letterindex == kletter && key == 'k'){
        tutorial_fontsize(15)
        tutorial_text(
            `Now, the fourth word is "~u~${yletter}${oletter}${uletter}~/u~'~u~${lletter}${lletter}~/u~".`
            +`<br>You've gotten it down to "~u~_~/u~o~u~_~/u~'ll" so far.`
            +`<br>A 5-letter contraction (word containing an apostrophe/single quote) ending in "ll" will probably be either`
            +`<br>"she'll" or "you'll", and since the letters within "she'll" have already been used, it has to be "you'll".`
            +`<br>Click the "~u~${yletter}~/u~" box and type "y" or click the "~u~${uletter}~/u~" box and type "u".`
        )
        tutorial_step = 'await_dual'
        redhinttext.innerText = `Now click the "${yletter}" or "${uletter}" box`
    }
    else if(tutorial_step == 'typeforu' && letterindex == uletter && key == 'u'){
        tutorial_fontsize(15)
        udone = true
        if(ydone){
            tutorial_text(
                `Good. Now look at the seventh word, "~u~${cletter}${iletter}${pletter}${hletter}${eletter}${rletter}${tletter}${eletter}${xletter}${tletter}~/u~".`
                +`<br>It is decrypted to "cipherte~u~_~/u~t". This would be "ciphertext".`
                +`<br>Click the "~u~${xletter}~/u~" button and type "x".`
            )
            tutorial_step = 'await_x'
            redhinttext.innerText = `Now click the "${xletter}" box`
        }
        else{
            tutorial_step = 'await_dual'
            redhinttext.innerText = `Now click the "${yletter}" box`
        }
    }
    else if(tutorial_step == 'typefory' && letterindex == yletter && key == 'y'){
        tutorial_fontsize(15)
        ydone = true
        if(udone){
            tutorial_text(
                `Good. Now look at the seventh word, "~u~${cletter}${iletter}${pletter}${hletter}${eletter}${rletter}${tletter}${eletter}${xletter}${tletter}~/u~".`
                +`<br>It is decrypted to "cipherte~u~_~/u~t". This would be "ciphertext".`
                +`<br>Click the "~u~${xletter}~/u~" button and type "x".`
            )
            tutorial_step = 'await_x'
            redhinttext.innerText = `Now click the "${xletter}" box`
        }
        else{
            tutorial_step = 'await_dual'
            redhinttext.innerText = `Now click the "${uletter}" box`
        }
    }
    else if(tutorial_step == 'typeforx' && letterindex == xletter && key == 'x'){
        tutorial_fontsize(15)
        tutorial_text(
            `<big>On to the last.</big>`
            +`<br>The ninth word, "~u~${mletter}${aletter}${cletter}${hletter}${iletter}${nletter}${eletter}~/u~" (now "machi~u~_~/u~e"),`
            +`<br>will become "machine" (as you hopefully already guessed).`
            +`Click the "~u~${nletter}~/u~" box and type "n".`
        )
        tutorial_step = 'await_n'
        redhinttext.innerText = `Now click the "${nletter}" box`
    }
    else if(tutorial_step == 'typeforn' && letterindex == nletter && key == 'n'){
        tutorial_fontsize(22)
        tutorial_text(
            '<big>The sentence is now legible, and you have completed the aristocrat.</big><br>'
            +"Try practicing some without my help (click \"Return to main page\" and then \"Aristocrat\") so that you can get good at doing these."
            +"<br>Anyways thanks for doing the tutorial because this took quite some time to make and I certainly didn't make it for myself."
        )
        document.body.removeChild(redhinttext)
        tutorial_step = 'completed'
    }



    var shouldcontinue = false
    var goback = false
    var goup = false
    var godown = false
    if(!canedit){
        return
    }
    if(isALetter(key)){
        key = key.toLowerCase()
    }
    if(main_alphabetlist.includes(key)){
        htmlelement.getElementsByTagName('textarea')[0].innerText = String(key)
        shouldcontinue = true
    }
    else if(key == ' '){
        htmlelement.getElementsByTagName('textarea')[0].innerText = ''
        shouldcontinue = true
    }
    else if(key == 'Backspace'){
        htmlelement.getElementsByTagName('textarea')[0].innerText = ''
        goback = true
        shouldcontinue = true
    }
    else if(key == 'Tab'){
        shouldcontinue = true
        if(pressedshift){
            goback = true
        }
    }
    else if(key == 'ArrowLeft'){
        shouldcontinue = true
        goback = true
    }
    else if(key == 'ArrowRight' || key == 'Enter'){
        shouldcontinue = true
    }
    else if(key == 'ArrowUp'){
        shouldcontinue = true
        goup = true
    }
    else if(key == 'ArrowDown'){
        shouldcontinue = true
        godown = true
    }
    else if(key == 'Shift'){
        pressedshift = true
    }
    else if(key == 'Escape'){
        input_boxes['a'].getElementsByTagName("textarea")[0].select()
        input_boxes['a'].getElementsByTagName("textarea")[0].blur()
    }
    if(!shouldcontinue){
        return
    }
    htmlelement.getElementsByTagName('textarea')[0].blur()
    update_trybeat()
}


update_trybeat()

function superfast(){
    if(tutorial_step.split("for").length > 1){
        input_boxes[eval(
            `${tutorial_step.split("for")[1]}letter`
        )].getElementsByTagName("textarea")[0].select()
    }
}

setInterval(superfast,50)


tutorial_fontsize(15)
tutorial_text("<big>Welcome to the tutorial for the K1 Aristocrat!</big><br>"
    +"An aristocrat is a substitution cipher where each letter of the alphabet is randomly replaced with another."
    +"<br>Based off of letter/word frequencies and grammar/sentence rules,"
    +" you can guess what each letter is most likely to be."
    +"<br>You will be given a sentence of what appears to be gibberish, and a table of letters with frequencies,"
    +"<br>and boxes for their replacements of which start blank to be filled out."
    +"<br>\"e\" is the most common letter in the English alphabet, so most of the time, the most common letter in the sentence corresponds to it."
    +`<br>In this case, the letter \"<untouched>${eletter}</untouched>\" has replaced every instance of \"e\" in the sentence.`
    +`<br>Click the box with the \"<untouched>${eletter}</untouched>\" label above it and type \"e\"!`
)
setTimeout(function(){calculator_disablekeycheck()},150)