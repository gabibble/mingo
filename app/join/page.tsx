import { joinGame } from "./actions";

// import { Suspense } from 'react'
// import { supabase } from '@/lib/supabase'

// this is a Server Component. It runs on the server and can await data directly,
// with no useEffect and no loading state to manage by hand.
// This is a big Next.js vs. plain React difference (interview gold!).

export default function TestPage() {
  return (
    <form action={joinGame}>
      <div>
        <label htmlFor="name">Enter Nick name</label>
        <input id="name" name="name" type="text" required />
      </div>
      <div>
        <label htmlFor="code">Enter Game Code</label>
        <input
          id="code"
          name="code"
          type="text"
          inputMode="numeric"
          pattern="\d{5}"
          maxLength="5"
          minLength="5"
          required
        />
      </div>
      <button>Submit</button>
    </form>
  );
}
