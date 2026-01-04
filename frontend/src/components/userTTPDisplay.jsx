import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RiTeamFill } from "react-icons/ri";
import { MdOutlineTask } from "react-icons/md";
import { FaTasks } from "react-icons/fa";

export default function UserTTPDisplay(props){
  // const { user } = props;
  const user = {
    teams: [],
    tasks: [],
    projects: []
  }
  const [viewTeams, setViewTeams] = useState(false);
  const [viewTeamsList, setViewTeamsList] = useState(false);
  const [viewTasks, setViewTasks] = useState(false);
  const [viewTasksList, setViewTasksList] = useState(false);
  const [viewProjects, setViewProjects] = useState(false);
  const [viewProjectsList, setViewProjectsList] = useState(false);
  return (
    <motion.div className="flex flex-col border-2 border-slate-600/40 rounded-4xl shadow-2xl transition-all duration-1000 my-1 py-2 items-start">

      <motion.div id="teamsDropDown" className="flex justify-evenly items-center shadow-2xl transition-all duration-1000 ml-1.75 mb-1">
        <motion.div onMouseEnter={() => setViewTeams(true)} onMouseLeave={() => setViewTeams(false)} className="flex transition-all duration-1000">
          <motion.div whileHover={{ rotate: -40 }} className="transition-all duration-1000">
            <RiTeamFill className="h-12 w-12 rounded-full p-1.5 bg-slate-200/50 hover:bg-slate-200 fill-neutral-200 hover:fill-neutral-600/50" />
          </motion.div>
          <AnimatePresence>
            {viewTeams &&
              <motion.div initial={{ scaleX: 0, opacity: 0, translateX: '-100%' }} animate={{ scaleX: 1, opacity: 1, translateX: 0 }} exit={{ scaleX: 0, opacity: 0, translateX: '-100%' }} className="border-3 border-slate-600/50 rounded-xl w-fit px-4 bg-neutral-400/10" transition={{ duration: 0.8, ease: 'linear' }}>

                <motion.div onMouseEnter={() => setViewTeamsList(true)} onMouseLeave={() => setViewTeamsList(false)} className="flex flex-col transition-all duration-1000 mr-2">
                  <motion.div whileHover={{ scale: 1.5, y: -20 }} className="transition-all duration-1000">
                    <h3 className="text-2xl font-semibold ">Teams</h3>
                  </motion.div>
                  <AnimatePresence>
                    {viewTeamsList &&
                      <motion.div initial={{ scaleY: 0, opacity: 0, translateY: '-100%' }} animate={{ scaleY: 1, opacity: 1, translateY: 0 }} exit={{ scaleY: 0, opacity: 0, translateY: '-100%' }} className="border-3 border-slate-600/50 rounded-xl w-full -mx-2 h-fit bg-neutral-400/10" transition={{ duration: 0.8, ease: 'linear' }}>
                        {user.teams.map((team, i) => {
                          return (
                            <motion.div key={i}>

                            </motion.div>
                          )
                        })}
                      </motion.div>}
                  </AnimatePresence>
                </motion.div>

              </motion.div>}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div id="tasksDropDown" className="flex justify-evenly items-center p-2 shadow-2xl transition-all duration-1000">
        <motion.div onMouseEnter={() => setViewTasks(true)} onMouseLeave={() => setViewTasks(false)} className="flex transition-all duration-1000">
          <motion.div whileHover={{ rotate: -40 }} className="transition-all duration-1000">
            <MdOutlineTask className="h-12 w-12 rounded-full p-1.5 bg-slate-200/50 hover:bg-slate-200 fill-neutral-200 hover:fill-neutral-600/50" />
          </motion.div>
          <AnimatePresence>
            {viewTasks &&
              <motion.div initial={{ scaleX: 0, opacity: 0, translateX: '-100%' }} animate={{ scaleX: 1, opacity: 1, translateX: 0 }} exit={{ scaleX: 0, opacity: 0, translateX: '-100%' }} className="border-3 border-slate-600/50 rounded-xl w-fit px-4 bg-neutral-400/10" transition={{ duration: 0.8, ease: 'linear' }}>

                <motion.div onMouseEnter={() => setViewTasksList(true)} onMouseLeave={() => setViewTasksList(false)} className="flex flex-col transition-all duration-1000 mr-2">
                  <motion.div whileHover={{ scale: 1.5, y: -20 }} className="transition-all duration-1000">
                    <h3 className="text-2xl font-semibold ">Tasks</h3>
                  </motion.div>
                  <AnimatePresence>
                    {viewTasksList &&
                      <motion.div initial={{ scaleY: 0, opacity: 0, translateY: '-100%' }} animate={{ scaleY: 1, opacity: 1, translateY: 0 }} exit={{ scaleY: 0, opacity: 0, translateY: '-100%' }} className="border-3 border-slate-600/50 rounded-xl w-full -mx-2 h-fit bg-neutral-400/10" transition={{ duration: 0.8, ease: 'linear' }}>
                        {user.tasks.map((task, i) => {
                          return (
                            <motion.div key={i}>

                            </motion.div>
                          )
                        })}
                      </motion.div>}
                  </AnimatePresence>
                </motion.div>

              </motion.div>}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <motion.div id="projectsDropDown" className="flex justify-evenly items-center p-2 shadow-2xl transition-all duration-1000">
        <motion.div onMouseEnter={() => setViewProjects(true)} onMouseLeave={() => setViewProjects(false)} className="flex transition-all duration-1000">
          <motion.div whileHover={{ rotate: -40 }} className="transition-all duration-1000">
            <FaTasks className="h-12 w-12 rounded-full p-1.5 bg-slate-200/50 hover:bg-slate-200 fill-neutral-200 hover:fill-neutral-600/50" />
          </motion.div>
          <AnimatePresence>
            {viewProjects &&
              <motion.div initial={{ scaleX: 0, opacity: 0, translateX: '-100%' }} animate={{ scaleX: 1, opacity: 1, translateX: 0 }} exit={{ scaleX: 0, opacity: 0, translateX: '-100%' }} className="border-3 border-slate-600/50 rounded-xl w-fit px-4 bg-neutral-400/10" transition={{ duration: 0.8, ease: 'linear' }}>

                <motion.div onMouseEnter={() => setViewProjectsList(true)} onMouseLeave={() => setViewProjectsList(false)} className="flex flex-col transition-all duration-1000 mr-2">
                  <motion.div whileHover={{ scale: 1.5, y: -20 }} className="transition-all duration-1000">
                    <h3 className="text-2xl font-semibold ">Projects</h3>
                  </motion.div>
                  <AnimatePresence>
                    {viewProjectsList &&
                      <motion.div initial={{ scaleY: 0, opacity: 0, translateY: '-100%' }} animate={{ scaleY: 1, opacity: 1, translateY: 0 }} exit={{ scaleY: 0, opacity: 0, translateY: '-100%' }} className="border-3 border-slate-600/50 rounded-xl w-full -mx-2 h-fit bg-neutral-400/10" transition={{ duration: 0.8, ease: 'linear' }}>
                        {user.projects.map((project, i) => {
                          return (
                            <motion.div key={i}>

                            </motion.div>
                          )
                        })}
                      </motion.div>}
                  </AnimatePresence>
                </motion.div>

              </motion.div>}
          </AnimatePresence>
        </motion.div>

      </motion.div>
    </motion.div>
  )
}