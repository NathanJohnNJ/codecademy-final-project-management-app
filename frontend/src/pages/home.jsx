import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/card';
import LoginButton from '../components/loginButton';
import LogoutButton from '../components/logoutButton';
import { useAuth0 } from '@auth0/auth0-react';
import { AnimatePresence, motion } from 'motion/react';
import Heading from '../components/heading';

function authHeaders() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}
export default function Home() {
  const { user } = useAuth0();
  let pages;
  if(user){
    pages = [
      { title: 'Account', img: '/user.png', url: '/user' },
      { title: 'Teams', img: '/team.png', url: '/teams' },
      { title: 'Tasks', img: '/task.png', url: '/tasks' },
      { title: 'Projects', img: '/project.png', url: '/projects' },
    ]
  }
   

  return (
    <div className="h-screen w-screen p-10 flex flex-col items-center justify-center">
      <div className="relative h-fit w-full p-4 flex flex-col self-center place-self-center justify-center items-center mt-20 min-h-[75dvh] page">
             
        {user ? (
          <>
          <motion.div className="flex justify-around w-full">
            {pages.map((page, i)=>{
              return(
                <AnimatePresence key={i}>
                  {page &&
                    <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{delay: 0.25 * i}}>
                      <Link className="md:flex flex-col items-center justify-center block min-w-[150px]" to={page.url} >
                        <img src={page.img} alt={page.title} title={page.title} width="150px" height="auto" className="rounded-3xl" />
                        <Heading heading={page.title} />
                      </Link>
                    </motion.div>
                  }
                </AnimatePresence>
              )
            })

            }
          </motion.div>
          <LogoutButton />
          </>
        ) : (
          <Card>
            <LoginButton />
          </Card>
        )}
      </div>
    
    </div>
  )
}