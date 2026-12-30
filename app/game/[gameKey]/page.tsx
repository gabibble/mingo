import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";
import { JoinForm } from "@/app/components/JoinForm";

async function Game({ params }: { params: Promise<{ gameKey: string }> }) {
  const { gameKey } = await params;

  const cookieStore = await cookies();
  const boardId = cookieStore.get(`mingo_board_${gameKey}`)?.value;

  if (!boardId) {
    return <JoinForm gameKey={gameKey} />;
  }

  const { data, error } = await supabase
    .from("game")
    .select("id, title, game_key")
    .eq("game_key", gameKey)
    .single();

  if (error) {
    console.error(error.message, error.code);
    throw new Error("Unable to retrieve game");
  }
  const { title, id } = data;

  const { data: squaresData, error: squaresError } = await supabase
    .from("square")
    .select("id, position, tapped, term(text)")
    .eq("board_id", boardId)
    .order("position");

  if (squaresError) {
    console.error(squaresError.message, squaresError.code);
    throw new Error("Unable to load board");
  }

  console.log(squaresData);

  return (
    <>
      <div>{title}</div>
      <div>{gameKey}</div>
      {squaresData.map((square) => (
        <div key={square.id}>{square.term.text}</div>
      ))}
    </>
  );
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ gameKey: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <div>
        <Game params={params} />
      </div>
    </Suspense>
  );
}
