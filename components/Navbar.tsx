// import { BriefcaseIcon } from 'lucide-react'
// import Link from 'next/link'
// import React from 'react'
// import { Button } from "@/components/ui/button";
// import { getSession } from '@/lib/auth/auth';
// import { DropdownMenu, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
// import { Avatar, AvatarFallback } from '@radix-ui/react-avatar';

// export default async function Navbar(){
//   const session = await getSession()
//   return (
//     <nav className='"border-b border-border bg-background"'>
//       <div className='container justify-between flex h-16 items-center px-4'>
//         <Link href="/" className='flex items-center gap-2 text-xl font-semibold text-primary space-x-2' >
//         <BriefcaseIcon/>
//         Job Tracker
//         </Link>

//         <div className='flex items-center gap-4'>
//           { session?.user ? (<>
//            <Link href="/dashboard">
//                 <Button
//                   variant="ghost"
//                   className="text-gray-700 hover:text-black"
//                 >
//                   Dashboard
//                 </Button>
//               </Link>
//               <DropdownMenu>
//                 <DropdownMenuTrigger>
//                   <Button variant="ghost">
//                     <Avatar>
//                       <AvatarFallback className='bg-primary text-white '>
//                         {session.user.name[0].toUpperCase()}
//                       </AvatarFallback>
//                     </Avatar>
//                   </Button>
//                 </DropdownMenuTrigger>
//               </DropdownMenu>
//           </>) : (
//             <>
//           <Link href="/signIn" className='text-gray-700 hover:text-black'>
//        <Button variant="ghost">LogIn</Button>
//           </Link>
//            <Link href="/signUp">
//          <Button className='bg-primary hover:bg-primary/90 '>Start for Free</Button>
//           </Link>
//          </>
//         )}
//         </div>

//       </div>
      
//     </nav>
//   )
// }





"use client";
import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { getSession,signOut } from "@/lib/auth/auth";
import SignOutButton from "./SignOutBtn";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
// import SignOutButton from "./sign-out-btn";
import { useSession } from "@/lib/auth/auth-client";

export default function Navbar() {
  const { data: session } = useSession();
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold text-primary"
        >
          <Briefcase />
          Job Tracker
        </Link>
        <div className="flex items-center gap-4">
          {session?.user ? (
            <>
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className="text-gray-700 hover:text-black"
                >
                  Dashboard
                </Button>
              </Link>
              <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" className="h-8 w-8 rounded-full">
      <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-primary !text-white">
          {session?.user?.name?.charAt(0)?.toUpperCase() ?? "U"}
        </AvatarFallback>
      </Avatar>
    </Button>
  </DropdownMenuTrigger>

  <DropdownMenuContent className="w-56" align="end">
    <DropdownMenuLabel className="font-normal">
      <div className="flex flex-col space-y-1">
        <p className="text-sm font-medium leading-none">
          {session?.user?.name}
        </p>
        <p className="text-xs leading-none text-muted-foreground">
          {session?.user?.email}
        </p>
      </div>
    </DropdownMenuLabel>

    <SignOutButton />
  </DropdownMenuContent>
</DropdownMenu>

              {/* <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-white">
                      {session.user.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {session.user.name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {session.user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <SignOutButton />
                </DropdownMenuContent>
              </DropdownMenu> */}
            </>
          ) : (
            <>
              <Link href="/signIn">
                <Button
                  variant="ghost"
                  className="text-gray-700 hover:text-black"
                >
                  Log In
                </Button>
              </Link>
              <Link href="/signUp">
                <Button className="bg-primary hover:bg-primary/90">
                  Start for free
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}