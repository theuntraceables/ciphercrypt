"use strict";


console.log("Welcome to the Patristocrat Tutorial. You shouldn't need the console open.")
var solution = "You can see that these are very surely much more difficult than the aristocrats."
var original_solution = String(solution)

var tutorial_step = 'intro'

document.getElementById("hintlister").innerText = `Tutorial's Hint: "that"`

function update_wins(){
    alert("sorry, but you can't do that here")
}



// console.log(solution)
solution = forcetoletters(solution)
solution = solution.toUpperCase()
// console.log(solution)



var current_description = "Congratulations. You have completed the Patristocrat tutorial. Now go complete one without my help!"

window.onbeforeunload = function(){}

function returntomain(){
    if(!winned){
        if(confirm("End tutorial and return to main page?")){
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

var encrypt_patristocrat = encryptToPatristocrat(solution)



var letter_occurences = {}
for(let i = 0; i < main_alphabetlist.length; i++){
    letter_occurences[main_alphabetlist[i]] = 0
}

var encrypt_list = encrypt_patristocrat.split("")
for(let i = 0; i < encrypt_list.length; i++){
    if(isALetter(encrypt_list[i])){
        letter_occurences[encrypt_list[i].toLowerCase()]++
    }
}
// console.log(letter_occurences)


// console.log(encryptToAristocrat("I am here in your face IIII"))


var promptboxmain = document.getElementById("promptboxmain")
promptboxmain.innerText = encrypt_patristocrat



const trybeat_box = document.getElementById("trybeat")
trybeat_box.innerText = encrypt_patristocrat
function update_trybeat(){
    trybeat_box.style.removeProperty("font-weight")
    trybeat_box.style.removeProperty("color")
    var trysolve_list = encrypt_patristocrat.split("")
    var original_trysolve_list = encrypt_patristocrat.split("")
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
    if(tried_solution.replaceAll(" ","") == solution){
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
    document.getElementById("clearbutton").style.display = 'none'
    input_boxes['a'].getElementsByTagName("textarea")[0].select()
    input_boxes['a'].getElementsByTagName("textarea")[0].blur()
    window.onbeforeunload = function(){}
    winned = true
    canedit = false
    document.getElementById("youwon").style.display = 'block'
    document.getElementById("trybeat").style.display = 'none'
    promptboxmain.innerText = solution
    for(let letter in input_boxes){
        input_boxes[letter].getElementsByTagName("textarea")[0].readOnly = "true"
    }
    // console.log(current_description)
    if(current_description != undefined){
        document.getElementById("descriptionbox").innerHTML = `<b>Note for ID ${sentence_index}</b>: ${current_description}`
        document.getElementById("descriptionwrapper").style.removeProperty("display")
    }
    document.body.removeChild(document.getElementById("removemeonwin"))
    document.body.removeChild(document.getElementById("deletemeonwin"))
}

document.getElementById("descriptionwrapper").style.display = 'none'



var canedit = true


var SpoilerHider = {
    Info:"Expand this to view solution!",
    Solution:[null]
}
SpoilerHider.Solution[0] = original_solution
console.log("Expand thing below to view solution")
console.log(SpoilerHider)
console.log("Expand thing above to view solution")



const input_boxes = {}
const answering_box = document.getElementById("answering_box")

answering_box.addEventListener("contextmenu", function(event){event.preventDefault()})

for(let i = 0; i < main_alphabetlist.length; i++){
    var letter = main_alphabetlist[i]
    input_boxes[letter] = document.createElement("div")
    input_boxes[letter].classList.add("input_boxes")
    let quicktext = document.createElement("p")
    quicktext.innerText = letter
    input_boxes[letter].appendChild(
        quicktext
    )
    let quicktextbox = document.createElement("textarea")
    quicktextbox.id = `input_box_${main_alphabetlist[i]}`
    quicktextbox.maxLength = '1'
    quicktextbox.classList.add("input_box")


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

for(let letter in aristocrat_key){
    if(letter != 't'){
        eval(`${letter}letter = aristocrat_key["${letter}"]`)
        input_boxes[aristocrat_key[letter]].getElementsByTagName("textarea")[0].addEventListener("click",function(event){
            if(tutorial_step == `await_${letter}`){
                tutorial_step = `typefor${letter}`
                redhinttext.innerText = `Type "${letter}"`
            }
        })
    }
    else if(letter == 't'){
        tletter = aristocrat_key[letter]
        input_boxes[aristocrat_key[letter]].getElementsByTagName("textarea")[0].addEventListener("click",function(event){
            if(tutorial_step == "intro"){
                tutorial_step = `typefor${letter}`
                redhinttext.innerText = `Type \"${letter}\"`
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

const bannedKeys = [
    'Tab','`','=','-','1','2','3','4','5','6','7','8','9','0',
    '~','!','@','#','$','%','^','&','*','(',')','_','+','[',']',
    '\\','|',',','<','.','>','/','?','\'','"',';',':','{','}','\n',
    'ArrowUp',' ','Space','ArrowDown','ArrowLeft','ArrowRight','Backspace',
    'Delete'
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

function currentletter(theletter,thekey){
    console.log(tutorial_step == `typefor${theletter}`)
    console.log(letterindex == eval(`${theletter}letter`))
    console.log(thekey == theletter)
    return(tutorial_step == `typefor${theletter}` && letterindex == eval(`${theletter}letter`) && thekey == theletter)
}



var letterindex

function keydown(htmlelement,event){
    // console.log(key)
    if(!triggerCooldown()){
        return;
    }
    var shouldcontinue = false
    var goback = false
    var goup = false
    var godown = false
    var key = event.key
    letterindex = htmlelement.getElementsByTagName("p")[0].innerText
    if(tutorial_step == 'intro'){
        event.preventDefault()
        return
    }
    else if(currentletter("t",key)){
        tutorial_fontsize(15)
        tutorial_text(
            `STUFF`
        )
        tutorial_step = 'await_h'
        redhinttext.innerText = `Now click the "${hletter}" box`
    }
    else{
        event.preventDefault()
        return
    }
    if(bannedKeys.includes(key)){
        event.preventDefault()
        return
    }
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


tutorial_fontsize(12)
tutorial_text("<big>Welcome to the tutorial for the Patristocrat!</big><br>"
    +"I recommend doing the K1 Aristocrat Tutorial first."
    +"<br>The Patristocrat is like the Aristocrat, but the solution is further decrypted in the process:"
    +"<br>All punctuation and spaces are removed, a space is added after every 5 letters, and the sentence becomes all caps."
    +`<br>For example, "Hello there, I'm talking to you" would become "HELLO THERE IMTAL KINGT OYOU"<br>`
    +`(and then each letter gets encrypted like it would in an aristocrat)<br>`
    +"This makes Patristocrats much harder than Aristocrats, so they usually give you a keyword to help."
    +"<br>In this case, the keyword is \"that\"."
    +"<br>"
)
setTimeout(function(){calculator_disablekeycheck()},150)