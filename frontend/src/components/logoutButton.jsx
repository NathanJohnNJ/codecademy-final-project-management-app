import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import {motion, AnimatePresence} from 'motion/react';

const LogoutButton = () => {
  const { logout } = useAuth0();

  return (
    <AnimatePresence>
      <motion.button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })} className="flex self-center justify-self-center rounded-lg btn absolute bottom-5" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}>
        Log Out
      </motion.button>
    </AnimatePresence>
  );
};

export default LogoutButton;