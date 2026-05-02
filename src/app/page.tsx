"use client";
import { useState } from "react";

type PageType = "home" | "projects" | "services" | "team" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    projects:"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8",
    services:"https://images.unsplash.com/photo-1551434678-e076c223a692",
    team:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-purple-100">
      <nav className="flex justify-between p-4 bg-purple-700 text-white">
        <h1>Creative Studio</h1>
        <div className="flex gap-6">
          {(["home","projects","services","team","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-purple-700 text-white mt-auto">© 2026</footer>
    </div>
  );
}