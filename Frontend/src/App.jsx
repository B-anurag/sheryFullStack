import { useState,useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [notes, setNotes] = useState([
    {
      title:"test title 1 ",
      description:"test description "
    },
    {
      title:"test title 2",
      description:"test description "
    },
    {
      title:"test title 3",
      description:"test description "
    },
    {
      title:"test title 4",
      description:"test description "
    },
     {
      title:"test title 1 ",
      description:"test description "
    },
    {
      title:"test title 2",
      description:"test description "
    },
    {
      title:"test title 3",
      description:"test description "
    },
    {
      title:"test title 4",
      description:"test description "
    },
  ])

  console.log("hello.integration")

  function fetchNotes(){
     axios.get("http://localhost:3000/api/notes")
       .then(res => {
       setNotes(res.data.notes)
      })
        .catch(err => {
          console.error("Error fetching notes:", err)
           })
  }
  useEffect( ()=> {
      fetchNotes()
    }, [])

 function handleSubmit(e){  
    e.preventDefault();
    const {title, description} = e.target.elements;

    console.log(title.value, description.value)

    axios.post("http://localhost:3000/api/notes", {
      title : title.value,
      description : description.value
    })
    .then(res => {
      console.log(res.data)

      fetchNotes()
    })
 }

 function handleDeleteNote(noteId){
  axios.delete("http://localhost:3000/api/notes/"+noteId)
  .then( res=>{
    console.log(res.data)
  })
 }
  return (
   <>
    <form className="note-create-form" onSubmit={handleSubmit}>
      <input name="title" type="text" placeholder=' Enter Title' />
      <input name="description" type="text" placeholder='Enter Description' />
      <button type='submit'>Add Note</button>
    </form>

   <div className="notes">
    {
      notes.map((note, index) => {
       return (
    <div className="note" key={index}>
      <h1>{note.title}</h1>
      <p>{note.description}</p>
      <button onClick={() =>{handleDeleteNote(note._id)} } >Delete</button>
    </div>
      )
     })
    }
   </div>
   </>
  )
}

export default App
