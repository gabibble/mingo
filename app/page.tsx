import Link from "next/link";

export default function Home() {
  return (
    <div>
      <main>
        <h1>Mingo</h1>
        <Link href="/create">Create a Game</Link>
        <br />
        <Link href="/join">Join a Game</Link>
      </main>
    </div>
  );
}
