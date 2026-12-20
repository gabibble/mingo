"use server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { redirect } from "next/navigation";
import { shuffle } from "@/lib/shuffle";
import { cookies } from "next/headers";

export async function joinGame(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const code = String(formData.get("code") ?? "").trim();

  if (!name) throw new Error("Please add a name");
  if (!code) throw new Error("Please add a code");

  // FETCH GAME
  const { data, error } = await supabaseAdmin
    .from("game")
    .select("id, game_key")
    .eq("game_key", code)
    .single();

  if (error) {
    console.error(error.message, error.code);
    throw new Error("Game not found");
  }

  const { id: gameId } = data; // GAME ID

  // FETCH GAME TETMS FOR GAME ID
  const { data: termsData, error: termsError } = await supabaseAdmin
    .from("term")
    .select("id")
    .eq("game_id", gameId);

  console.log(termsData);

  if (termsError) {
    console.error(termsError.message, termsError.code);
    throw new Error("Unable to fetch game terms");
  }

  const terms = shuffle(termsData);

  console.log(terms);

  // CREATE BOARD
  const { data: board, error: boardError } = await supabaseAdmin
    .from("board")
    .insert({ game_id: gameId, player_name: name })
    .select("id")
    .single();

  if (boardError) {
    console.error(boardError.message, boardError.code);
    throw new Error("Unable to create board");
  }

  console.log(board);

  const squares = terms.map((term, index) => ({
    board_id: board.id,
    term_id: term.id,
    position: index,
  }));
  console.log(squares);

  // save squares
  const { error: squaresError } = await supabaseAdmin
    .from("square")
    .insert(squares);

  if (squaresError) {
    console.error(squaresError.message, squaresError.code);
    throw new Error("Couldn't add squares");
  }

  // Remember the player so that the game code url alwways opens to their board
  // httpOnly = page JavaScript can't read it, only the server can.
  const cookieStore = await cookies();
  cookieStore.set(`mingo_board_${code}`, board.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect(`/game/${code}`);
}
