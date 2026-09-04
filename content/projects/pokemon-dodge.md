---
title: "Pokémon Dodge"
subtitle: "A browser game you play with your face"
thumbnail: "/images/projects/pokemon-dodge.png"
tags: ["Game", "MediaPipe", "JavaScript", "AI"]
url: "https://pokemondodge.com/"
date: "2026-05"
status: "shipped"
---

## The problem

There wasn't one. I'd seen a few posts on X about face and hand tracking running in the browser and wanted to know how hard it actually was. A game was the excuse to find out.

## How I built it

I researched the options with Claude and landed on MediaPipe, which runs face mesh and hand tracking locally via WebAssembly. A proof of concept — move your head, a thing on screen moves — took about fifteen minutes. Once that worked, it was obviously going to become a game.

Head tracking came first, for dodging. Then hand tracking for firing. Then everything that makes a game a game: scoring, enemies and items, difficulty pacing, a Pokémon evolution system, a leaderboard, and an onboarding flow so people could learn the controls without being told. Music and sound effects came from Suno, and made it feel far more legitimate than it had any right to.

Vanilla JS and the Canvas API, built with Vite, deployed on Vercel from GitHub.

## What it does

It's a Pokémon-themed Space Invaders. You move your head to dodge incoming Pokéballs and raise an open hand to fire back. No keyboard, no mouse — the webcam is the controller. If you've played Wii Sports you know why this is fun: you're ducking about going pew pew pew with your hands, and it's only slightly ridiculous.

Head tracking was too hard to control on a phone, so the mobile version uses touch controls and plays like a small handheld game. It's better on desktop.

![Pokémon Dodge](/images/projects/pokemon-dodge-detail.png)

## What I took away

Simple games get played. I shared it with friends and within minutes they were competing on the leaderboard and telling me what was bad about it. One of them hacked the leaderboard to take first place, which is how I came to patch my first security vulnerability.

If you're stuck for a project idea, make a dumb game. It's the fastest way I've found to learn a new technology, because you want to keep going.
