---
title: "Flight Timeline"
subtitle: "A Chrome extension that lays Skyscanner results out on a timeline"
thumbnail: "/images/projects/flight-timeline.png"
tags: ["Chrome extension", "AI"]
date: "2026-08"
status: "exploration"
---

I was booking a multi-stop trip and couldn't hold it in my head. There were too many permutations — routes, airlines, stopover lengths — and Skyscanner shows every time in the local time zone of wherever that leg happens to be, including the stopovers. So a 6am departure from a layover city tells you nothing useful about how long you've actually been travelling, or what time your body thinks it is when you finally land somewhere.

I kept trying to work it out on paper. The paper didn't help either.

So I built a Chrome extension. You click it on a Skyscanner results page and it opens a new tab with all the results pulled in and laid out on a timeline — flights and stopovers drawn to scale, in one consistent time zone. You can see at a glance which option is genuinely the shortest, where the dead hours are, and whether you're going to be landing at two in the morning. Filtering and sorting from there.

![Flight Timeline](/images/projects/flight-timeline-detail.png)

I built it for one trip, with the specific routes and places I was actually looking at, so I could make a decision and book. It worked. I booked the flights, and for the first time I understood what I was booking.

Then I thought about releasing it, and decided not to. The moment I pushed it past my own trip the edge cases started arriving. Return fares are priced differently once you combine the legs, so showing both directions together — which is the genuinely useful view — gets messy fast. Once you're into flights, every airline and route seems to have its own quirk.

I'd solved my problem, precisely and only my problem. Making it general-purpose would have meant handling a lot of variance I hadn't seen yet, and I know roughly what that costs to build and then keep working. For a tool I needed once, it wasn't a good trade. Not everything needs to become a product.
