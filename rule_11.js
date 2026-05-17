const api = 'https://neal.fun/api/password-game/wordle?date='
const date = new Date()
const datestr = date.toISOString()
const datestrURI = datestr.slice(0, datestr.indexOf('T'))
fetch(api + datestrURI).then(r => r.json()).then(r => window.alert(`Todays wordle is ${r['answer']}`)).catch(e => window.alert(e.message))
