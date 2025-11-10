const input = document.getElementById('bookmarkInput')
const button = document.getElementById('addBookmarkBtn')
const list = document.getElementById('bookmarkList')

const saved = localStorage.getItem('links')
let links

if (saved) {
    links = JSON.parse(saved)
} else {
    links = []
}

button.addEventListener('click', (e) => {
    e.preventDefault()

    
})