function encrypt_alphabet(){

    var alphabet_list = alphabet.split("")
    for(let i = 0; i < alphabet_list.length; i++){
        var quicknumber = null
        let e = true
        while(e){
            quicknumber = Math.randint(0,alphabet_list.length-1)
            e = false
            for(let letter in aristocrat_key){
                if(aristocrat_key[letter] == quicknumber){
                    e = true
                }
            }
            if(!e){
                aristocrat_key[alphabet_list[i]] = quicknumber
            }
        }

    }
    for(let letter in aristocrat_key){
        // console.log(aristocrat_key[letter])
        aristocrat_key[letter] = alphabet_list[aristocrat_key[letter]]
    }
    var mustredo = false
    for(let letter in aristocrat_key){
        if(aristocrat_key[letter] == letter){
            mustredo = true
        }
    }
    if(mustredo){
        encrypt_alphabet()
    }

}

function encrypt_k2_alphabet(){
    var alphabet_list = alphabet.split("")
    quicknumber = Math.randint(0,25)
    var e = 0;
    for(let i = 0; i < keyword.length; i++){
        // console.log(alphabet_list[i+quicknumber])
        quickindex = i+quicknumber
        if(quickindex > alphabet_list.length-1){
            quickindex -= alphabet_list.length
        }
        // aristocrat_key[alphabet_list[quickindex]] = keyword[i]
        aristocrat_key[keyword[i]] = alphabet_list[quickindex]
        e = quickindex
    }
    var shouldcontinue = false
    for(let i = 0; i < keyword.split("").length; i++){
        alphabet_list.splice(alphabet_list.indexOf(keyword.split("")[i]),1)
    }
    // console.log(alphabet_list)
    while(!shouldcontinue){
        e++
        if(e > 25){
            e -= 26
        }
        // aristocrat_key[main_alphabetlist[e]] = alphabet_list[0]
        // console.log(main_alphabetlist[e])
        aristocrat_key[alphabet_list[0]] = main_alphabetlist[e]
        alphabet_list.splice(0,1)
        if(alphabet_list.length == 0){
            shouldcontinue = true
        }
    }
    
    var mustredo = false
    for(let letter in aristocrat_key){
        if(aristocrat_key[letter] == letter){
            mustredo = true
        }
    }
    if(mustredo){
        encrypt_k2_alphabet()
    }


}

function isUpper(char){
    if(char.toUpperCase() === char){
        return true
    }
    else{
        return false
    }
}

function encryptToAristocrat(decryptedsolution){
    var decryptedsolution = decryptedsolution.split("")
    for(let i = 0; i < decryptedsolution.length; i++){
        var wasUpper = false
        if(isUpper(decryptedsolution[i])){
            wasUpper = true
        }
        if(main_alphabetlist.includes(decryptedsolution[i].toLowerCase())){
            decryptedsolution[i] = aristocrat_key[decryptedsolution[i].toLowerCase()]
            if(wasUpper){
                decryptedsolution[i] = decryptedsolution[i].toUpperCase()
            }
        }
    }
    return decryptedsolution.join("")
}

function encryptToPatristocrat(decryptedsolution){
    var decryptedsolution = decryptedsolution.split("")

    for(let i = Math.floor((decryptedsolution.length)/5)*5-1; i > -1; i-=5){
        // console.log(decryptedsolution[i])
        decryptedsolution.splice(i+1,0," ")
    }

    return encryptToAristocrat(decryptedsolution.join(""))
}



const validaffineAs = [1,3,5,7,9,11,15,17,19,21,23,25]
// can't be 13 as that can divide evenly into 26
function encryptToAffine(decryptedsolution){
    var decryptedsolution = decryptedsolution.split("")
    a = validaffineAs[Math.randint(0,validaffineAs.length-1)]
    b = Math.randint(0,25)
    A = a
    B = b
    for(let i = 0; i < main_alphabetlist.length; i++){
        // console.log(`letter ${main_alphabetlist[i]}, index ${indexOfLetter(main_alphabetlist[i])}, ${(a*indexOfLetter(main_alphabetlist[i]) + b) % 26}`)
        aristocrat_key[
            main_alphabetlist[
                (a*indexOfLetter(main_alphabetlist[i]) + b) % 26
            ]
        ] = main_alphabetlist[i]
    }
}