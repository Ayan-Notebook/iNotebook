import React from 'react'
import noteContext from "../context/notes/noteContext";
import { useContext } from 'react';
import { useState } from 'react';
const AddNote = (props) => {
    const context = useContext(noteContext);
  const { addNote}=context;
  const [note, setNote] = useState({title:"", description:"",tag:""})
  
  const handleClick =(e)=>{
    e.preventDefault();
 addNote(note.title, note.description, note.tag);
 setNote({title:"", description:"",tag:""})
 props.showAlert("added successfully", "success")

  }

  const onChange =(e)=>{
    setNote({...note,[e.target.name]:e.target.value})
  }
  return (

    <div>
        <div className="container my-3">
      <h1>ADD A NOTE :</h1>
<form>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">TITLE</label>
    <input type="text" className="form-control" id="title" aria-describedby="emailHelp" name="title" value={note.title} onChange={onChange} minLength={5} required/>
  </div>
  <div className="mb-3">
    <label htmlFor="description" className="form-label">DESCRIPTION</label>
    <input type="text" className="form-control" id="description" name="description" value={note.description} onChange={onChange} minLength={5} required/>
  </div>
  <div className="mb-3">
    <label htmlFor="tag" className="form-label">TAG</label>
    <input type="text" className="form-control" value={note.tag} onChange={onChange} minLength={3} required id="tag" name="tag"/>
  </div>
  <button disabled={note.title.length<5||note.description<5} type="submit" className="btn btn-primary" onClick={handleClick}>ADD NOTE</button>
</form>
   </div>
    </div>
  )
}

export default AddNote
