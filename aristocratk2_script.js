"use strict";


console.log(`Sentence index is ${sentence_index} out of 0-${aristocrat_sentences.length-1}`)
var solution = aristocrat_sentences[sentence_index]

var keyword = keyword_list[Math.randint(0,keyword_list.length-1)]

document.getElementById("keywordlister").innerText = `Random keyword: "${keyword}"`

var current_description = aristocrat_descs[sentence_index]

function returntomain(){
    if(!winned){
        if(confirm("Lose puzzle progress and return to main page?")){
            window.onbeforeunload = function(){}
            window.location.replace("./index.html")
        }
    }
    else{
        window.onbeforeunload = function(){}
        window.location.replace("./index.html")
    }
}

detect_forcecaps();

if (all_caps) {
    solution = solution.toUpperCase();
}


function rerun(){
    if(!winned){
        if(confirm("Lose puzzle progress and get new puzzle?")){
            window.onbeforeunload = function(){}
            if(location.href != "./aristocrat.html"){
                window.location.replace("./aristocrat.html")
                setTimeout(function(){window.location.reload()},500)
            }
            else{
                window.location.reload()
            }
        }
    }
    else{
        window.location.reload()
    }
}



var untouched_color = '#0addd3'
document.getElementById("promptboxmain").style.color = untouched_color


encrypt_k2_alphabet()
console.log("Expand thing below to view key")
var SpoilerHider1 = {
    Info:"Expand this to view key!",
    Key:{}
}
// console.log(aristocrat_key)
for(let key in aristocrat_key){
    // SpoilerHider1.Key[key] = aristocrat_key[key]
    SpoilerHider1.Key[aristocrat_key[key]] = key
}
// console.log(SpoilerHider1.Key)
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
const trybeat2_box = document.getElementById("trybeat_2")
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
    update_wins()
}

document.getElementById("descriptionwrapper").style.display = 'none'

document.getElementById("idlister").innerText = `ID ${sentence_index}:`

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

for(let i = 0; i < main_alphabetlist.length; i++){
    let letter = main_alphabetlist[i]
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
    input_boxes[letter].addEventListener("keydown",function(event){keydown(this,event.key)})

}

var array_encryptedsolution = encrypt_aristocrat.split("")
var letter_boxes = []
// console.log(array_encryptedsolution)
trybeat2_box.innerHTML = ''
for(let i = 0; i < array_encryptedsolution.length; i++){
    if(isALetter(array_encryptedsolution[i])){
        letter_boxes.push(document.createElement("textarea"))
        letter_boxes[letter_boxes.length-1].id = `letter_box_${letter_boxes.length-1}`
        letter_boxes[letter_boxes.length-1].classList.add("input_box_2")
        letter_boxes[letter_boxes.length-1].maxLength = '1'
        letter_boxes[letter_boxes.length-1].addEventListener("keydown",function(event){keydown2(this,event)})
        trybeat2_box.appendChild(letter_boxes[letter_boxes.length-1])
    }
    else{
        let quick_element = document.createElement("p")
        quick_element.classList.add("input_box_2")
        quick_element.innerHTML = array_encryptedsolution[i]
        trybeat2_box.appendChild(quick_element)
    }

}

function clearall(){
    if(!winned){
        for(let letter in input_boxes){
            input_boxes[letter].getElementsByTagName("textarea")[0].innerText = ''
            // for some reason it has to be innertext here and value below and
            // doesn't seem to work any other way
        }
        for(let i = 0; i < letter_boxes.length; i++){
            letter_boxes[i].value = ''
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
    if(document.activeElement == calculator_inputbox){
        return
    }
    if(bannedKeys.includes(event.key)){
        event.preventDefault()
    }
    if(event.key == '`'){
        letter_boxes[0].select()
    }
    else if(event.key == '1'){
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


function keydown(htmlelement,key){
    // console.log(key)
    if(!triggerCooldown()){
        return;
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
    var letterindex = 0
    for(let letter in input_boxes){
        if(input_boxes[letter] == htmlelement){
            letterindex = main_alphabetlist.indexOf(letter)
            if(goback){
                letterindex--
            }
            else if(goup){
                letterindex -= 13
                if(letterindex < 0){
                    letterindex = 0
                }
            }
            else if(godown){
                letterindex += 13
                if(letterindex > 25){
                    letterindex = 25
                }
            }
            else{
                letterindex++
            }
            if(letterindex >= 26){
                letterindex -= 26
            }
            else if(letterindex < 0){
                letterindex += 26
            }
        }
    }
    htmlelement.getElementsByTagName('textarea')[0].blur()
    setTimeout(function(){input_boxes[main_alphabetlist[letterindex]].getElementsByTagName('textarea')[0].select()},10)
    update_trybeat()
}


function keydown2(htmlelement,event){
    // console.log(key)
    var shouldcontinue = false
    var goback = false
    var goup = false
    var godown = false
    var key = event.key

    if(!canedit){
        return
    }
    if(isALetter(key)){
        key = key.toLowerCase()
    }
    if(main_alphabetlist.includes(key)){
        htmlelement.value = String(key)
        shouldcontinue = true
    }
    else if(key == ' '){
        htmlelement.value = ''
        shouldcontinue = true
    }
    else if(key == 'Backspace'){
        htmlelement.value = ''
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
    var letterindex = 0
    var maxrange = letter_boxes.length-1
    letterindex = letter_boxes.indexOf(htmlelement)
    if(goback){
        letterindex--
    }
    else if(goup){
        letterindex -= 5
        if(letterindex < 0){
            letterindex = 0
        }
    }
    else if(godown){
        letterindex += 5
        if(letterindex > maxrange){
            letterindex = maxrange
        }
    }
    else{
        letterindex++
    }
    if(letterindex >= maxrange+1){
        letterindex -= maxrange+1
    }
    else if(letterindex < 0){
        letterindex += maxrange+1
    }

    htmlelement.blur()
    setTimeout(function(){letter_boxes[letterindex].select()},10)
    update_trybeat()
}

update_trybeat()

