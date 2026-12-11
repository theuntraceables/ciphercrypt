// NOTE:
// keywords may NEVER CONTAIN more than ONE of each letter!
var keyword_list = `
keyword
encrypt
cipher
finder
hipster
hint
hinted
proactive
nightmare
`.split("\n")
keyword_list = [...new Set(keyword_list)]
// remove duplicates
keyword_list.splice(0,1)
keyword_list.pop()

// console.log(keyword_list)
