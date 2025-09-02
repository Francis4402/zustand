"use client"

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useTaskStore } from '@/lib/store'
import { useState } from 'react'


const DialogTask = () => {

    const [open, setOpen] = useState(false);

    const addTask = useTaskStore(state => state.addTask);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;

        const formData = new FormData(form);
        const {title, description} = Object.fromEntries(formData);

        if (typeof title !== "string" || typeof description !== "string") return;
        
        addTask(title, description);

        setOpen(false);
    }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
            <Button>Add Task</Button>
        </DialogTrigger>
        <DialogContent>
            <DialogTitle>Add Tasks</DialogTitle>

            <form id='todo-form' className='grid gap-4 py-4' onSubmit={handleSubmit}>
                <div className='grid grid-cols-4 items-center gap-4'>
                    <Input id='title' name='title' placeholder='Todo title...' className='col-span-4' />
                </div>

                <div className='grid grid-cols-4 items-center gap-4'>
                    <Textarea id='description' name='description' placeholder='Description...' className='col-span-4' />
                </div>

                <DialogFooter>
                    <Button type='submit'>Add Todo</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    </Dialog>
  )
}

export default DialogTask