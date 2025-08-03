const express = require('express');
const router = express.Router();
var fetchuser = require('../middleware/fetchuser');
const Note = require('../models/Note');
const { body, validationResult } = require('express-validator');


// Route 1: Get all notes using GET "/api/auth/fetchallnotes" - login required
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    try {
        // Fetch all notes that belong to the logged-in user
        const notes = await Note.find({ user: req.user.id });
        
        // If no notes are found, return an empty array
        if (notes.length === 0) {
            return res.status(404).json({ message: 'No notes found for this user' });
        }
        
        // Return the notes
        res.json(notes);
    } catch (error) {
        console.error(error);
        // Return a generic server error response
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Route 2: add a new notes using POST "/api/auth/addnote" - login required
router.post('/addnote', fetchuser, [

    body('title', 'Enter a valid title').isLength({ min: 3 }),
    body('description', 'description must be at least five characters long.').isLength({ min: 5 }),
], async (req, res) => {
    try{
    const {title,description,tag}=req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

const note= new Note({
    title,description,tag,user:req.user.id
})
   const savedNote= await note.save()
        res.json(savedNote);
    }
    catch(error){
        console.error(error);
        // Return a generic server error response
        res.status(500).json({ error: 'Internal Server Error' });
    }

    })

// Route 3: Update all existing notes using put "/api/auth/updatenote" - login required
router.put('/updatenote/:id', fetchuser,async (req, res) => {
    try{
    const {title, description,tag}=req.body;
    const newNote={};
    if(title){newNote.title=title};
    if(description){newNote.description=description};
    if(tag){tag.tag=tag};
    //find the note to be updATED
    let note= await Note.findById(req.params.id);
    if(!note){ return res.status(404).send ["not found"];}
        if(note.user.toString()!==req.user.id){
            return res.status(401).send ["not Allowed"];
        }
        note=await Note.findByIdAndUpdate(req.params.id, {$set:newNote}), {new: true};
        res.json({note});
    } catch{
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    
})

// Route 4: delete existing notes using put "/api/auth/deletenote" - login required
router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    try {
        // Find the note by ID
        let note = await Note.findById(req.params.id);

        // If the note doesn't exist, return a 404 error
        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        // Check if the logged-in user is the owner of the note
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ error: "Not allowed" });
        }

        // Delete the note
        note = await Note.findByIdAndDelete(req.params.id);

        // Return success response with the deleted note
        res.json({ success: "Note has been deleted", note: note });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});



module.exports = router;
