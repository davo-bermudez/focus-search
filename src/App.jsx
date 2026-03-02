import Searchbox from "./components/searchBox"
import SearchResults from "./components/searchResults"
import "./App.css"
import { useRef, useState, useEffect } from "react"

function App(){

    const inputRef = useRef(null)

    const [input, setInput] = useState("")
    const [items, setItems] = useState([
        {
            id: 1, search:"React"
        },
        {
            id: 2, search:"Vite"
        },
        {
            id: 3, search:"JavaScript"
        },
        {
            id: 4, search:"css"
        },
        {
            id: 5, search:"html"
        },
        {
            id: 6, search:"Node"
        },
        {
            id: 7, search:"Props"
        },
        {
            id: 8, search:"jsx"
        },
        {
            id: 9, search:"hooks"
        },
        {
            id: 10, search:"state"
        },
        {
            id: 11, search:"components"
        },
        {
            id: 12, search:"useEffect"
        }
    ])

    const filtered = items.filter(result =>
        result.search.toLowerCase().includes(input.toLowerCase())
    )

    const focus = () => {
        inputRef.current.focus()
    }

    const deleteAndF = () => {
        setInput("")
        focus()
    }

    useEffect(()=>{

    function handler(e){
        if(e.key === "Escape"){
            console.log("Esc presionado")
            deleteAndF()
        }
        if(e.key === "/"){
            console.log("/ presionado")
            focus()
            e.preventDefault()
        }
    }

    window.addEventListener("keydown", handler)

    return ()=>{
        window.removeEventListener("keydown", handler)
    }

    })

  return(
    <section>
      <h1>FOCUSED SEARCH</h1>
      <Searchbox
      input={input}
      setImput={setInput}
      inputRef={inputRef}
      focus={focus}
      deleteAndF={deleteAndF}
      />
      <SearchResults 
      searchList={filtered}
      />
    </section>
  )
}

export default App
