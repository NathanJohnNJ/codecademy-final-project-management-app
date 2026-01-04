import React from 'react';
import { useAuth0 } from "@auth0/auth0-react";
import { motion, AnimatePresence } from 'motion/react';

export default function LoginButton(){
  const { loginWithRedirect } = useAuth0();

  return (
    <AnimatePresence>
      <motion.button onClick={() => loginWithRedirect()} className="flex self-center justify-self-center rounded-lg btn" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}>
        Log In
      </motion.button>
    </AnimatePresence>
  )
}