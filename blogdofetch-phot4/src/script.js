const loading = document.querySelector("#loading")
const containerPosts = document.querySelector("#container-posts")
const url = "https://jsonplaceholder.typicode.com/posts"

async function pegarPosts() {
    const response = await fetch(url)
    console.log(response)

    const data = await response.json()
    console.log(data)

    loading.classList.add("esconder")

    // loading.classList.add("esconder")
    
    data.map((i)=>{
        const titulo = document.createElement("h2")
        const text = document.createElement("p")
        const link = document.createElement("a")
        const div = document.createElement("div")

        titulo.innerText = i.title
        text.innerText = i.body
        link.innerText = "Ler post"
        link.setAttribute("href", `/post.html?id=${i.id}`)

        div.appendChild(titulo)
        div.appendChild(text)
        div.appendChild(link)

        containerPosts.appendChild(div)
        
    })
}
  

pegarPosts()
