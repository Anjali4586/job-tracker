'use client'
import React,{useState} from 'react'
import { Button } from "@/components/ui/button";
import Image from 'next/image';


export default function ImageTabs() {
  const [activeTab, setActiveTab] = useState("organize"); //organize hired boards
  return (
    <>
       {/* hero images section with tabs*/}
        <section className="border-b bg-white py-16">
          <div className="container px-4 mx-auto">
            <div className="mx-auto max-w-6xl">
              {/* tabs */}
              <div className="flex gap-2 justify-center mb-8">
                <Button onClick={() => setActiveTab("organize")}
                  className={`rounded-lg px-6 font-medium transition-colors ${activeTab=== "organize" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  Organize Applications
                </Button>
                <Button onClick={() => setActiveTab("hired")}  className={`rounded-lg px-6 font-medium transition-colors ${activeTab=== "hired" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>Get Hired</Button>
                <Button onClick={() => setActiveTab("boards")}  className={`rounded-lg px-6 font-medium transition-colors ${activeTab=== "boards" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  Manage Boards
                </Button>
              </div>
              <div className="relative mx-auto overflow-hidden max-w-5xl rounded-lg border-gray-200 shadow-2xl">
                {activeTab === "organize" && (
                  <Image
                    src="/hero-images/hero1.png"
                    alt="organising applications"
                    width={1200}
                    height={800}
                  />
                )}
                {activeTab === "hired" && (
                  <Image
                    src="/hero-images/hero2.png"
                    alt="organising applications"
                    width={1200}
                    height={800}
                  />
                )}

                {activeTab === "boards" && (
                  <Image
                    src="/hero-images/hero3.png"
                    alt="organising applications"
                    width={1200}
                    height={800}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
        </>
  )
}

