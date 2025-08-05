import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI'
import toast from 'react-hot-toast'
import NoteCard from '../components/NoteCard'
import api from '../lib/axios'
import NotesNotFound from '../components/NotesNotFound'


const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false)
    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get("/notes")
                // Ensure that the response data is an array before setting the state
                if (Array.isArray(res.data)) {
                    setNotes(res.data)
                } else {
                    // Handle cases where the API returns a non-array response
                    console.log("API did not return an array of notes:", res.data);
                    setNotes([]); // Set to an empty array to prevent mapping errors
                }
                setIsRateLimited(false)
            } catch (error) {
                console.log("error fetching notes", error)
                if (error.response?.status === 429) {
                    setIsRateLimited(true)
                } else {
                    toast.error("failed to load notes")
                }
            } finally {
                setLoading(false)
            }
        }
        fetchNotes();
    }, [])

    return (
        <div className='min-h-screen'>
            <Navbar />
            {isRateLimited && <RateLimitedUI />}
            <div className='max-w-7xl mx-auto p-4 mt-6'>
                {loading && <div className='text-center text-primary py-10 '>loading notee....</div>}
                
                {/* Simplified and safer rendering logic */}
                {!loading && !isRateLimited && (
                    notes.length > 0 ? (
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {notes.map((note) => (
                               <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                            ))}
                        </div>
                    ) : (
                        <NotesNotFound/>
                    )
                )}
            </div>
        </div>
    )
}

export default HomePage