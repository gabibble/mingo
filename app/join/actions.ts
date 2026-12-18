"use server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { redirect } from "next/navigation";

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

  // redirect(`/game/${code}`);
}
