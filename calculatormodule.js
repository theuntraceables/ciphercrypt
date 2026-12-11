"use strict";
// built by Enoch Rogers on April 3rd, 2026
console.log("%cCalculator built by Enoch Rogers on April 3rd, 2026.","color:green")
const calculator_html = document.createElement("div")
const calculator_innerbox = document.createElement("div")
const calculator_style = document.createElement("style")
const calculator_xbutton = document.createElement("button")
const calculator_xbutton_x = document.createElement("p")
calculator_html.id = 'calculator'
calculator_html.style.zIndex = 10000000
calculator_html.style.position = 'absolute'
calculator_html.style.cursor = 'move'
calculator_html.style.resize = 'both'
calculator_html.style.backgroundColor = 'rgb(81, 81, 81)'
calculator_html.style.display = 'none'
calculator_html.style.width = '25%'
calculator_html.style.height = '40%'
calculator_html.style.alignContent = 'center'
calculator_html.style.justifyItems = 'center'
calculator_html.appendChild(calculator_innerbox)
calculator_html.style.overflow = 'hidden'
calculator_innerbox.id = 'calculator_innerbox'
calculator_innerbox.style.cursor = 'default'
calculator_innerbox.style.display = 'block'
calculator_innerbox.style.width = '90%'
calculator_innerbox.style.height = '90%'
calculator_innerbox.style.backgroundColor = 'rgb(186, 186, 186)'
calculator_innerbox.style.overflow = 'hidden'
calculator_xbutton.id = 'calculator_xbutton'
calculator_xbutton.style.position = 'absolute'
calculator_xbutton.style.top = '0px'
calculator_xbutton.style.right = '0px'
calculator_xbutton.style.background = 'none'
calculator_xbutton.style.border = 'none'
calculator_xbutton.style.height = '5%'
calculator_xbutton.style.width = '5%'
calculator_xbutton.onclick = hidecalculator
calculator_xbutton.style.cursor = 'default'
calculator_xbutton.style.display = 'flex'
calculator_xbutton.style.alignItems = 'center'
calculator_xbutton.style.justifyContent = 'center'
calculator_xbutton_x.id = 'calculator_xbutton_x'
calculator_xbutton_x.innerText = 'x'
calculator_xbutton_x.style.display = 'inline'
calculator_xbutton_x.style.fontSize = '15.36px'
calculator_xbutton_x.style.color = 'white'
calculator_xbutton_x.style.cursor = 'default'
calculator_xbutton.title = 'Close Calculator'

document.body.appendChild(calculator_html)
calculator_html.appendChild(calculator_innerbox)
calculator_html.appendChild(calculator_xbutton)
calculator_xbutton.appendChild(calculator_xbutton_x)
document.head.appendChild(calculator_style)
const calculator = {
    main:calculator_html,
    showing:false,
    innerbox:calculator_innerbox,
    style:calculator_style,
    stylesheet:calculator_style.sheet,
    value:null,
    arestupid:false,
    keychecking:false,
    mouse:{
        x:null,
        y:null,
        xoffset:null,
        yoffset:null,
        dragging:false,
        originalx:null,
        originaly:null
    },
    keyboard:{
        alt:false,
        shift:false
    },
    delkeywords:[
        "inf","round(","int(","abs(","euler","mod("
    ],
    buttonClick:function(buttonname){
        if(buttonname == '='){
            submitcalculator()
        }
        else if(buttonname == 'del'){
            var quickvalue = calculator_inputbox.value
            var founddelword = false
            var goback = false
            for(let i = 0; i < calculator.delkeywords.length; i++){
                if(!goback){
                    if(quickvalue.endsWith(calculator.delkeywords[i])){
                        founddelword = true
                        var quicklist = calculator.delkeywords[i].split("")
                        var quicklist2 = quickvalue.split("")
                        for(let i = 0; i < quicklist.length; i++){
                            quicklist2.pop()
                        }
                        calculator_inputbox.value = quicklist2.join("")
                        goback = true
                    }
                }
            }
            if(!founddelword){
                var quicklist = calculator_inputbox.value.split("")
                if(quicklist.length > 0){
                    quicklist.pop()
                }
                calculator_inputbox.value = quicklist.join("")
            }
        }
        else{
            var addvalue = buttonname
            switch(buttonname){
                case "mod":
                    addvalue = '%'
                    break
                case "int":
                    addvalue = 'int('
                    break
                case "round":
                    addvalue = 'round('
                    break
                case "e":
                    addvalue = 'euler'
                    break
                case "|abs|":
                    addvalue = 'abs('
                    break
            }
            calculator_inputbox.value = `${calculator_inputbox.value}${addvalue}`
        }
        setTimeout(function(){
            for(let button in calculator_buttons){
                calculator_buttons[button].blur()
            }
        },5)
    },
    onkeyup: function(event){
            if(event.key == 'Alt' || event.key == 'Option'){
                setTimeout(function(){
                    calculator.keyboard.alt = false
                },50)
            }
            else if(event.key == 'Shift'){
                calculator.keyboard.shift = false
            }
            else if(event.key == 'c' || event.key == 'C' || event.code == 'KeyC'){
                if(calculator.keyboard.alt){
                    event.preventDefault()
                    togglecalculator()
                }
            }
        },
    onkeydown: function(event){
            if(event.key == 'Escape' && calculator.mouse.dragging){
                calculator.mouse.dragging = false
                movecalculator(calculator.mouse.originalx,calculator.mouse.originaly)
            }
            else if(event.key == 'Alt' || event.key == 'Option'){
                calculator.keyboard.alt = true
            }
            else if(event.key == 'Shift'){
                calculator.keyboard.shift = true
            }
        }
}
calculator.stylesheet.insertRule(
    "#calculator::-webkit-resizer { background-color: rgb(156, 255, 134) !important; }"
)
calculator.stylesheet.insertRule(
    "#calculator::-webkit-resizer { z-index: 10000001 !important; }"
)
calculator.stylesheet.insertRule(
    "#calculator_xbutton { user-select: none !important; }"
)
function spawncalculator(){
    calculator_html.style.display = 'block'
    calculator_html.style.top = '60%'
    calculator_html.style.left = '75%'
    calculator_html.style.width = '25%'
    calculator_html.style.height = '40%'
    calculator.showing = true
    var calculator_hitbox = calculator_html.getBoundingClientRect()
    calculator_xbutton_x.style.fontSize = `${calculator_hitbox.width/25}px`
    calculator.mouse.originalx = calculator_hitbox.left
    calculator.mouse.originaly = calculator_hitbox.top
}
function movecalculator(x,y,inverse=false){
    if(calculator.mouse.dragging && calculator.keyboard.shift){
        x = Math.round(x/25)*25
        y = Math.round(y/25)*25
    }
    if(inverse){
        calculator_html.style.bottom = `${y}px`
        calculator_html.style.right = `${x}px`
    }
    else{
        calculator_html.style.top = `${y}px`
        calculator_html.style.left = `${x}px`
    }
}
function hidecalculator(){
    calculator_html.style.display = 'none'
    calculator.showing = false
}
function togglecalculator(){
    calculator.showing = !calculator.showing
    if(calculator.showing){
        spawncalculator()
    }
    else{
        hidecalculator()
    }
}
function cancelcalculatordrag(event){
    var calculator_hitbox = calculator_html.getBoundingClientRect()
    var calculator_x = calculator_hitbox.left
    var calculator_y = calculator_hitbox.top
    setTimeout(function(){
        calculator.mouse.dragging = false
        movecalculator(calculator_x,calculator_y)
    },1)
}





calculator_html.addEventListener("mousedown",function(event){
    var calculator_hitbox = calculator_html.getBoundingClientRect()
    calculator.mouse.originalx = calculator_hitbox.left
    calculator.mouse.originaly = calculator_hitbox.top
    calculator.mouse.x = Number(event.clientX)
    calculator.mouse.y = Number(event.clientY)
    // console.log(calculator_hitbox)
    if(calculator.mouse.x > calculator_hitbox.left+calculator_hitbox.width-16){
        if(calculator.mouse.y > calculator_hitbox.top+calculator_hitbox.height-16){
            return
        }
    }
    calculator.mouse.xoffset = calculator.mouse.x - calculator_hitbox.left
    calculator.mouse.yoffset = calculator.mouse.y - calculator_hitbox.top
    // console.log(`${calculator.mouse.xoffset}, ${calculator.mouse.yoffset}`)
    calculator.mouse.dragging = true
})

calculator_innerbox.addEventListener("mousedown",cancelcalculatordrag)
calculator_xbutton.addEventListener("mousedown",cancelcalculatordrag)

function update_calculatorposition(){
    // console.log(calculator.mouse.x-calculator.mouse.xoffset)
    movecalculator(calculator.mouse.x-calculator.mouse.xoffset,calculator.mouse.y-calculator.mouse.yoffset)
}
document.addEventListener("mousemove",function(event){
    var calculator_hitbox = calculator_html.getBoundingClientRect()
    if(event.clientX > calculator_hitbox.left+calculator_hitbox.width-16){
        if(event.clientY > calculator_hitbox.top+calculator_hitbox.height-16){
            calculator_html.title = 'Resize Calculator'
        }
        else{
            calculator_html.title = ''
        }
    }
    else{
        calculator_html.title = ''
    }
    if(calculator.mouse.dragging){
        calculator_html.style.userSelect = 'none'
        calculator.mouse.x = Number(event.clientX)
        calculator.mouse.y = Number(event.clientY)
        update_calculatorposition()
    }
    var calculator_hitbox = calculator_html.getBoundingClientRect()
    calculator_xbutton_x.style.fontSize = `${Math.round(calculator_hitbox.width/25)}px`
    document.body.style.setProperty("--calculator_fontsize",`${Math.round(calculator_hitbox.width/25)}px`)
    document.body.style.setProperty("--calculator_button_fontsize",`${Math.round(calculator_hitbox.width/16)}px`)
    calculator_arestupid.style.fontSize = `${calculator_hitbox.width/32}px`
    
    if(calculator.arestupid){
        calculator_arestupid.style.display = "flex"
        calculator_resultbox.style.display = 'none'
    }
    else{
        calculator_resultbox.style.display = "flex"
        calculator_arestupid.style.display = 'none'
    }
    // console.log(event.x,event.y)
})
document.addEventListener("mouseup",function(event){
    calculator_html.style.removeProperty("user-select")
    calculator.mouse.dragging = false
})
function calculator_enablekeycheck(){
    if(!calculator.keychecking){
        document.addEventListener("keydown",calculator.onkeydown)
        document.addEventListener("keyup",calculator.onkeyup)
        calculator.keychecking = true
    }
}
function calculator_disablekeycheck(){
    if(calculator.keychecking){
        document.removeEventListener("keydown",calculator.onkeydown)
        document.removeEventListener("keyup",calculator.onkeyup)
        calculator.keychecking = false
    }
}
calculator_enablekeycheck()
// Actual calculator stuff


calculator.stylesheet.insertRule(
    ":root { --calculator_fontsize: 15px; }"
)
calculator.stylesheet.insertRule(
    ":root { --calculator_button_fontsize: 25px; }"
)

function submitcalculator(){
    calculator_inputbox.value = calculator_inputbox.value.replaceAll("\n","")
    var calculator_input = calculator_inputbox.value
    calculator_input = calculator_input.replaceAll("^","**").replaceAll("\\","/").replaceAll("inf","Infinity")
    calculator_input = calculator_input.replaceAll("infinity","Infinity").replaceAll("\u00F7","/")
    calculator_input = calculator_input.replaceAll("x","*").replaceAll("int(","Math.trunc(")
    calculator_input = calculator_input.replaceAll("round(","Math.round(").replaceAll("\u221A(","Math.sqrt(")
    calculator_input = calculator_input.replaceAll("abs(","Math.abs(").replaceAll("\u03C0","(Math.PI)")
    calculator_input = calculator_input.replaceAll("mod(","%(").replaceAll("euler","(Math.E)")
    calculator_input = calculator_input.replaceAll("inf","(Infinity)")

    if(calculator_input.split("(").length > calculator_input.split(")").length){
        calculator_input = `${calculator_input})`
    }
    // console.log(calculator_input)
    try {
        calculator_resultbox.innerText = eval(calculator_input)
        calculator.arestupid = false
    } catch (error) {
        calculator_resultbox.innerText = "Typo found. Problem diagnosed: you are stupid."
        calculator.arestupid = true
    }
}
const calculator_inputbox = document.createElement("textarea")
calculator_inputbox.id = 'calculator_inputbox'
calculator_innerbox.appendChild(calculator_inputbox)
const calculator_resultbox = document.createElement("p")
const calculator_arestupid = document.createElement("p")
calculator_resultbox.id = 'calculator_resultbox'
calculator_innerbox.appendChild(calculator_resultbox)
calculator_innerbox.appendChild(calculator_arestupid)
calculator_inputbox.style.fontFamily = 'monospace'
calculator_inputbox.style.fontSize = 'var(--calculator_fontsize)'
calculator_inputbox.style.resize = 'none'
calculator_inputbox.placeholder = 'Equation'
calculator_inputbox.style.width = '100%'
calculator_inputbox.style.height = '10%'
calculator_inputbox.style.display = 'inline block'
calculator_inputbox.style.alignContent = 'center'
calculator_resultbox.style.fontFamily = 'monospace'
calculator_resultbox.style.fontSize = 'var(--calculator_fontsize)'
calculator_resultbox.innerText = '[null]'
calculator_resultbox.style.height = '5%'
calculator_resultbox.style.width = '100%'
calculator_resultbox.style.display = 'flex'
calculator_resultbox.style.alignItems = 'center'
calculator_resultbox.style.justifyContent = 'center'
calculator_resultbox.style.marginBottom = '0px'
calculator_resultbox.style.marginTop = '0px'
calculator_arestupid.style.fontFamily = 'monospace'
calculator_arestupid.style.fontSize = '10px'
calculator_arestupid.innerText = 'Typo found. Problem diagnosed: you are stupid.'
calculator_arestupid.style.height = '5%'
calculator_arestupid.style.width = '100%'
calculator_arestupid.style.display = 'none'
calculator_arestupid.style.alignItems = 'center'
calculator_arestupid.style.justifyContent = 'center'
calculator_arestupid.style.marginBottom = '0px'
calculator_arestupid.style.marginTop = '0px'
calculator_inputbox.addEventListener('keydown',function(event){
    if(event.key == 'Return' || event.key == 'Enter'){
        setTimeout(submitcalculator,5)
    }
})

const calculator_buttontable = document.createElement("table")
calculator_buttontable.id = 'calculator_buttontable'
calculator_buttontable.style.width = '100%'
calculator_buttontable.style.height = '82%'

calculator.stylesheet.insertRule(
    "#calculator_buttontable { user-select: none !important; }"
)
const calculator_buttons = {
    add:document.createElement("button"),
    subtract:document.createElement("button"),
    multiply:document.createElement("button"),
    divide:document.createElement("button"),
    "1":document.createElement("button"),
    "2":document.createElement("button"),
    "3":document.createElement("button"),
    "4":document.createElement("button"),
    "5":document.createElement("button"),
    "6":document.createElement("button"),
    "7":document.createElement("button"),
    "8":document.createElement("button"),
    "9":document.createElement("button"),
    "0":document.createElement("button"),
    "(":document.createElement("button"),
    ")":document.createElement("button"),
    equals:document.createElement("button"),
    delete:document.createElement("button"),
    deci:document.createElement("button"),
    pi:document.createElement("button"),
    round:document.createElement("button"),
    int:document.createElement("button"),
    sqrt:document.createElement("button"),
    abs:document.createElement("button"),
    mod:document.createElement("button"),
    e:document.createElement("button"),
    inf:document.createElement("button")
}
calculator_buttons.add.innerText = '+'
calculator_buttons.subtract.innerText = '-'
calculator_buttons.multiply.innerText = 'x'
calculator_buttons.divide.innerText = '\u00F7'
calculator_buttons["1"].innerText = '1'
calculator_buttons["2"].innerText = '2'
calculator_buttons["3"].innerText = '3'
calculator_buttons["4"].innerText = '4'
calculator_buttons["5"].innerText = '5'
calculator_buttons["6"].innerText = '6'
calculator_buttons["7"].innerText = '7'
calculator_buttons["8"].innerText = '8'
calculator_buttons["9"].innerText = '9'
calculator_buttons["0"].innerText = '0'
calculator_buttons["("].innerText = '('
calculator_buttons[")"].innerText = ')'
calculator_buttons.equals.innerText = '='
calculator_buttons.delete.innerText = 'del'
calculator_buttons.deci.innerText = '.'
calculator_buttons.pi.innerText = '\u03C0'
calculator_buttons.round.innerText = 'round'
calculator_buttons.int.innerText = 'int'
calculator_buttons.abs.innerText = '|abs|'
calculator_buttons.mod.innerText = 'mod'
calculator_buttons.e.innerHTML = '<i>e</i>'
calculator_buttons.inf.innerText = 'inf'


const calculator_tablerows = {
    row1:document.createElement("tr"),
    row2:document.createElement("tr"),
    row3:document.createElement("tr"),
    row4:document.createElement("tr"),
    row5:document.createElement("tr"),
    row6:document.createElement("tr")
}
calculator_tablerows.row1.appendChild(calculator_buttons["1"])
calculator_tablerows.row1.appendChild(calculator_buttons["2"])
calculator_tablerows.row1.appendChild(calculator_buttons["3"])
calculator_tablerows.row1.appendChild(calculator_buttons.add)
calculator_tablerows.row1.appendChild(calculator_buttons["("])
calculator_tablerows.row2.appendChild(calculator_buttons["4"])
calculator_tablerows.row2.appendChild(calculator_buttons["5"])
calculator_tablerows.row2.appendChild(calculator_buttons["6"])
calculator_tablerows.row2.appendChild(calculator_buttons.subtract)
calculator_tablerows.row2.appendChild(calculator_buttons[")"])
calculator_tablerows.row3.appendChild(calculator_buttons["7"])
calculator_tablerows.row3.appendChild(calculator_buttons["8"])
calculator_tablerows.row3.appendChild(calculator_buttons["9"])
calculator_tablerows.row3.appendChild(calculator_buttons.multiply)
calculator_tablerows.row4.appendChild(calculator_buttons.deci)
calculator_tablerows.row4.appendChild(calculator_buttons["0"])
calculator_tablerows.row4.appendChild(calculator_buttons.equals)
calculator_tablerows.row4.appendChild(calculator_buttons.divide)
calculator_tablerows.row4.appendChild(calculator_buttons.delete)
calculator_tablerows.row5.appendChild(calculator_buttons.mod)
calculator_tablerows.row5.appendChild(calculator_buttons.round)
calculator_tablerows.row5.appendChild(calculator_buttons.int)
calculator_tablerows.row6.appendChild(calculator_buttons.pi)
calculator_tablerows.row6.appendChild(calculator_buttons.abs)
calculator_tablerows.row6.appendChild(calculator_buttons.inf)
calculator_tablerows.row6.appendChild(calculator_buttons.e)


calculator_innerbox.appendChild(calculator_buttontable)
calculator_buttontable.appendChild(calculator_tablerows.row1)
calculator_buttontable.appendChild(calculator_tablerows.row2)
calculator_buttontable.appendChild(calculator_tablerows.row3)
calculator_buttontable.appendChild(calculator_tablerows.row4)
calculator_buttontable.appendChild(calculator_tablerows.row5)
calculator_buttontable.appendChild(calculator_tablerows.row6)

for(let row in calculator_tablerows){
    calculator_tablerows[row].id = `calculator_table_${row}`
    calculator_tablerows[row].style.display = 'flex'
    calculator_tablerows[row].style.justifyContent = 'space-evenly'
    calculator_tablerows[row].style.width = '100%'
    calculator_tablerows[row].style.height = `${100/6}%`
    calculator_tablerows[row].style.fontSize = 'var(--calculator_button_fontsize)'
}
for(let button in calculator_buttons){
    calculator_buttons[button].id = `calculator_button_${button}`
    calculator_buttons[button].style.width = '100%'
    calculator_buttons[button].style.fontSize = 'var(--calculator_button_fontsize)'
    calculator_buttons[button].style.borderRadius = '12.5%'
    calculator_buttons[button].style.backgroundColor = 'rgb(154, 179, 255)'
    calculator_buttons[button].style.borderWidth = '4px'
    calculator_buttons[button].style.borderColor = 'black'
    calculator_buttons[button].style.borderStyle = 'solid'
    calculator_buttons[button].style.cursor = 'pointer'
    calculator_buttons[button].classList.add("calculator_button")
    calculator_buttons[button].onclick = function(){calculator.buttonClick(this.innerText)}
}
calculator.stylesheet.insertRule(
    ".calculator_button:focus { background-color:rgb(29, 80, 232) !important; }"
)
calculator.stylesheet.insertRule(
    ".calculator_button:hover:focus { background-color:rgb(29, 80, 232) !important; }"
)
calculator.stylesheet.insertRule(
    ".calculator_button:hover:not(:focus) { background-color:rgb(78, 121, 250) !important; }"
)