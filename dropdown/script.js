arr=['ece','it','aiml','cse']

arr.forEach(val => {
    const opt=document.createElement('option')
    opt.textContent=val
    opt.value =val
    document.getElementById('branch').appendChild(opt)
});