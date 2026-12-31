# Habit Quest 2027

A game-style habit tracker that runs entirely in your browser. Complete small daily quests to earn XP, level up, unlock gear for your hero, and fight a boss that represents laziness, procrastination and weight.

## Features

- **Activity tabs.** Today (routines in Morning, Night and Anytime), Train (a 7-day plan with 3 strength, 2 cardio and 2 rest days, plus a body map that lights up the muscles you work), Work (a pomodoro focus mode for programming, clipping and study that hides stats until you ask), Boss, Save and More.
- **Learn (brain tab).** A study library with mastery ranks per topic, a 1,000-words-a-day challenge and a one-book-a-week tracker.
- **Hide quests.** An eye button hides the quest lists, like a game HUD, to cut clutter.
- **365-peso savings challenge.** Save ₱1 on January 1, ₱2 on January 2, up to ₱365 on December 31 (₱66,795 in total), with a tappable calendar so any day can be toggled in or out.
- **Discipline meter and shadow boss.** A shadow of darkness feeds on missed days and recedes as your discipline rises.
- **Quests with automatic XP.** Physical tasks use MET values from the Compendium of Physical Activities (XP = MET × minutes). Studying, programming and creating earn a flat rate per focused minute.
- **Levels, titles and gear.** 48 levels, 12 ranks, and one gear drop per level (8 slots, 6 tiers) shown on a black hero sprite.
- **Character stats.** Strength, Intellect, Vitality, Discipline and Craft, each with perks at levels 5, 10 and 20.
- **Boss battle.** Sloth Armor (damaged by habits, with four phases, crits and a Last Stand) plus Weight HP (damaged only by real weigh-ins).
- **Year clock.** A live countdown to 2027, which turns into a countdown of the whole year once January 1 arrives.
- **Mood tracker.** Log Happy, Sad, Stressed or Exhausted each day, with a 30-day history and a look at how mood lines up with the quests you finish.
- **Sleep counter.** A live sleep timer (Going to sleep, I woke up), manual logging, a sleep goal, nightly bars and a streak of nights at goal.
- **Overdrive.** Double XP with a stress cost. It turns on automatically when you finish half of the day's quests, and cools down before burnout.
- **Streaks and bonus quests.** Key pillars (Code, Exercise, Clip), streak multipliers, daily and weekly bonus quests, and gentle penalties for missed days.
- **Gold and shop.** Spend gold on Streak Freezes, Rest Day Passes and your own real-life rewards. Spending never lowers XP or level.
- **Trackers.** Calories, weight chart and a 2027 month heatmap.
- **Smooth, quiet UI.** Motion uses only transform and opacity, and respects the reduced-motion setting.

## Run it

Open `index.html` in a browser, or host the folder with GitHub Pages (Settings, Pages, deploy from the `main` branch, root folder).

## Your data

Everything is saved in your browser's local storage on that device and site address. Nothing is sent anywhere. Clearing site data erases it, and a different address (for example, a new GitHub Pages link) starts empty. Use **Profile, Backup** to copy a backup code and restore it elsewhere.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | All styling and animation |
| `app.js` | All app logic |

## Customize

In `app.js`: `DEF` holds the starting quests, `EX` holds the XP rules for different activities, `TITLES`/`RANKS` hold the level names, `GN` holds the gear names, and `PIL` defines the key pillars.

## Notes

The weight tracker is a personal log, not medical advice.
