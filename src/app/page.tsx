import { SignUpButton,SignedOut,SignedIn,SignInButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <h1>Home page</h1>
    <SignedOut>

    <SignUpButton mode="modal"> Sign Up  </SignUpButton>
    </SignedOut>
    <SignedIn>

    <SignInButton mode="modal"> Sign In  </SignInButton>
    </SignedIn>
   </div>
  );
}
