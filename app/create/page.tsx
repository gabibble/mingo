import { createGame } from "./actions";
import { sampleGame } from "./sampleGame";

// Prefill the form with sample data when running locally (npm run dev) only
const isDev = process.env.NODE_ENV === "development";

export default function CreateGame() {
    return (
        <form action={createGame}>
            <div>
                <label htmlFor="title">Title</label>
                <input id="title" name="title" type="text" defaultValue={isDev ? sampleGame.title : undefined} />
            </div>
            <div>
                <label htmlFor="terms">Terms</label>
                <textarea id="terms" name="terms" defaultValue={isDev ? sampleGame.terms.join("\n") : undefined}></textarea>
            </div>
            <button>Submit</button>
        </form>

    )
}
