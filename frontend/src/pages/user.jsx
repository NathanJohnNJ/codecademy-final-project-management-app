import React from 'react';
import Heading from '../components/heading';
import Profile from '../components/profile';
import LogoutButton from '../components/logoutButton';
import Button from '../components/button';
export default function User(){

  return (
    <div className="h-screen w-screen p-10">
      <div className="relative h-fit w-full border-2 rounded-4xl my-10 border-neutral-400/30 bg-zinc-100/60 px-8 flex flex-col justify-center items-center">
        <Heading heading="User Account" />
        <div className="flex self-start">
          <Button type="back" to="/" />
        </div>
          <>
            <Profile />
            <LogoutButton />
          </>      
      </div>
    </div>
  )
}