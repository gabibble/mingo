// import { Suspense } from 'react'
// import { supabase } from '@/lib/supabase'

// this is a Server Component. It runs on the server and can await data directly,
// with no useEffect and no loading state to manage by hand.
// This is a big Next.js vs. plain React difference (interview gold!).

export default function TestPage() {
  return (
    <form>
      <div>
        <label htmlFor="title">Enter Nick name</label>
        <input id="name" name="name" type="text" />
      </div>
      <div>
        <label htmlFor="code">Enter Game Code</label>
        <input id="code" name="code" type="text" />
      </div>
      <button>Submit</button>
    </form>
  );
}
