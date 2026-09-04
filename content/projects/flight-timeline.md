---
title: "Flight Timeline"
subtitle: "A Chrome extension that lays Skyscanner results out on a timeline"
thumbnail: "/images/projects/flight-timeline.png"
tags: ["Chrome extension", "AI"]
date: "2026-08"
status: "exploration"
---

## The problem

I was booking a multi-stop trip and couldn't hold it in my head. There were too many permutations — routes, airlines, stopover lengths — and Skyscanner shows every time in the local time zone of that airport, including the stopovers. So a 6am departure from a layover city tells you nothing about what time it is at home, how long you've actually been travelling, or whether you'll be landing somewhere at two in the morning.

I kept trying to work it out on paper. The paper didn't help either.

## How I built it

A Chrome extension. Click it on a Skyscanner results page and it opens a new tab, pulls in all the results, and lays them out on a timeline. Flights and stopovers are drawn to scale, in one consistent time zone, so you can see at a glance which option is really the shortest, where the long layovers are, and what time you'll land in your own body's clock. You can filter and sort from there.

I built it for one trip — the specific routes and places I was actually looking at — so I could make a decision and book. Then I added a bit more filtering than I strictly needed, because it was interesting.

## What it does

![Flight Timeline](/images/projects/flight-timeline-detail.png)

Exactly the above, for me, for that trip. It worked, I booked the flights, and I understood what I was booking.

## What I took away

I thought about releasing it and decided not to. The moment I used it for anything beyond my own trip the edge cases started arriving. Return fares are priced differently once you combine the legs, so showing both directions together — which is the useful view — gets messy fast. Every airline and route seems to have its own quirk.

I'd solved my problem, precisely and only my problem. Making it general-purpose would have meant handling a lot of variance I hadn't seen yet, and I know what that costs to build and keep working. For a tool I needed once, that wasn't a good trade.

That's a fine outcome. Not everything needs to become a product.
