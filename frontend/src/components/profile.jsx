import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import Heading from './heading';
import { useAuth0 } from "@auth0/auth0-react";
import Button from '../components/button';
import UserTTPDisplay from './userTTPDisplay';

export default function Profile(){
  const [displayMode, setDisplayMode] = useState('view');
  const { user, isAuthenticated, isLoading } = useAuth0();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  if (isLoading) {
    return <div>Loading ...</div>;
  }

  return (
    <AnimatePresence>
      { user &&
        <motion.div className="flex flex-col items-center justify-center self-center justify-self-start p-12 m-8 relative -mt-8 mb-20" initial={{ scale: 0, y: 100 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0, y: 100 }} transition={{ease: 'easeInOut', dur: 0.7}}>
          <Heading heading="Profile" />
        <div className="px-8 py-2 flex ">
          <div className="flex flex-col">
          <img src={user.picture} alt={user.name} width="180px" height="180px" /> 
          {displayMode === 'edit' &&
            <motion.div>
              <div className="absolute top-2 right-0" onClick={() => setDisplayMode('view')} >
                <Button type="taskDone" />
              </div>
              <h2 className="">Name:</h2>
              <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" className="border rounded-md border-slate-600/50 my-0.5 px-1 focus:border-gray-800/50" />
              <h2 className="">Email:</h2>
              <input value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" className="border rounded-md border-slate-600/50 my-0.5 px-1 focus:border-gray-800/50" />
            </motion.div>
          }
          {displayMode === 'view' && isAuthenticated && 
            <div className="flex flex-col items-center justify-center mt-4">
              <div className="absolute top-2 right-0" onClick={() => setDisplayMode('edit')} >
                <Button type="edit"  />
              </div>
              <h3 className="">{user.name}</h3>
              <p>{user.email}</p>
            </div>
          }
          </div>
          <div className="mx-4">
            <UserTTPDisplay />
          </div>
        </div>
      </motion.div>
     }
    </AnimatePresence>
  )
}


 
