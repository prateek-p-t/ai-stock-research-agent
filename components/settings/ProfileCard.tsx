"use client";

import { useEffect, useState } from "react";

export default function ProfileCard() {

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");

  useEffect(()=>{

    async function load(){

      const response=await fetch("/api/settings");

      const data=await response.json();

      setName(data.name);
      setEmail(data.email);

    }

    load();

  },[]);

  async function save(){

    await fetch("/api/settings",{

      method:"PUT",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        name
      })

    });

    alert("Profile saved");

  }

  return (

    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">

      <h2 className="text-2xl font-bold mb-8">
        Profile
      </h2>

      <div className="space-y-6">

        <div>

          <label>Name</label>

          <input
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          />

        </div>

        <div>

          <label>Email</label>

          <input
            disabled
            value={email}
            className="w-full mt-2 p-3 rounded-xl bg-zinc-900 border border-zinc-700"
          />

        </div>

        <button
          onClick={save}
          className="bg-blue-600 px-6 py-3 rounded-xl"
        >
          Save Profile
        </button>

      </div>

    </div>

  );
}