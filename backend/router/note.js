import express from 'express';
import Note from '../model/Note.js';
import middleware from '../middleware/middleware.js';

const router = express.Router();

router.post("/add", middleware ,async (req, res) => {

    try{
const {title , description} = req.body;

const newNote = new Note({
    title,
    description,
    userId : req.user.id
});
await newNote.save();
res.status(201).json({ success: true, message: "Note added successfully" });


    }
    catch (err) {
        console.error(err); 
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }

});


// Get all notes for a user
router.get("/",async (req, res) => {
    try{
        const notes = await Note.find ();
        res.status(200).json({ success: true, notes });
    }
    catch (err) {
        console.error(err); 
        res.status(500).json({ success: false, message: "can`t retrive notes" });
    }
});

// edit note
router.put("/:id", async (req, res) => {
    try{
        const {id} = req.params;
        const updateNote = await Note.findByIdAndUpdate(id, req.body, { new: true });
        
        if (!updateNote) {
            return res.status(404).json({ success: false, message: "Note not found" });
        }
        
        return res.status(200).json({ success: true, message: "Note updated successfully", updateNote });
    }
    catch (err) {
        console.error(err); 
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
});

// delete note
router.delete("/:id", async (req, res) => {
    try{
        const noteId = req.params.id;
        
        await Note.findByIdAndDelete(noteId);
        res.status(200).json({ success: true, message: "Note deleted successfully" });
    }
    catch (err) {
        console.error(err); 
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}); 


export default router;