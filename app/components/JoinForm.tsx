import { joinGame } from "@/app/join/actions";

export function JoinForm({ gameKey }: { gameKey?: string }) {
  return (
    <form action={joinGame}>
      <div>
        <label htmlFor="name">Enter Nick name</label>
        <input id="name" name="name" type="text" required />
      </div>

      {gameKey ? (
        <input type="hidden" name="code" value={gameKey} />
      ) : (
        <div>
          <label htmlFor="code">Enter Game Code</label>
          <input
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            pattern="\d{5}"
            maxLength={5}
            minLength={5}
            required
          />
        </div>
      )}

      <button>Submit</button>
    </form>
  );
}
