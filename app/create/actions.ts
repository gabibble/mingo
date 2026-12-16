"use server";

import { randomInt } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase-admin"
import { redirect } from "next/navigation";

function generateGameKey(): string {
    // Generate 5 digit game key
    return randomInt(0, 100000).toString().padStart(5, "0");
}

export async function createGame(formData: FormData) {

    const termNumber = 25

    const title = String(formData.get('title')  ?? '').trim();
    if (!title) throw new Error("Please add a title");

    const terms = String(formData.get('terms')  ?? '')
        .split('\n')
        .map(term => term.trim())
        .filter(Boolean);
    if (terms.length !== termNumber) throw new Error(`There must be ${termNumber} terms`);

    let gameKey: string | undefined;
    let gameId: string | undefined;

    for (let attempt = 1; attempt <= 5; attempt++) { // Try 5 times to generate a unique game key
        const newKey = generateGameKey();

        // Send gameKey and title to supabase
        const { data, error } = await supabaseAdmin.from("game").insert({ title, game_key: newKey }).select("id").single();

        if (data) {
            gameKey = newKey;
            gameId = data.id;
            break;
        }

        // Duplicate error indicates gameKey is not unique, try again 
        if (error?.code === '23505') continue;

        if (error) {
            console.error(error.message, error.code);
            throw new Error("Couldn't create the game");
        }
    }

    if (!gameId || !gameKey) throw new Error("Couldn't find a free key");

    // generate and fetch owner token
    const { data: owner, error: ownerError} = await supabaseAdmin.from("game_owner").insert({ game_id: gameId }).select("owner_token").single();

    if (ownerError) {
        console.error(ownerError.message, ownerError.code);
        throw new Error("Couldn't connect user token");
    }

    const ownerToken: string = owner.owner_token;

    // save terms
    const { error: termsError } = await supabaseAdmin.from("term").insert(terms.map(term => ({ game_id: gameId, text: term })));
    if (termsError) {
        console.error(termsError.message, termsError.code);
        throw new Error("Couldn't add terms");
    }

    const gameObject = { gameId, gameKey, title, terms, ownerToken };
    console.log(gameObject)

    redirect('/game/')
};
