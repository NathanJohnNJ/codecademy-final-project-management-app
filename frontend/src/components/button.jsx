import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { IoPencilOutline, IoCheckmarkOutline, IoCheckmarkDoneOutline, IoClose, IoHome } from "react-icons/io5";

const Logo = ({type}) => {
  switch (type){
    case 'back':
      return <motion.button className="flex self-center justify-self-center items-center justify-center m-4 rounded-full h-15 p-2 w-15 hover:scale-110 homeBtn" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
          <IoHome className="h-15 w-15 fill-blue-800" />
        </motion.button>;
    case 'edit':
      return <motion.button className="flex self-center justify-self-center items-center justify-center m-4 rounded-full h-15 p-1 w-15 hover:scale-110 editBtn" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
          <IoPencilOutline className="h-15 w-15 text-red-800" />
        </motion.button>
    case 'taskDone':
      return <motion.button className="flex self-center justify-self-center items-center justify-center m-4 rounded-full h-15 p-0 w-15 hover:scale-110 doneBtn" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
          <IoCheckmarkOutline className="h-15 w-15 text-green-800" />
        </motion.button >
    case 'projectDone':
      return <motion.button className="flex self-center justify-self-center items-center justify-center m-4 rounded-full h-15 p-2 w-15 hover:scale-110 doneBtn" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
        <IoCheckmarkDoneOutline />
      </motion.button >
    default:
      return <motion.button className="flex self-center justify-self-center items-center justify-center m-4 rounded-full h-15 p-2 w-15 hover:scale-110 closeBtn" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
        <IoClose />
      </motion.button>
  }
}
export default function Button(props) {
  const { to, type } = props;
  if(!to){
    return (
      <AnimatePresence>
        <Logo type={type} />
      </AnimatePresence>
    )
  }
  else{
  return (
    <Link to={to}>
      <AnimatePresence>
        <Logo type={type} />
      </AnimatePresence>
    </Link>
  )
}
}