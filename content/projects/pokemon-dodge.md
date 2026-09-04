---
title: "Pokémon Dodge"
subtitle: "A browser game you play with your face"
thumbnail: "/images/projects/pokemon-dodge.png"
tags: ["Game", "MediaPipe", "JavaScript", "AI"]
url: "https://pokemondodge.com/"
date: "2026-05"
status: "shipped"
---

If you want to have fun learning how to build with AI, just make games. This is my favourite one I've made.

It started because I wanted to know how hard face and hand tracking would be in a browser. I'd seen a few interesting posts about it on X, researched the options with Claude, found MediaPipe, and had a proof of concept working in fifteen minutes. Once it worked, I decided to build a whole game with it.

It's a Pokémon-themed Space Invaders. You move your head to dodge incoming Pokéballs and raise an open hand to fire back. No keyboard, no mouse — the webcam is the controller. If you ever played Wii Sports you know why this is fun. You're ducking around going pew pew pew with your hands, and it's only slightly ridiculous.

Once the head tracking worked, the fun part started. I layered in hand tracking for firing, then built out everything else: the scoring system, a list of enemies and items to collect, difficulty pacing, a Pokémon evolution system, a leaderboard, and an onboarding flow to teach people the controls. Making the music and sound effects in Suno was fun in itself, and made the whole thing feel far more legit to play.

![Pokémon Dodge](/images/projects/pokemon-dodge-detail.png)

The other good thing about simple games is that people will actually try them. I shared it with friends and within minutes they were competing on the leaderboard and telling me what sucked. One of them managed to hack the leaderboard to claim first place — play through and you might work out who — so I also learned how to patch my first security vulnerability.

On mobile the head tracking turned out to be too hard to control, so I switched to touch controls there and it plays like a fun handheld game. It's still better on desktop.

I'd encourage anyone stuck for a product idea to make a simple dumb game and play with all the tools out there. It's a fun way to learn new technologies, and you'll actually finish it.

**Tech stack:** Vanilla JS, Canvas API, MediaPipe Face Mesh + Hands (running locally via WebAssembly), Vite, Suno for music, deployed on Vercel from GitHub.
