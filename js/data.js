window.WikiData = {
  "site": {
    "name": "Starsector Wiki",
    "shortName": "Starsector Wiki",
    "baseUrl": "https://starsector.gamewikihub.com",
    "titleSuffix": "Starsector Wiki",
    "defaultDescription": "A tactical Starsector wiki for ships, weapons, factions, colonies, fleet doctrine, combat systems, exploration, mods and survival across the Persean Sector.",
    "defaultOgImage": "/assets/images/hero/sector-command.svg",
    "lastUpdated": "2026-05-24",
    "buildStatus": "General strategy guidance; verify exact stats against your installed Starsector version and mod list."
  },
  "sourceRegistry": {
    "officialSite": {
      "label": "Fractal Softworks",
      "url": "https://fractalsoftworks.com/",
      "note": "Official Starsector site and development source."
    },
    "officialForums": {
      "label": "Fractal Softworks Forums",
      "url": "https://fractalsoftworks.com/forum/",
      "note": "Official forum for releases, mods and community strategy discussion."
    },
    "wikiGG": {
      "label": "Starsector Wiki.gg",
      "url": "https://starsector.wiki.gg/",
      "note": "Community mechanics reference for ships, weapons, factions and systems."
    },
    "modIndex": {
      "label": "Starsector Mod Index",
      "url": "https://fractalsoftworks.com/forum/index.php?topic=177.0",
      "note": "Community mod discovery and compatibility starting point."
    },
    "reddit": {
      "label": "Starsector Reddit Discussions",
      "url": "https://www.reddit.com/r/starsector/",
      "note": "Community discussion used to identify recurring beginner problems, fleet advice, colony timing debates and common mistakes."
    },
    "communityGuides": {
      "label": "Community Guides and Forum Advice",
      "url": "https://fractalsoftworks.com/forum/index.php?board=9.0",
      "note": "Player-made guides and forum discussions used to understand strategy patterns, not copied wording."
    }
  },
  "categories": [
    {
      "id": "beginner-guides",
      "title": "Beginner Guides",
      "icon": "beacon",
      "accent": "cyan",
      "directory": {
        "title": "Beginner guides for your first expedition",
        "summary": "Decide which planets you can survey after a fight. Check your return supplies, plan a fuel stop and choose a ship for your next trip.",
        "tip": "A cheap survey can still cost you the trip home. Check your return estimate again after a fight.",
        "question": "Can you finish both surveys?",
        "paragraphs": [
          "Check what your fleet still needs for combat readiness before you spend supplies on a planet. Recovering readiness uses supplies, even if you already budgeted for routine upkeep.",
          "Suppose you have 85 supplies left. You set aside 30 for the return trip, including a safety margin. Two nearby planets show full survey costs of 20 and 30 supplies. Together they cost 50, leaving 35 aboard. But suppose your fleet still needs 12 supplies to recover.",
          "You can actually spend 85 − 30 − 12 = 43 supplies on surveys. Doing both would leave you seven supplies short of your return budget. I’d take the cheaper survey and leave the other for a later visit. That leaves 23 supplies beyond your plan. If the second planet matters more, surveying just that one leaves 13 spare.",
          "Use the free preliminary survey at each uninhabited planet to get your own figures. Check the required crew and heavy machinery too. Before leaving, check fuel separately for the jump into hyperspace and the journey home."
        ],
        "scope": "Starsector 0.98.5a on PC, Normal campaign. Example costs are hypothetical. Assume enough crew, machinery and fuel, no resupply and no other expenses.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Supplies",
            "label": "Supplies · maintenance and combat readiness recovery"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Survey",
            "label": "Survey · preliminary results and full survey requirements"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Fuel",
            "label": "Fuel · jumps and hyperspace travel"
          }
        ],
        "cards": {
          "beginner-survival-guide": "Check your crew before you risk another fight.",
          "make-credits-fast": "Compare the daily profit of a trade run and an exploration job.",
          "best-starting-ships": "What would a Shepherd, Dram or Hammerhead add to your fleet?",
          "supply-fuel-basics": "Enter both legs and include any surveys in the extra costs.",
          "exploration-basics": "Read the preliminary survey and decide whether to pay for the full one."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Starting guide, money routes, first fleet, fuel, supplies and early survival."
    },
    {
      "id": "ships",
      "title": "Ships",
      "icon": "ship",
      "accent": "blue",
      "directory": {
        "title": "Hammerhead or Enforcer? Crew and DP planner",
        "summary": "Check which Starsector destroyer fits your crew reserve and deployment points, then compare eight ship guides from frigates to logistics ships.",
        "tip": "Keep spare crew for losses. Check the minimum again before deploying after a difficult battle.",
        "question": "When one more deployment point changes your choice",
        "paragraphs": [
          "Start with your fleet’s current crew and subtract its skeleton crew requirement. If you have 205 people and need 150, you have 55 spare. Set aside five for losses. That leaves 50 for one new ship.",
          "With 10 deployment points (DP) left, the standard Hammerhead uses all 50 available crew and all 10 DP. Your five-person reserve stays intact. The standard Enforcer uses only 9 DP but needs 60 crew. You would need ten more people to keep the reserve.",
          "Now lower the budget to 9 DP. Neither fits. Freeing one DP puts the Hammerhead back in reach. Recruiting ten crew instead puts the Enforcer in reach with the same reserve.",
          "If you already have 60 spare crew and 9 DP, setting the reserve to zero lets the Enforcer fit exactly. One crew loss would leave the fleet below its minimum, reducing combat readiness. The reserve is your own safety margin."
        ],
        "scope": "Starsector 0.98.5a on PC. One standard destroyer, no variants or modifiers. This compares staffing and deployment only. Check your actual hull and battle limits.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Hammerhead",
            "label": "Hammerhead · skeleton crew and DP"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Enforcer",
            "label": "Enforcer · skeleton crew and DP"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Crew",
            "label": "Crew · minimum staffing, losses and readiness"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Ship",
            "label": "Ship statistics · deployment point cost"
          }
        ],
        "cards": {
          "frigates": "Compare the crew needs of two escort pairs.",
          "destroyers": "Compare a pair of Hammerheads with an Enforcer and a Sunder.",
          "cruisers": "Choose between splitting your force and holding one line.",
          "capital-ships": "How much room will your flagship leave for escorts?",
          "phase-ships": "Plan where to emerge before you cloak.",
          "carriers": "Compare bay counts at a fixed deployment budget.",
          "logistics-ships": "Check cargo space and fuel capacity before a longer voyage.",
          "best-ships": "Decide between a Hammerhead and two Wolves for your next fight."
        },
        "lastUpdated": "2026-12-31"
      },
      "summary": "Frigates, destroyers, cruisers, capitals, carriers, phase ships and logistics hulls."
    },
    {
      "id": "weapons",
      "title": "Weapons",
      "icon": "turret",
      "accent": "orange",
      "directory": {
        "title": "Weapons and damage types",
        "summary": "Choose a weapon for the defense you need to break. Compare shield and armor modifiers, then check range, firing arcs and ammunition.",
        "tip": "When comparing two weapons, read the damage type separately from the mount type. A ballistic slot alone tells you very little about shield damage.",
        "question": "Which gun gets the next 120 flux?",
        "paragraphs": [
          "Imagine two small ballistic mounts, a target inside both guns’ 700 range and a budget of 120 flux for firing. Spend it all on one gun. Assume every shot lands on the same defense. This compares the cost of a volley, regardless of how long it takes.",
          "Light Autocannon · Three shots at 40 flux each buy three kinetic hits of 50. That gives 150 base damage. Double it against shields for 300, or halve it against armor for 75 before reduction.",
          "Light Assault Gun · Four shots at 30 flux each buy four high explosive hits of 40. The 160 base damage becomes 80 against shields or 320 against armor before reduction.",
          "If the shield stays up, the autocannon delivers 220 more shield damage for the same firing cost. Once armor is exposed, switch to the assault gun. Its 320 is a starting value. Armor strength and the size of each hit determine how much armor actually comes off.",
          "Check the flux per shot on your own gun. If the assault gun reads 40 instead of 30, only three shots fit the budget. That drops its base damage to 120 and its armor figure to 240 before reduction."
        ],
        "scope": "Starsector on PC. The weapon pages carry a 0.98a warning. The Light Assault Gun changelog records 30 flux per shot in 0.98.5a. Compare matching stats only. No dissipation, shield efficiency or other modifiers included.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Damage_Types",
            "label": "Damage types · shield and armor multipliers"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Weapons",
            "label": "Weapons · mounts, range and weapon roles"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Armor",
            "label": "Armor · reduction after the type modifier"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Light_Autocannon",
            "label": "Light Autocannon · kinetic shot cost, range and damage"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Light_Assault_Gun",
            "label": "Light Assault Gun · explosive shot cost, range and patch history"
          }
        ],
        "cards": {
          "ballistic-weapons": "Can your shield and armor guns reach the same target?",
          "energy-weapons": "Compare repeated fire with a short burst from stored charges.",
          "missile-weapons": "Pick the moment to spend a limited salvo.",
          "pd-weapons": "Check firing arcs when missiles get through on one side.",
          "beam-weapons": "Why does the shield stay up under a continuous beam?",
          "best-weapons": "Choose a first pairing and a range at which to test it."
        },
        "lastUpdated": "2026-12-31"
      },
      "summary": "Ballistic, energy, missile, PD, beam, strike and torpedo weapon references."
    },
    {
      "id": "fighters",
      "title": "Fighters",
      "icon": "wing",
      "accent": "cyan",
      "directory": {
        "title": "Fighters and carrier fitting",
        "summary": "Check whether a wing fits your Heron’s remaining bays and ordnance points. Choose a fighter, bomber or carrier guide for the next decision.",
        "tip": "Leave the other fittings in place while comparing two wings. That makes the cost of the swap easier to see.",
        "question": "Can the last bay take another Broadsword?",
        "paragraphs": [
          "The standard Heron has three fighter bays and 100 ordnance points (OP). Each wing needs a bay for its limited production chip (LPC). The wing also draws on the same OP budget as the rest of the fit.",
          "Suppose you spend 78 OP on the ship before choosing wings. Fit two Broadsword Heavy Fighter wings at 8 OP each. You have spent 94 OP and filled two bays. The last bay is open, with 6 OP left.",
          "For interception, try a Talon wing in the third bay. Its four craft cost 2 OP together. The total rises to 96 OP, leaving 4 spare. A wing of four craft still takes just one bay.",
          "For another heavy fighter wing, a third Broadsword would raise the total to 102 OP. Trim the ship fittings from 78 to 76 to make it fit. If you need those fittings, keep the Talon and test whether it can catch the incoming fighters.",
          "Already filled all three bays? Swapping one Broadsword for a Talon frees 6 OP but no bay. Remove a wing entirely if you want room for a bomber."
        ],
        "scope": "Stock Heron in Starsector 0.98.5a on PC. The wing references cover 0.98a. Use the example if your refit shows Talon at 2 OP and Broadsword at 8 OP. The 78 OP starting fit is hypothetical.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Heron",
            "label": "Heron · base ordnance points and fighter bays"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Fighter",
            "label": "Fighter bays and limited production chips"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Refit_Screen",
            "label": "Refit screen · shared ordnance budget"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Talon",
            "label": "Talon Interceptor · wing size and OP"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Broadsword",
            "label": "Broadsword Heavy Fighter · wing role and OP"
          }
        ],
        "cards": {
          "fighter-wings": "What should your wing protect or intercept?",
          "bomber-wings": "Follow an attack from launch to impact to find where it fails.",
          "carrier-doctrine": "How close should the carrier fight, and when should it send another wave?"
        },
        "lastUpdated": "2026-12-31"
      },
      "summary": "Fighter wings, bomber wings, interceptors, carrier doctrine and replacement rate."
    },
    {
      "id": "hullmods",
      "title": "Hullmods",
      "icon": "module",
      "accent": "green",
      "directory": {
        "title": "Hullmods and logistics limits",
        "summary": "Why can’t your Venture fit another logistics hullmod with ordnance points to spare? Compare two refits that cost the same and solve different problems.",
        "tip": "Before spending a story point, try swapping one regular logistics hullmod at the dock. See whether the replacement solves the problem on your next trip.",
        "question": "Why is a third logistics hullmod unavailable?",
        "paragraphs": [
          "Count the regular logistics hullmods first. A ship can carry two. The standard Venture cruiser comes with Surveying Equipment built in, so that one costs no ordnance points (OP) and leaves both slots free.",
          "Start with the Venture’s 115 OP. Set aside 70 for the rest of your fit. Augmented Drive Field uses 24 OP to raise maximum burn. Efficiency Overhaul uses nine to cut operating costs. That leaves 115 − 70 − 24 − 9 = 12 OP.",
          "High Resolution Sensors costs nine OP on a cruiser. You have enough points, but both logistics slots are taken. Removing a weapon to free more OP won’t help.",
          "At the dock, swap Efficiency Overhaul for High Resolution Sensors if you need better detection more than lower costs. Both fits leave 12 OP. To keep all three effects, consider a permanent S-mod. A logistics hullmod built in this way no longer counts toward the limit. Check the permanent effect before committing."
        ],
        "scope": "Starsector 0.98.5a on PC. Standard Venture with all three hullmods available. The other 70 OP are hypothetical and include no logistics hullmods. Both regular fits assume no S-mods.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Venture",
            "label": "Venture · cruiser hull, base OP and built-in Surveying Equipment"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Hullmods",
            "label": "Hullmods · cruiser OP table, docking, logistics limits and S-mods"
          }
        ],
        "cards": {
          "best-hullmods": "Which combat problem should your next hullmod solve?",
          "logistics-hullmods": "Find the ship limiting your speed, carrying capacity or stealth.",
          "s-mod-planning": "What else changes when you make a hullmod permanent?"
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Built-in hullmods, combat hullmods, logistics hullmods and S-mod planning."
    },
    {
      "id": "skills",
      "title": "Skills & Officers",
      "icon": "officer",
      "accent": "green",
      "directory": {
        "title": "Starsector skills and officer training",
        "summary": "If your captain has stopped learning skills, check the officer’s level and elite skills separately. Officer Training can raise both limits.",
        "tip": "Look at your regular captains before choosing Officer Training. Which of them has already reached the level limit?",
        "question": "Which captain can use another level?",
        "paragraphs": [
          "Suppose your officers show a level cap of five and a limit of one elite skill. Your destroyer captain is level five with one elite skill. Your cruiser captain is level three with none. Both are ordinary human officers.",
          "Right now the destroyer captain has reached both limits. The cruiser captain can still earn two levels and has room for an elite skill. If you only want to develop the cruiser captain, I’d spend the next battle giving that officer time in combat.",
          "Officer Training in Leadership adds one to each limit. In this example the caps rise to level six and two elite skills. The destroyer captain now has room for one more level and one more elite skill. The cruiser captain has room for three levels and two elite skills.",
          "Check the portraits again before planning your next fight. Raising the ceiling leaves each captain at their old level. They earn experience in combat, and each new level lets them learn a skill. If you need to improve the ship you fly yourself, start with Combat instead."
        ],
        "scope": "Regular human officers. The community tables are marked for 0.98a. On 0.98.5a or a modded game, use the caps and bonuses shown in your campaign. The example excludes exceptional officers and AI cores.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Officer",
            "label": "Officer experience, levels and elite skills"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Skill",
            "label": "Aptitudes and Officer Training bonuses"
          },
          {
            "url": "https://raw.githubusercontent.com/StarSectorCommunityApiDocs/CommunityApiDocs/main/src/com/fs/starfarer/api/impl/campaign/skills/OfficerTraining.java",
            "label": "Officer Training implementation · level and elite limits"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Version_history",
            "label": "Release and hotfix history"
          }
        ],
        "cards": {
          "best-combat-skills": "What kept your flagship from breaking off its last attack?",
          "best-leadership-skills": "Which Leadership choices help the officers you already have?",
          "best-industry-skills": "Would more cargo space let you finish the trip in one run?",
          "officer-training": "Which officer should you give time in the next engagement?",
          "ai-officer-builds": "What happens if you integrate a core into an automated ship?"
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Player skills, officer training, elite skills, personalities and AI officer builds."
    },
    {
      "id": "factions",
      "title": "Factions",
      "icon": "faction",
      "accent": "orange",
      "directory": {
        "title": "Factions and reputation",
        "summary": "Compare two offers for the same AI cores. See when handing them in together changes your reputation, then find the guide for a colony warning.",
        "tip": "Try comparing the offer for one Gamma core with the offer for two before you commit. Watch the reputation gain as well as the credit total.",
        "question": "Should you turn in both Gamma cores together?",
        "paragraphs": [
          "If you want reputation with Tri-Tachyon or the Persean League, take both Gamma cores to the same faction administrator in one visit. Choose both in a single hand-in. The game drops any fractional reputation from each transaction.",
          "A Gamma core starts at 10,000 credits and one reputation point. Tri-Tachyon pays three times the credits and gives half the base reputation. Hand in one and you get 30,000 credits, but the half point drops to zero. Two separate hand-ins still give zero. Together the two earn 60,000 credits and one point.",
          "The Persean League pays 150% of both base rewards. Two separate hand-ins would give 15,000 credits and one point apiece. Together you get 30,000 credits and three points because the two halves add up.",
          "I’d take the Tri-Tachyon offer if I needed the extra 30,000 credits. If I wanted better relations with the League, I’d deliver the pair there. Check the recipient before confirming, especially if you are close to a reputation limit."
        ],
        "scope": "Starsector on PC, Normal campaign. Figures use the AI core reward table from December 2026, with room for the full reputation gain. Check the offer in your build before handing over cores.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/AI_core#Giving_to_factions",
            "label": "AI core hand-ins · base rewards, faction rates and fractional points"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/AI_core#Types",
            "label": "Core types · Gamma core value"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis",
            "label": "Colony crises · faction triggers and responses"
          }
        ],
        "cards": {
          "hegemony": "What brings an AI inspection fleet to your colonies?",
          "tri-tachyon": "Trace a mercenary raid back to export competition.",
          "persean-league": "Which imports can still get through a blockade?",
          "sindrian-diktat": "Check whether your colony competes in fuel production.",
          "luddic-church": "Does the threatened colony have a Luddic Majority?",
          "luddic-path": "Count local interest before installing another core.",
          "pirates": "How do you find the base behind a raid?",
          "remnants": "Read the warning beacon before taking the fleet inside."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Hegemony, Tri-Tachyon, Persean League, Sindrian Diktat, Luddics, pirates and Remnants."
    },
    {
      "id": "colonies",
      "title": "Colonies",
      "icon": "colony",
      "accent": "green",
      "directory": {
        "title": "Colony guides for trade and upkeep",
        "summary": "Check whether a colony can get what it needs from your own worlds or from another faction. Then compare sites, upkeep and industry choices.",
        "tip": "Check the supplier’s export capacity as well as the buyer’s import capacity before you count on a shipment.",
        "question": "Why does it matter who supplies the colony?",
        "paragraphs": [
          "Imagine your colony needs eight units of one commodity. You have two possible suppliers. One is your own colony and the other belongs to another faction. Each has enough production and export capacity. Your receiving colony has 65% accessibility.",
          "For trade with another faction, count one unit of import capacity per full ten percentage points of accessibility. At 65%, the limit is six units of that commodity. You are two short. At 75% the limit rises to seven, so you would need at least 80% to cover all eight this way.",
          "Trade within your faction gets five extra units of capacity. At the original 65%, your limit for that route is 6 + 5 = 11. That covers the same need with room for three more units.",
          "Before paying to improve access, check who actually produces the goods. If your other colony can supply them, the receiving port may already have enough capacity. Check for a shipping disruption before assuming a higher limit will fix the shortage."
        ],
        "scope": "Starsector 0.98.5a on PC. Hypothetical trade routes with one supplier at a time and no disruptions. Units here measure colony trade capacity, separate from cargo in your fleet.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Colony#Accessibility",
            "label": "Accessibility · import and export limits by faction"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Colony#Resources",
            "label": "Stockpiles and shortages"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Colony#Pirates",
            "label": "Pirates and shipping problems"
          }
        ],
        "cards": {
          "colony-setup-guide": "Can you still crew the fleet and get home after founding?",
          "best-colony-locations": "Compare the resources and export routes of two possible sites.",
          "hazard-rating": "What will the same buildings cost on a harsher world?",
          "industries": "Check whether your next upgrade needs an industry slot.",
          "ai-cores": "Choose a building and compare the effects of the three core grades.",
          "colony-threats": "Trace a shortage or a warning before dispatching your fleet."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Colony setup, best worlds, hazard, industries, stability, defenses, AI cores and threats."
    },
    {
      "id": "exploration",
      "title": "Exploration",
      "icon": "scan",
      "accent": "cyan",
      "directory": {
        "title": "Exploration and salvage routes",
        "summary": "Choose whether to survey or salvage first when you have just enough machinery. Plan stops at ruins and research stations and read the warnings on your route.",
        "tip": "Check your machinery again after a salvage accident. A planet you could survey on arrival may now be out of reach.",
        "question": "Which stop should come first?",
        "paragraphs": [
          "If the survey is your priority and your machinery is close to the minimum, survey first. A full survey spends supplies but leaves your crew and heavy machinery intact. A salvage accident can cost you both.",
          "Imagine an uninhabited planet beside a wreck. Select the free preliminary survey. Suppose it shows a requirement of 40 heavy machinery and you have 42. You can afford to lose two units before the full survey. Losing three would leave 39 and force you to find one more.",
          "If you do visit the wreck first, recheck the crew requirement too. Even with all 42 units of machinery, a crew shortage can still rule out the survey. If you survey first, check your remaining supplies before committing to the wreck.",
          "This is the order I’d use to protect a survey objective. If all you want is the wreck, you can skip the full survey and save those supplies."
        ],
        "scope": "Starsector 0.98.5a on PC, Normal campaign. Assume enough crew and supplies on arrival. The displayed requirement and possible loss are examples. They do not predict an accident rate.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Survey",
            "label": "Survey · free estimate, supplies spent and equipment retained"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Heavy_Machinery",
            "label": "Heavy machinery · possible losses while scavenging"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Crew",
            "label": "Crew · salvage accidents"
          }
        ],
        "cards": {
          "domain-era-ruins": "Which survey reveals whether the planet has ruins?",
          "research-stations": "Where else should you look after searching around the star?",
          "warning-beacons": "Read the warning before committing your survey fleet.",
          "hyperspace-storms": "When would you steer around a storm?",
          "salvaging": "Compare the crew and heavy machinery needed for each target."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Ruins, derelicts, research stations, warning beacons, probes, storms, salvaging and fuel."
    },
    {
      "id": "fleet-building",
      "title": "Fleet Building",
      "icon": "fleet",
      "accent": "blue",
      "directory": {
        "title": "Fleet building and carrier choices",
        "summary": "Compare a Heron with two Condors on the same deployment budget. Check your crew, fuel and fighter bays before planning the rest of the fleet.",
        "tip": "Before buying the second Condor, check whether you can crew both hulls and still replace losses.",
        "question": "Can you afford the fourth fighter bay?",
        "paragraphs": [
          "If you have 20 deployment points left and only 160 crew to spare, I’d take a Heron. A pair of Condors gives you an extra bay, but your fleet would fall below its minimum crew requirement.",
          "A standard Heron uses all 20 points and needs 150 crew for three bays. That leaves ten people in reserve. A standard Condor costs ten points and needs 90 crew for two bays. Together the two cost 20 points and need 180 crew. You’re 20 people short.",
          "Suppose you hire another 30 people. Both options now fit. The pair leaves ten people in reserve, while the Heron leaves 40. Both choices add 60 units of fuel capacity, but the pair burns four units per light-year against the Heron’s three. Over 20 light-years the extra bay costs another 20 fuel.",
          "For a short patrol, I’d consider the pair if I had four wings worth taking. For a long trip, I’d take the Heron and keep the extra crew and fuel in reserve."
        ],
        "scope": "Starsector 0.98.5a on PC. Standard carriers with no modifiers. Spare crew means people above the existing fleet minimum. Fuel comparison covers hyperspace distance alone, excluding jumps and abilities.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Heron",
            "label": "Heron · deployment, crew, fighter bays and fuel"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Condor",
            "label": "Condor · deployment, crew, fighter bays and fuel"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Crew",
            "label": "Crew · minimum staffing and losses"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Fuel",
            "label": "Fuel · hyperspace travel and other costs"
          }
        ],
        "cards": {
          "early-game-fleets": "How many trips would pay for a new freighter?",
          "mid-game-fleets": "What can you add to an Eagle and two Hammerheads?",
          "endgame-fleets": "Which ships would you deploy first if the allowance shrank?",
          "exploration-fleets": "Choose a ship for the shortage that keeps sending you home.",
          "carrier-fleets": "Follow a wing from launch to recovery before buying another deck.",
          "phase-fleets": "Plan an attack with a safe way back to the line."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Early, midgame, endgame, exploration, smuggling, carrier, phase and doctrine fleets."
    },
    {
      "id": "combat",
      "title": "Combat",
      "icon": "target",
      "accent": "red",
      "directory": {
        "title": "Combat guides for shields, weapons and positioning",
        "summary": "Find out how an Ion Beam can disable a weapon through a raised shield. Then check flux, armor hits, missile timing and fighter orders.",
        "tip": "Watch which weapon hit you. An Ion Beam and an Ion Cannon interact differently with a raised shield.",
        "question": "How did the Ion Beam get through?",
        "paragraphs": [
          "A raised shield can stop the hit and still let an Ion Beam arc reach a weapon or engine. The chance rises with hard flux. Soft flux adds to the bar but does nothing to help that arc penetrate.",
          "Picture two ships with 10,000 flux capacity each. One has 500 hard flux and 5,500 soft. The other has 5,000 hard and 1,000 soft. Both bars read 60% full, yet their hard flux levels are only 5% and 50% of capacity respectively.",
          "Against the same Ion Beam, the second ship is more exposed to a piercing arc. Those percentages describe flux levels. They do not give the odds of losing an engine.",
          "If you see a disabled mount behind an intact shield, identify the attacker before changing how you fly. An Ion Cannon cannot send an arc through a shield. For that weapon, check whether the shot reached an uncovered part of the ship."
        ],
        "scope": "Starsector 0.98.5a on PC. Hypothetical flux readings with identical defenses. This example compares the risk of an arc, without predicting individual hits.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Ion_Beam",
            "label": "Ion Beam · hard flux and shield penetration"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Damage_Types",
            "label": "Damage · EMP effects and which weapons can arc through shields"
          }
        ],
        "cards": {
          "flux-management": "Read the divider on the flux bar and look for room to vent.",
          "shield-mechanics": "Did the shot miss your shield arc or overload the ship?",
          "armor-mechanics": "Compare repeated hits on a single patch of armor.",
          "missile-saturation": "Watch which missiles arrive together and which get intercepted.",
          "fighter-control": "When should you recall the wings for another attack?",
          "battle-positioning": "Find a position your slowest ship can reach and leave safely."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Flux, shields, armor, EMP, missiles, fighters, carrier warfare and battle positioning."
    },
    {
      "id": "economy",
      "title": "Economy",
      "icon": "credits",
      "accent": "orange",
      "directory": {
        "title": "Economy and fleet expenses",
        "summary": "Can you afford a shipment if payroll comes before the sale? Work out your buying limit, then compare trade, smuggling, bounties and commissions.",
        "tip": "If the monthly balance already includes your new hires, use that figure directly. Counting the same wages twice makes a safe deal look too expensive.",
        "question": "How much can you spend on cargo today?",
        "paragraphs": [
          "If you expect to sell next month, open the third tab of the Command screen before you buy. Income and expenses settle on the first of the month. You can go into debt even on a profitable trip if you spend the money you need for payroll.",
          "Suppose you have 24,000 credits left after hiring 40 crew above the fleet minimum and 10 marines. Before you hired them, you expected to pay 3,600 credits at the start of next month after accounting for income. The extra crew cost 5 credits each per month and the marines cost 20 each. Each group adds 200 credits.",
          "The new bill is 4,000 credits. Keep another 1,000 for fuel and supplies before the sale. That leaves 19,000 for cargo. A shipment costing 19,500 would put you 500 short if the sale slips past payday.",
          "I’d buy a smaller batch and check the expected proceeds again. If the goods sell before payday, the timing changes. Count the sale money once you actually have it."
        ],
        "scope": "Starsector 0.98.5a on PC, Normal campaign. Hypothetical budget with one monthly payment before the sale, a full month of the additional wages and no other transactions.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Credits",
            "label": "Credits · monthly settlement, debt, reserve crew and marine pay"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Crew",
            "label": "Crew · minimum staffing and hiring costs"
          }
        ],
        "cards": {
          "trading-guide": "What remains after tariffs and the cost of getting there?",
          "smuggling-guide": "Are the savings worth a patrol inspection?",
          "bounty-guide": "Does the contract name a flagship, a base or a whole system?",
          "commissions": "Is the monthly payment worth going to war with your sponsor’s enemies?"
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Trading, smuggling, bounties, commissions, black markets and credit routes."
    },
    {
      "id": "mods",
      "title": "Mods",
      "icon": "mod",
      "accent": "cyan",
      "directory": {
        "title": "Starsector mods and dependencies",
        "summary": "Compare the files for Nexerelin and Unknown Skies. Spot a shared library, a missing dependency and a game version mismatch before you try a campaign.",
        "tip": "Save the full mod version beside your library list. A newer package may have changed its requirements.",
        "question": "Does having MagicLib cover both mods?",
        "paragraphs": [
          "Open the mod_info.json file for the exact release you downloaded. Read the dependencies and gameVersion fields separately. These two releases share MagicLib, but each names another library.",
          "Nexerelin 0.12.3d lists LazyLib and MagicLib. Its gameVersion is 0.98.5a-RC10. Unknown Skies 3.0.3 lists LunaLib and MagicLib. Its gameVersion is 0.98a-RC8.",
          "That gives three distinct library names across the two files. If you have LazyLib and MagicLib, you have both names from the Nexerelin list. For Unknown Skies you still need to check LunaLib. Pay attention to the middle of each name when comparing folders.",
          "Even with all three libraries present, the two authors named different game builds. Verify the release notes and library versions for your installation before combining mods. I’d test on a separate campaign and keep the original setup intact."
        ],
        "scope": "PC. This example compares only the direct dependencies in two tagged source files. It makes no claim that the releases run together or that an existing save will load.",
        "references": [
          {
            "url": "https://raw.githubusercontent.com/Histidine91/Nexerelin/v0.12.3d/mod_info.json",
            "label": "Nexerelin 0.12.3d · author’s mod_info.json"
          },
          {
            "url": "https://raw.githubusercontent.com/JamesTripleQ/Unknown-Skies/v3.0.3/mod_info.json",
            "label": "Unknown Skies 3.0.3 · author’s mod_info.json"
          }
        ],
        "cards": {
          "nexerelin": "Who handles alliances while you serve under a commission?",
          "industrial-evolution": "Check save compatibility before choosing a production building.",
          "ship-weapon-pack": "Compare bounty rewards before choosing a mode.",
          "unknown-skies": "Which star variants do you want in your sector?",
          "tahlan-shipworks": "Check the settings for Kassadar and the Legio Infernalis.",
          "starship-legends": "What should you check before recovering a famous derelict?",
          "iron-shell": "Compare the release notes with the game version in the package.",
          "best-mods": "Would you rather change faction politics or try new weapons?"
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Nexerelin, Industrial Evolution, ship packs, faction mods, compatibility and load order."
    },
    {
      "id": "guides",
      "title": "Guides",
      "icon": "manual",
      "accent": "green",
      "directory": {
        "title": "Starsector strategy guides",
        "summary": "Will both ships recover before the next fight? Compare two readiness bars, then choose a guide for combat, officers, fleet doctrine or your first colony.",
        "tip": "Check the recovery rate on each ship. Two ships can lose the same amount of readiness and need different amounts of time to get it back.",
        "question": "Which ship needs more time between fights?",
        "paragraphs": [
          "An Eagle and a Hammerhead each spend 12 percentage points of combat readiness on a standard deployment. If you have three days to recover, the Hammerhead can regain all 12. The Eagle will still be three points short.",
          "Suppose both ships started at their maximum. The Eagle regains three points per day. Three days restore nine points and the fourth day covers the remaining three. The Hammerhead regains five points per day. It needs only two more points after the first two days.",
          "If you need both ships back at their starting readiness, allow four full days of recovery. If you move on after three, check whether another ship can take the Eagle’s place. If neither bar is moving, check your supplies and whether you suspended repairs in the Fleet menu."
        ],
        "scope": "Starsector 0.98.5a on PC. Standard hulls with enough crew and supplies, no recovery modifiers and no extra readiness loss. Count days of active recovery. The target here is the readiness each ship had before the fight.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Eagle",
            "label": "Eagle · readiness per deployment and daily recovery"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Hammerhead",
            "label": "Hammerhead · readiness per deployment and daily recovery"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Supplies",
            "label": "Supplies · readiness recovery and suspended repairs"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Combat_Readiness",
            "label": "Combat readiness · reading recovery rates"
          }
        ],
        "cards": {
          "colony-guide": "What must stay aboard when you found a colony?",
          "flux-warfare": "When should you stop firing or drop shields?",
          "fleet-doctrine-theory": "Which ship creates an opening and which one follows through?",
          "ai-manipulation": "Where does your captain start taking risks?",
          "officer-min-maxing": "What would an elite skill change on this ship?",
          "best-ship-tier-list": "Compare opening groups on a fixed deployment budget."
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Beginner survival, money, colonies, flux warfare, officers and endgame optimization."
    },
    {
      "id": "maps-sector",
      "title": "Maps & Sector",
      "icon": "map",
      "accent": "blue",
      "directory": {
        "title": "Sector map and route planning",
        "summary": "Compare two stops on the way home. A system close to your fleet can cost more fuel than a more distant one. Check the whole route before you turn.",
        "tip": "Choose your return market first. Measure both possible routes to that same destination so you can compare their fuel costs.",
        "question": "Which detour fits the return trip?",
        "paragraphs": [
          "Suppose you are in hyperspace, 12 light-years from your return market. You want to visit one more system. The near one is three light-years away but leaves you 14 from home. The other is six away and leaves you eight from home.",
          "Add both legs before comparing. The nearer stop makes a 17 light-year trip. The farther one takes only 14. At a steady five fuel per light-year, that’s 85 fuel for the near stop or 70 for the farther one. Flying straight home costs 60.",
          "Suppose you have 75 fuel for travel after setting aside your jump costs and emergency reserve. The nearer stop would take ten more than you budgeted. The farther one leaves five spare. I’d visit the farther system if both stops looked equally useful.",
          "Use your own fleet’s fuel rate. Remember to account for the fuel you’ll need to enter hyperspace again after the stop. If a storm takes you off course, measure the remaining distance again."
        ],
        "scope": "Starsector 0.98.5a on PC. Hypothetical routes and constant travel rate. The comparison excludes jumps, abilities, terrain effects and refueling.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Fuel",
            "label": "Fuel · hyperspace travel and jump costs"
          },
          {
            "url": "https://starsector.wiki.gg/wiki/Hyperspace",
            "label": "Hyperspace · fleet fuel display, routes and storms"
          }
        ],
        "cards": {
          "core-worlds": "Where will you store equipment and buy fuel on the way back?",
          "hyperspace": "Which jump point leaves you closer to your destination?",
          "gates": "What do you still need after discovering a gate?",
          "resource-worlds": "Which survey reveals the deposits you want?",
          "cryosleepers": "How does the ship’s location affect a future colony?"
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Core worlds, hyperspace, gates, Domain-era structures, resource worlds and hazards."
    },
    {
      "id": "patch-notes",
      "title": "Patch Notes",
      "icon": "signal",
      "accent": "orange",
      "directory": {
        "title": "Patch notes and build numbers",
        "summary": "Compare the April 2025 and November 2026 RC8 builds before following save recovery advice or checking mod requirements.",
        "tip": "When reporting a loading problem, include the full build that last opened the campaign and the full build that failed.",
        "question": "Which RC8 are you running?",
        "paragraphs": [
          "Read the digits before the dash. The community version history lists 0.98a-RC8 on April 18, 2025 and 0.98.5a-RC8 on November 18, 2026. If an old mod names the first build, a report about the second one doesn’t tell you whether that mod will work.",
          "November 11, 2026. Alexander Mosolov announced 0.98.5a with the Sindrian Diktat story and Survival mode. This is the release to check if you are looking for the new campaign options.",
          "November 23, 2026. Mosolov said the RC9 hotfix addressed a problem loading some saves from an earlier hotfix in RC8. The post says 0.95a-RC9. The community history lists 0.98.5a-RC9 on that date. Keep the full version from your own installation when comparing reports.",
          "December 8, 2026. Mosolov announced 0.98.5a-RC10 with additional fixes. If a save still fails, keep a copy and record the mod versions alongside the two game builds before testing changes."
        ],
        "scope": "Selected PC releases through December 8, 2026. Dates on developer posts use UTC. The two RC8 dates come from the community version history.",
        "references": [
          {
            "url": "https://starsector.wiki.gg/wiki/Version_history",
            "label": "Community version history · both RC8 builds and the RC9 entry"
          },
          {
            "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n22l5odtbc2x",
            "label": "Alexander Mosolov · November 11 release"
          },
          {
            "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n2ytandozc26",
            "label": "Alexander Mosolov · November 23 save fix and RC9 label"
          },
          {
            "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o",
            "label": "Alexander Mosolov · December 8 hotfix"
          }
        ],
        "cards": {
          "patch-notes": "Read the release highlights and the account of the RC8 loading issue.",
          "mod-compatibility": "How can you test a hotfix while keeping a working campaign?"
        },
        "lastUpdated": "2026-12-30"
      },
      "summary": "Version changes, major mod updates, development notes and compatibility watchpoints."
    }
  ],
  "transmissions": [
    "Burn speed wins campaigns before the first shot is fired.",
    "A fleet that cannot disengage is not exploring. It is gambling.",
    "Flux is not a bar. It is the battle economy.",
    "Colonies invite attention. Build patrols before pride.",
    "The transponder is a diplomatic weapon and a liability.",
    "Missiles are not damage. They are timing.",
    "If the warning beacon says high danger, believe the beacon."
  ],
  "infoPages": {
    "about": {
      "title": "About this Starsector guide",
      "summary": "How GameWikiHub checks its Starsector guides, why a small detour can change the fuel shopping list and how to report a mismatch.",
      "body": "<p>GameWikiHub publishes this independent fan guide for Starsector players. The guides cover ships, fleet planning, exploration and colonies. Fractal Softworks develops the game.</p><h3>How we check a guide</h3><p>We use AI to help research, draft and check articles. We compare claims with developer notes and community references. Check the version and source links before using a figure with a different game build or mod list.</p><h3>Why does a short detour add a whole unit of fuel?</h3><p>Try the <a href=\"/beginner-guides/supply-fuel-basics/#fleet-planner\">round-trip calculator</a> and select <strong>Reset example</strong>. Change fuel on hand to 150. Leave all other fields as they are. Read just the fuel column for this check.</p><p>The example uses 12 light-years out and 14 back. At 4.5 fuel per light-year, the trip takes 117 fuel. Add 8 for extra costs and 25 for the reserve. Your 150 covers that exact amount.</p><p>Change only the return distance to 14.1. The trip now takes 117.45 fuel. The planner rounds that up to 118 before adding the extras and reserve. You need 151, so the shopping list calls for one more unit. These are sample inputs and the rounding is a planning choice.</p><h3>Report a mismatch</h3><p>Use the email address on our <a href=\"/contact/\">contact page</a>. Include the guide link, your game version and any relevant mods. For a calculator issue, send the inputs, the result you saw and what you expected.</p>",
      "scope": "Editorial process and a fuel estimate with hypothetical inputs",
      "lastUpdated": "2026-12-30",
      "references": [
        {
          "label": "GameWikiHub editorial policy and review process",
          "url": "https://gamewikihub.com/about"
        },
        {
          "label": "Fractal Softworks on IndieDB — game developer and publisher",
          "url": "https://www.indiedb.com/company/fractal-softworks"
        }
      ]
    },
    "privacy-policy": {
      "title": "Privacy Policy",
      "body": "<p><strong>Effective date:</strong> December 30, 2026</p> <p>You can read these guides without an account.</p> <h3>When you email us</h3> <p>We receive your email address and the details you send so we can respond to corrections and privacy requests. Our contact address forwards messages to a private QQ Mail inbox. Only the site operator currently has access to that inbox.</p> <p>There is no scheduled deletion. Messages may remain in the inbox indefinitely, subject to the mail provider’s retention practices. Please leave out sensitive details.</p> <h3>Automatically processed information</h3> <p>Hosting, analytics, security and advertising providers may process technical information such as IP address, browser type, device type, pages visited, referring pages, approximate location and timestamps.</p> <h3>Cookies and advertising</h3> <p>Pages on this network load Google AdSense code. Google and other vendors use advertising cookies where permitted. These let Google and its partners show ads based on previous visits to this site or other websites. They may also process IP addresses and device identifiers to measure ads and detect fraud.</p> <p>You can turn off personalized ads in <a href=\"https://www.google.com/settings/ads\">Google Ads Settings</a>. This does not turn off all ads. See <a href=\"https://policies.google.com/technologies/partner-sites\">how Google uses site data</a> and <a href=\"https://optout.aboutads.info/\">choices for participating third parties</a>.</p> <p>See the <a href=\"https://gamewikihub.com/privacy-policy#choices\">GameWikiHub privacy policy</a> for network-wide data practices and privacy choices. To change a choice, return to the site where you made it in the same browser and look for Google’s privacy controls. If they are missing, contact us with the page address and your region.</p> <p>You can block cookies or clear site data in your browser. Clearing data may remove saved preferences and consent choices for that site.</p> <h3>Third-party links</h3> <p>External links to official resources, forums, wikis, mod pages or community sites are governed by those sites&apos; own policies.</p> <h3>Contact</h3> <p>Questions about this policy can be sent through the <a href=\"/contact/\">contact page</a>.</p>"
    },
    "contact": {
      "title": "Contact",
      "summary": "Send a Starsector Wiki correction or privacy request to GameWikiHub. Include the guide URL and game build for a correction. Leave out private details.",
      "lastUpdated": "2026-12-21",
      "body": "<p>Email <a href=\"mailto:contact@gamewikihub.com\">contact@gamewikihub.com</a> to correct a Starsector guide, suggest a topic or request a removal.</p><h3>Report a guide error</h3><p>Put the guide title in the subject. Paste the page URL and the line in question, then explain what happened in your game. Include the full build number, any relevant mods and a link to the patch note or mod release if you have one.</p><p><strong>Example subject</strong> &mdash; Mod compatibility guide, RC8 save loading. In the message, tell us which build last opened the save and whether a fresh campaign works.</p><h3>Privacy requests</h3><p>Use the same email address with the subject “Privacy request”. Identify the page or earlier message involved. Leave out passwords, game keys, payment information and full save files.</p><p>Messages go to the site operator’s private QQ Mail inbox. Read <a href=\"https://gamewikihub.com/privacy-policy\">how GameWikiHub handles email</a> or see the <a href=\"/privacy-policy/\">Starsector Wiki privacy policy</a>.</p><h3>Game support</h3><p>This inbox handles the independent wiki. For help with a game purchase, start with <a href=\"https://fractalsoftworks.com/\">Fractal Softworks</a>.</p>"
    }
  },
  "pages": [
    {
      "category": "beginner-guides",
      "id": "beginner-survival-guide",
      "title": "Beginner Survival Guide",
      "summary": "Before your first long trip, check both crew limits. Too few hands hurt combat readiness. Too many people aboard can eat into your return supplies.",
      "stats": [
        "Normal campaign",
        "Crew minimum vs capacity",
        "Excess cost per day",
        "Separate fuel budget"
      ],
      "tags": [
        "Normal campaign",
        "Crew minimum vs capacity",
        "Excess cost per day",
        "Separate fuel budget",
        "Start in Normal mode",
        "Read both crew limits",
        "Would you leave port with 33 supplies?",
        "Pick a safer departure"
      ],
      "sections": [
        {
          "h": "Start in Normal mode",
          "body": "<p>For a first campaign I’d choose Normal so the tutorial is available. The separate Survival mode removes the tutorial and Easy difficulty and changes ship fuel capacities.</p><p>Choose a nearby destination with a place to resupply on the way back. Set aside fuel for entering and crossing hyperspace and allow for abilities such as Emergency Burn. Then check supplies separately. A full tank cannot cover maintenance.</p>"
        },
        {
          "h": "Read both crew limits",
          "body": "<p>Before hiring, compare your crew with the fleet’s combined skeleton requirement. Going below that minimum reduces combat readiness. A margin helps after combat losses, but check how many people your ships can accommodate.</p><p>Every unit above crew capacity costs <strong>0.1 extra supplies per day</strong>. Excess cargo and fuel also incur a penalty. Check all three after salvaging, when you may also have lost crew or supplies in an accident.</p>"
        },
        {
          "h": "Would you leave port with 33 supplies?",
          "body": "<p>Imagine a five-day trip home. Your estimate for routine use is 16 supplies for the whole trip. You expect another 6 for combat readiness recovery and want 4 left on arrival. These are example figures. Without an overload you need <strong>26 supplies</strong>, leaving 7 spare from a stock of 33.</p><p>Now suppose you carry 165 crew with room for 145 and no other excess. Those 20 extra people add 2 supplies per day. Across five days that adds 10, so the target rises to <strong>36</strong>. With 33 aboard you would miss it by 3.</p>"
        },
        {
          "h": "Pick a safer departure",
          "body": "<p>I’d buy the shortfall before leaving if it fits, then check the consumption estimate again. If buying supplies would overload the hold, check the next closer stop instead. At the same crew count each extra day adds 2 supplies in penalties alone, plus ordinary upkeep.</p><p>Alternatively, if you can leave port with only 159 crew and still cover the minimum with a margin, the excess falls to 14. That costs 7 over five days and brings the total back to 33. It meets the target exactly, with no allowance beyond the 4 you set aside.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan the return trip",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Check tanker and freighter space",
          "href": "/ships/logistics-ships/"
        },
        {
          "label": "Choose a starting hull",
          "href": "/beginner-guides/best-starting-ships/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialForums",
        "reddit",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, 0.98.5a. Community references. The return trip uses hypothetical costs, a constant crew count, no marines and no new battles. Use your fleet’s displayed rates.",
      "references": [
        {
          "url": "https://starsector.wiki.gg/wiki/Survival_mode",
          "label": "Survival mode changes to the tutorial and fuel tanks"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Crew",
          "label": "Skeleton crew requirements and losses"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Supplies",
          "label": "Excess capacity penalties, deployment and maintenance"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Fuel",
          "label": "Fuel use in hyperspace and for abilities"
        }
      ]
    },
    {
      "category": "beginner-guides",
      "id": "make-credits-fast",
      "title": "How to Make Credits Fast",
      "summary": "Compare what you keep per campaign day, then check whether you can pay the crew before the buyer pays you. A short cargo run can beat a much larger mission reward.",
      "stats": [
        "Net credits per day",
        "Trade or exploration",
        "Month-end cash",
        "Break-even sale"
      ],
      "tags": [
        "Net credits per day",
        "Trade or exploration",
        "Month-end cash",
        "Break-even sale",
        "Check which bills land first",
        "Price a complete run",
        "Which offer pays faster?",
        "Set a minimum sale price"
      ],
      "sections": [
        {
          "h": "Check which bills land first",
          "body": "<p>Open the third tab of the Command screen. Check the monthly income and expenses together. The balance settles on the first day of the month. If that date falls before your next sale, set aside enough credits to cover a net expense.</p><p>Suppose you have 13,500 credits and tomorrow’s net bill is 4,000. You can tie up at most <strong>9,500 credits</strong> before the bill, even with fuel and supplies already aboard. Spending 10,000 now leaves 3,500, a shortfall of 500. Look for a smaller purchase or a job that needs no advance payment.</p>"
        },
        {
          "h": "Price a complete run",
          "body": "<p>Compare a cargo purchase you can make now with an exploration offer. For cargo, use the total cost to buy the batch and a conservative estimate of what the sale will put in your wallet. Account for any fees once. For the mission, use the payment offered and leave speculative loot out.</p><p>Estimate the time until your fleet can start another job, including any empty return leg. Charge the route for the fuel and supplies you expect to replace, even if you already own them. Use the <a href=\"/beginner-guides/supply-fuel-basics/\">fleet planner</a> to separate consumption from reserves you intend to bring home.</p>"
        },
        {
          "h": "Which offer pays faster?",
          "body": "<p>Here is a hypothetical comparison with enough cash for either route, the same fleet and no battle damage. The figures exclude recurring overhead shared by both choices.</p><ul><li><strong>Cargo.</strong> Sell for 18,000 credits, subtract 10,000 for the goods and 3,200 to restock. That leaves 4,800 over four days, or <strong>1,200 credits per day</strong>.</li><li><strong>Exploration.</strong> Collect 24,000 credits and spend 9,000 to restock. That leaves 15,000 over fifteen days, or <strong>1,000 credits per day</strong>.</li></ul><p>I would take the cargo run if I could finish it in four days. A fifth day drops the rate to 960 even before charging for the extra supplies. If I expect that delay, I would take the mission instead.</p>"
        },
        {
          "h": "Set a minimum sale price",
          "body": "<p>The cargo must bring in 13,200 credits just to recover the purchase and restocking costs. To match the mission’s pace over four days, add 4,000 more. Your target is <strong>17,200 credits for the batch</strong>.</p><p>If the buyer might pay only 16,000, you still make 2,800, or 700 per day. Pass on that purchase if the mission is within reach. If you can afford only a smaller batch, recalculate with its own sale estimate and the full trip cost.</p>"
        }
      ],
      "related": [
        {
          "label": "Budget fuel and supplies",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Check a survey stop",
          "href": "/beginner-guides/exploration-basics/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Standard campaign, 0.98.5a. Community references. All prices, payments and travel times here are examples.",
      "references": [
        {
          "label": "Credits · monthly settlement, trade and missions",
          "url": "https://starsector.wiki.gg/wiki/Credits"
        },
        {
          "label": "Supplies · maintenance and combat recovery",
          "url": "https://starsector.wiki.gg/wiki/Supplies"
        },
        {
          "label": "Fuel · hyperspace use and refilling",
          "url": "https://starsector.wiki.gg/wiki/Fuel"
        }
      ]
    },
    {
      "category": "beginner-guides",
      "id": "best-starting-ships",
      "title": "Best Starting Ships",
      "summary": "Choose a Shepherd for surveying, a Dram for extra fuel or a Hammerhead for a stronger front line. Check spare crew and running costs before adding a hull.",
      "stats": [
        "Shepherd · survey support",
        "Dram · fuel tanker",
        "Hammerhead · combat",
        "Minimum crew"
      ],
      "tags": [
        "Shepherd · survey support",
        "Dram · fuel tanker",
        "Hammerhead · combat",
        "Minimum crew",
        "A Shepherd for your first survey trip",
        "A Dram when the tanks are too small",
        "A Hammerhead when you need a fighting ship",
        "Test the purchase against your crew roster"
      ],
      "sections": [
        {
          "h": "A Shepherd for your first survey trip",
          "body": "<p>My first pick for a small fleet that already wins its fights is the <strong>Shepherd</strong>. It adds 100 cargo capacity and carries Surveying Equipment and a Salvage Gantry. Surveying Equipment reduces the machinery requirement and supplies spent on a full survey. Check the final quote at the planet.</p><p>The drone tender needs 15 crew, uses 3 supplies per month for base maintenance and adds 1 fuel per light-year. Its hull has little armor. If your combat ships cannot protect a tender, solve that problem first.</p>"
        },
        {
          "h": "A Dram when the tanks are too small",
          "body": "<p>The <strong>Dram</strong> adds 300 fuel capacity but only 15 cargo capacity. Its minimum crew is 5. Budget 2 supplies per month and 1 fuel per light-year for the tanker itself.</p><p>Suppose the tanks are full but a planned round trip still needs 120 more fuel. Across 30 light-years of hyperspace travel, adding the Dram also adds 30 fuel to the travel bill. You need room for 150 extra fuel, so the tanker covers the gap with 150 capacity to spare. That calculation holds other costs fixed. Check the fleet’s new total and buy the fuel before departure.</p>"
        },
        {
          "h": "A Hammerhead when you need a fighting ship",
          "body": "<p>For a destroyer that can fight head-on, look at the standard <strong>Hammerhead</strong>. Its two medium ballistic mounts and front shield reward keeping the bow toward the target. Watch the flanks when enemies split up.</p><p>It takes 50 crew and adds 100 cargo capacity. Base maintenance costs 10 supplies per month and travel costs 2 fuel per light-year. Deployment and recovery can cost you more. Buying one for cargo alone commits far more crew and maintenance than a Shepherd with the same cargo capacity. For a cargo run, <a href=\"/fleet-building/early-game-fleets/\">check when a freighter pays for itself</a>.</p>"
        },
        {
          "h": "Test the purchase against your crew roster",
          "body": "<p>Imagine you have 20 crew beyond your current fleet’s minimum. A Shepherd leaves 5 spare. A Dram leaves 15. Taking both uses all 20, so a single crew loss would put you below the combined minimum and hurt combat readiness. A Hammerhead alone needs another 30.</p><p>These are candidates for your first additions. Buy only the hull that solves the immediate problem, then recheck the ship’s actual stats, your remaining crew and the <a href=\"/beginner-guides/supply-fuel-basics/\">round-trip budget</a>.</p>"
        }
      ],
      "related": [
        {
          "label": "Choose a survey target",
          "href": "/beginner-guides/exploration-basics/"
        },
        {
          "label": "Compare early income",
          "href": "/beginner-guides/make-credits-fast/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Base hulls in the standard 0.98.5a campaign, without modifiers. Excludes Survival mode. Community ship data. Trip and crew scenarios are illustrative.",
      "references": [
        {
          "label": "Shepherd · logistics, equipment and defenses",
          "url": "https://starsector.wiki.gg/wiki/Shepherd"
        },
        {
          "label": "Dram · fuel capacity and upkeep",
          "url": "https://starsector.wiki.gg/wiki/Dram"
        },
        {
          "label": "Hammerhead · standard hull and forward armament",
          "url": "https://starsector.wiki.gg/wiki/Hammerhead"
        },
        {
          "label": "Crew · minimums and readiness",
          "url": "https://starsector.wiki.gg/wiki/Crew"
        },
        {
          "label": "Supplies · maintenance modifiers and recovery",
          "url": "https://starsector.wiki.gg/wiki/Supplies"
        },
        {
          "label": "Survey · equipment effects",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        },
        {
          "label": "Survival mode · altered tank capacity",
          "url": "https://starsector.wiki.gg/wiki/Survival_mode"
        }
      ]
    },
    {
      "category": "beginner-guides",
      "id": "supply-fuel-basics",
      "title": "Fuel and Supply Calculator",
      "summary": "Plan a round trip without resupplying. Enter both legs, time away and fleet rates to see what to buy before you leave.",
      "stats": [
        "Fuel per light-year",
        "Supplies per day",
        "Return reserves"
      ],
      "tags": [
        "Fuel per light-year",
        "Supplies per day",
        "Return reserves",
        "Choose the right fleet readings",
        "Worked example for a 26 LY trip",
        "Is a side trip worth the delay?",
        "When to turn back",
        "Check the limits before loading"
      ],
      "sections": [
        {
          "h": "Choose the right fleet readings",
          "body": "<p><strong>Fuel follows distance.</strong> Use the whole fleet’s fuel cost per light-year of hyperspace travel. Burn level describes speed. If you only have a burn level, you still need a fuel rate. Use the actual path you intend to fly, including a longer return leg if you plan to detour.</p><p><strong>Supplies follow time.</strong> Use a daily rate for the whole fleet and count every day away, including days spent at the destination. If you can replenish both resources en route, plan each stretch between stops separately. Set the return leg to zero for a one-way stretch.</p><p>Add expected jump or ability costs to extra fuel only when the distance estimate excludes them. Budget additional repairs or recovery in extra supplies. If your daily estimate already includes those costs, leave them out of the extras. Keep a separate reserve for unexpected delays.</p>"
        },
        {
          "h": "Worked example for a 26 LY trip",
          "body": "<p>Suppose the outbound trip covers 12 LY and the return covers 14 LY. Allow 30 days in all. You have <strong>100 fuel and 50 supplies</strong> before shopping. The extra costs below are planning allowances. Check the actual costs for your own route.</p><ul><li><strong>Fuel.</strong> At 4.5 fuel per LY the legs cost 54 and 63. That makes 117 for travel. Add 8 for extras and 25 for the return reserve. You need 150 fuel, so buy <strong>50 more</strong>.</li><li><strong>Supplies.</strong> At 1.25 per day, 30 days use 37.5. Round that up to 38 for shopping. Add 6 for extras and 10 in reserve. You need 54 supplies, so buy <strong>4 more</strong>.</li></ul><p>Already carrying 160 fuel? That leaves 10 above the target. The 25 in reserve is already inside the 150. A fuel surplus cannot cover a supply shortage.</p>"
        },
        {
          "h": "Is a side trip worth the delay?",
          "body": "<p>Try the 26 LY example with <strong>160 fuel and 56 supplies</strong> aboard. Set aside the 8 extra fuel and 25 reserve. That leaves 127 for travel. A 2 LY detour brings the route to 28 LY and costs 126 fuel in total for travel. A third extra LY would push travel alone to 130.5.</p><p>Now check time. The 6 extra supplies and 10 reserve leave 40 for daily use. At 1.25 per day that buys 32 days, just two beyond the original 30. A stop adding 2 LY and three days fits the tanks but needs 42 supplies for daily use after rounding. Bring two more supplies or cut a day. Count the distance back to your original route and enter any new jump costs separately.</p>"
        },
        {
          "h": "When to turn back",
          "body": "<p>At the far end, set the outbound distance to zero. Enter just the route home, the days still to go, your remaining stock and any extra costs still ahead. Keep your planned reserves.</p><p>For example, 14 LY at 4.5 fuel per LY takes 63 fuel. With 25 set aside and no further extras, the return target is 88. If you have 84, the trip fits the distance estimate but leaves only 21 in reserve. Find another 4 fuel or shorten the route before exploring farther.</p>"
        },
        {
          "h": "Check the limits before loading",
          "body": "<p>The planner holds rates constant and assumes no purchases or salvage en route. Whole-unit rounding applies once to each resource across the trip. This is a packing rule. In-game readings can differ if the displayed rate is rounded or your fleet changes.</p><p>Compare the full fuel target with tank capacity. Check that free cargo space can take the extra supplies you need to buy. Supplies already aboard are counted in your stock. Excess cargo or fuel can add supply costs. If the load will not fit, consider a shorter trip or a planned stop. Recheck both rates after changing ships.</p>"
        }
      ],
      "related": [
        {
          "label": "Exploration basics",
          "href": "/beginner-guides/exploration-basics/"
        },
        {
          "label": "Logistics ships",
          "href": "/ships/logistics-ships/"
        },
        {
          "label": "Check the release notes",
          "href": "/patch-notes/patch-notes/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Campaign estimate using your fleet’s rates. Units checked against the community mirror of the 0.98a-RC7 API. The example uses hypothetical values.",
      "references": [
        {
          "label": "Fleet rates, recovery and capacity costs · 0.98a-RC7 API mirror",
          "url": "https://github.com/jaghaimo/starsector-api/blob/0.98a-RC7/src/com/fs/starfarer/api/fleet/FleetLogisticsAPI.java#L6-L43"
        },
        {
          "label": "Burn, speed and fuel per light-year · 0.98a-RC7 API mirror",
          "url": "https://github.com/jaghaimo/starsector-api/blob/0.98a-RC7/src/com/fs/starfarer/api/util/Misc.java#L1671-L1698"
        },
        {
          "label": "Jump costs by direction · 0.98a-RC7 API mirror",
          "url": "https://github.com/jaghaimo/starsector-api/blob/0.98a-RC7/src/com/fs/starfarer/api/impl/campaign/JumpPointInteractionDialogPluginImpl.java#L107-L118"
        },
        {
          "label": "Fuel-consuming abilities · 0.98a-RC7 API mirror",
          "url": "https://github.com/jaghaimo/starsector-api/blob/0.98a-RC7/src/com/fs/starfarer/api/impl/campaign/abilities/ToggleAbilityWithCost.java#L153-L160"
        }
      ]
    },
    {
      "category": "beginner-guides",
      "id": "exploration-basics",
      "title": "Exploration Basics",
      "summary": "Get a free preliminary survey at an uninhabited planet. Before committing supplies to a full survey, protect the fuel and supplies your fleet needs to reach home.",
      "stats": [
        "Free preliminary survey",
        "Crew and machinery",
        "Supply reserve",
        "Survey Data"
      ],
      "tags": [
        "Free preliminary survey",
        "Crew and machinery",
        "Supply reserve",
        "Survey Data",
        "Pick a way home before a target",
        "Read the free survey first",
        "Can you afford a second world?",
        "Decide whether to stay after the survey"
      ],
      "sections": [
        {
          "h": "Pick a way home before a target",
          "body": "<p>Choose a market you can return to and write down the fuel and supplies you will keep for that leg. Count the fuel to enter hyperspace as well as the distance home. Add a margin for delays and keep room for recovery if you expect trouble. If a storm blocks your route, <a href=\"/exploration/hyperspace-storms/\">weigh a detour</a>.</p><p>At each stop, use your current position and fleet readings to update that return budget. If fuel is already tight, skip a distant prospect even if you can afford its survey. Running out in hyperspace leaves the fleet unable to move under its own power.</p>"
        },
        {
          "h": "Read the free survey first",
          "body": "<p>Approach an uninhabited planet or moon and choose <strong>Perform a survey</strong>. You must select the option to get the free preliminary result. It shows the hazard rating, conditions that affect that rating and what a full survey would require. It will not settle whether there are ruins or exploitable deposits.</p><p>For a full survey, check the crew and heavy machinery minimums separately. Meeting either one alone is insufficient. The survey spends supplies. It does not use up the listed crew or machinery. Use the displayed requirements after any equipment or skill reductions.</p>"
        },
        {
          "h": "Can you afford a second world?",
          "body": "<p>Suppose you have enough fuel, crew and machinery for both stops. You have 75 supplies left, and you want 32 for the trip home plus 8 in reserve. That leaves <strong>35 supplies for surveys</strong>. Assume the two stops are close and ignore time between them for this example.</p><ol><li>The first full survey costs 20 supplies. You have 55 left, of which 40 are protected.</li><li>The next world asks for 20. Paying would leave 35, five below your return target. Keep the free preliminary result and leave.</li><li>If the second quote were 15 instead, paying would leave exactly 40. Any additional travel or repair cost would make that too tight.</li></ol><p>If you do spend time or supplies between stops, subtract those costs before assessing the second quote. When your stock is already below the protected amount, there is nothing left to spend on another survey.</p>"
        },
        {
          "h": "Decide whether to stay after the survey",
          "body": "<p>A full survey reveals deposits and any ruins, opens those ruins for exploration and awards Survey Data based on the world’s class. You can sell the data. Leave the sale out of your return budget until you actually reach a buyer.</p><p>If ruins appear, pause before exploring them. Check how many supplies you still have and price the trip home again. A promising discovery is worth recording even when the next visit has to wait.</p>"
        }
      ],
      "related": [
        {
          "label": "Calculate the trip home",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Compare survey and fuel ships",
          "href": "/beginner-guides/best-starting-ships/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Standard 0.98.5a campaign. Community references. All stock and survey quotes are hypothetical. Survival mode changes requirements.",
      "references": [
        {
          "label": "Survey · preliminary and full results, costs and ruins",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        },
        {
          "label": "Supplies · upkeep, recovery and survey spending",
          "url": "https://starsector.wiki.gg/wiki/Supplies"
        },
        {
          "label": "Fuel · entering hyperspace and running dry",
          "url": "https://starsector.wiki.gg/wiki/Fuel"
        },
        {
          "label": "Heavy Machinery · survey requirement",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Machinery"
        }
      ]
    },
    {
      "category": "ships",
      "id": "frigates",
      "title": "Frigates",
      "summary": "Choose an escort pair by the problem you need to solve. A Lasher and an Omen fit a smaller deployment budget, while a Wolf and an Omen need fewer crew.",
      "stats": [
        "Lasher · 4 DP",
        "Wolf · 5 DP",
        "Omen · 6 DP",
        "Protect a crew margin"
      ],
      "tags": [
        "Lasher · 4 DP",
        "Wolf · 5 DP",
        "Omen · 6 DP",
        "Protect a crew margin",
        "What is getting through?",
        "Compare three budgets",
        "Try pairing the escort",
        "Plan for the return"
      ],
      "sections": [
        {
          "h": "What is getting through?",
          "body": "<p>If fighters and missiles are reaching a valuable ship, I’d start with the <strong>Omen</strong>. Its EMP Emitter can destroy those threats and disable enemy weapons and engines. Keep it near the ship you want to protect.</p><p>If an opponent keeps pulling away, consider a <strong>Wolf</strong>. Its Phase Skimmer can close a gap or help it disengage. If you need ballistic fire instead, the <strong>Lasher</strong> has five small ballistic mounts and an Accelerated Ammo Feeder.</p>"
        },
        {
          "h": "Compare three budgets",
          "body": "<p>Deployment points (DP) cover what you can field in the fight. Minimum crew and monthly upkeep apply to your fleet plan. Here are the base figures for one of each hull.</p><ul><li><strong>Lasher</strong> uses 4 DP, needs 25 crew and costs 4 supplies per month.</li><li><strong>Wolf</strong> uses 5 DP, needs 15 crew and costs 5 supplies per month.</li><li><strong>Omen</strong> uses 6 DP, needs 10 crew and costs 6 supplies per month.</li></ul>"
        },
        {
          "h": "Try pairing the escort",
          "body": "<p>Assume you want an Omen plus one partner, with 10 DP left for both and 30 people above your existing minimum.</p><ul><li><strong>Omen and Lasher.</strong> Exactly 10 DP, but the pair needs 35 crew. You’re 5 short.</li><li><strong>Omen and Wolf.</strong> The pair needs 25 crew, leaving 5 spare. At 11 DP it exceeds your combat budget by 1.</li></ul><p>Neither pair meets both limits. I’d field the Omen alone for missile defense or free another deployment point for the Wolf. If the escort role is optional, the Lasher and Wolf together cost only 9 DP but need 40 crew. That still leaves you 10 short.</p>"
        },
        {
          "h": "Plan for the return",
          "body": "<p>At 11 DP and 30 spare crew the Wolf and Omen fit. Their 11 monthly supplies cover base upkeep only. Allow more for recovery after deployment. Recheck the roster after taking damage because falling below the fleet’s minimum reduces combat readiness.</p>"
        }
      ],
      "related": [
        {
          "label": "Budget a first trip home",
          "href": "/beginner-guides/beginner-survival-guide/"
        },
        {
          "label": "Choose a starting hull",
          "href": "/beginner-guides/best-starting-ships/"
        },
        {
          "label": "Check tanker and freighter space",
          "href": "/ships/logistics-ships/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Standard 0.98.5a campaign, unmodified base hulls. Community ship data. The examples assume the stated DP are available for these ships and use minimum crew before losses.",
      "references": [
        {
          "url": "https://starsector.wiki.gg/wiki/Lasher",
          "label": "Lasher weapons, deployment points and logistics"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Wolf",
          "label": "Wolf systems, deployment points and logistics"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Omen",
          "label": "Omen escort role, EMP Emitter and logistics"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Crew",
          "label": "Skeleton crew requirements and losses"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Supplies",
          "label": "Excess capacity penalties, deployment and maintenance"
        }
      ]
    },
    {
      "category": "ships",
      "id": "destroyers",
      "title": "Destroyers",
      "summary": "For 20 deployment points, take two Hammerheads to split a pair of threats, or pair an Enforcer with a Sunder to screen a large energy weapon. The two groups need different positioning.",
      "stats": [
        "Hammerhead costs 10 DP",
        "Sunder costs 11 DP",
        "Enforcer costs 9 DP"
      ],
      "tags": [
        "Hammerhead costs 10 DP",
        "Sunder costs 11 DP",
        "Enforcer costs 9 DP",
        "Hammerhead for a moving flank",
        "Sunder for a protected shot",
        "Enforcer for the screen",
        "Why the mixed pair can separate"
      ],
      "sections": [
        {
          "h": "Hammerhead for a moving flank",
          "body": "<p>Point the two medium ballistic mounts at one target. The four small hybrid turrets have to cover the sides and rear, so turn back before a second opponent gets behind you. I would save Accelerated Ammo Feeder for a clear firing window. Its brief rise in ballistic fire rate and reduced firing cost are wasted during a turn away.</p>"
        },
        {
          "h": "Sunder for a protected shot",
          "body": "<p>The Sunder has a large energy mount and two forward medium energy hardpoints on a hull with only 250 armor. Keep another ship between its exposed side and fast attackers. Use High Energy Focus during a sustained firing opportunity to take advantage of its temporary energy damage bonus.</p>"
        },
        {
          "h": "Enforcer for the screen",
          "body": "<p>An Enforcer brings 900 armor, five medium ballistic turrets and four small missile hardpoints. Three turrets converge toward the front. With just 200 base flux dissipation, check how much of the battery you can keep firing while taking return fire. Use its side coverage to guard a slower ship.</p>"
        },
        {
          "h": "Why the mixed pair can separate",
          "body": "<p>The Sunder’s listed top speed is 90 and the Enforcer’s is 60. If you let the faster ship chase a retreating target, the screen can end up behind it. Break off the chase at the edge of the Enforcer’s coverage or choose two Hammerheads, each rated at 90, for a more mobile pair.</p>"
        }
      ],
      "related": [
        {
          "label": "Ballistic Weapons",
          "href": "/weapons/ballistic-weapons/"
        },
        {
          "label": "Point Defense Weapons",
          "href": "/weapons/pd-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Standard 0.98.5a hulls. The system pages describe 0.98a effects. Comparisons exclude variants, modifications and officers.",
      "references": [
        {
          "label": "Starsector Wiki — Hammerhead",
          "url": "https://starsector.wiki.gg/wiki/Hammerhead"
        },
        {
          "label": "Starsector Wiki — Sunder",
          "url": "https://starsector.wiki.gg/wiki/Sunder"
        },
        {
          "label": "Starsector Wiki — Enforcer",
          "url": "https://starsector.wiki.gg/wiki/Enforcer"
        },
        {
          "label": "Starsector Wiki — Accelerated Ammo Feeder",
          "url": "https://starsector.wiki.gg/wiki/Accelerated_Ammo_Feeder"
        },
        {
          "label": "Starsector Wiki — High Energy Focus",
          "url": "https://starsector.wiki.gg/wiki/High_Energy_Focus"
        }
      ]
    },
    {
      "category": "ships",
      "id": "cruisers",
      "title": "Cruisers",
      "summary": "For a 50-point deployment, an Eagle and Aurora can split into a holding force and a flanker. Two Dominators spend the same points on a slow, armored gun line. Choose according to how far the fight will spread.",
      "stats": [
        "Eagle and Mora cost 20 DP",
        "Dominator costs 25 DP",
        "Aurora costs 30 DP"
      ],
      "tags": [
        "Eagle and Mora cost 20 DP",
        "Dominator costs 25 DP",
        "Aurora costs 30 DP",
        "Give the center a steady firing angle",
        "Decide whether to commit a Dominator",
        "Send an Aurora around the edge",
        "What if the missing role is air support?"
      ],
      "sections": [
        {
          "h": "Give the center a steady firing angle",
          "body": "<p>The Eagle carries three forward medium ballistic hardpoints and three medium energy mounts. Pick a range where your main guns can work together. Use Maneuvering Jets to correct the angle when a target slides sideways. I would assign the Eagle to the center when another ship needs room to flank.</p>"
        },
        {
          "h": "Decide whether to commit a Dominator",
          "body": "<p>Two large ballistic mounts, three medium missile mounts and 1,500 armor favor a deliberate approach. The Dominator has only 500 base flux dissipation and a top speed of 30. Test a sustained volley before filling every mount with a demanding gun. A Burn Drive approach can leave you committed to the wrong side of the battle.</p>"
        },
        {
          "h": "Send an Aurora around the edge",
          "body": "<p>With base top speed 80 and Plasma Jets, the Aurora can reach an exposed side while the Eagle holds attention. Look for a route back toward the Eagle before accelerating. At 800 armor the Aurora has far less margin for an unshielded exchange than a Dominator.</p>"
        },
        {
          "h": "What if the missing role is air support?",
          "body": "<p>A Mora takes the same 20 DP as an Eagle and brings three fighter bays. Replacing the Eagle in that 50 DP pair buys wing coverage but removes the three forward ballistic hardpoints. Make that swap only if another part of the fleet can hold the center.</p>"
        }
      ],
      "related": [
        {
          "label": "Destroyers",
          "href": "/ships/destroyers/"
        },
        {
          "label": "Ballistic Weapons",
          "href": "/weapons/ballistic-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Base ship cards for 0.98.5a. Standard hulls without officer, skill or hullmod adjustments. Tactical examples assume the stated deployment budget.",
      "references": [
        {
          "label": "Starsector Wiki — Eagle",
          "url": "https://starsector.wiki.gg/wiki/Eagle"
        },
        {
          "label": "Starsector Wiki — Dominator",
          "url": "https://starsector.wiki.gg/wiki/Dominator"
        },
        {
          "label": "Starsector Wiki — Aurora",
          "url": "https://starsector.wiki.gg/wiki/Aurora"
        },
        {
          "label": "Starsector Wiki — Mora",
          "url": "https://starsector.wiki.gg/wiki/Mora"
        }
      ]
    },
    {
      "category": "ships",
      "id": "capital-ships",
      "title": "Capital Ships",
      "summary": "With 60 deployment points available, a Paragon spends the entire allowance. An Onslaught leaves room for a 20-point cruiser. Choose the firing angle and the support you need before choosing the largest hull.",
      "stats": [
        "Onslaught and Conquest cost 40 DP",
        "Astral costs 50 DP",
        "Paragon costs 60 DP"
      ],
      "tags": [
        "Onslaught and Conquest cost 40 DP",
        "Astral costs 50 DP",
        "Paragon costs 60 DP",
        "Hold a narrow approach",
        "Fight across a wider front",
        "Buy a shield anchor or a bomber platform",
        "Compare campaign costs too"
      ],
      "sections": [
        {
          "h": "Hold a narrow approach",
          "body": "<p>The Onslaught concentrates two built-in Thermal Pulse Cannons forward. Aim the bow down the approach and leave a cruiser where it can intercept a flanker. The large side turrets cannot both solve a target straight ahead. Turn slightly to bring a side gun into play only when your rear is covered. Check your heading before using Burn Drive to disengage.</p>"
        },
        {
          "h": "Fight across a wider front",
          "body": "<p>At the same 40 DP, the Conquest trades that bow-first plan for a broadside. Use Maneuvering Jets to present the armed side. Its shield covers a 90-degree arc, so avoid drifting between two groups that can fire from opposite directions. Its listed top speed is 55 against the Onslaught’s 25.</p>"
        },
        {
          "h": "Buy a shield anchor or a bomber platform",
          "body": "<p>The Paragon brings a 360-degree shield and four large energy mounts. Fortress Shield can absorb a dangerous exchange at the cost of hard flux. Spend all 60 DP here only if the rest of your force already covers the flanks. For a strike group, the Astral instead brings six bays for 50 DP and leaves 10 for another hull.</p>"
        },
        {
          "h": "Compare campaign costs too",
          "body": "<p>Onslaught and Conquest both list 40 supplies per month. Over a hypothetical 10 light-years at base fuel rates, the Onslaught uses 150 fuel and the Conquest 100. If you repeatedly run short on the return leg, that difference may matter more than the equal deployment cost.</p>"
        }
      ],
      "related": [
        {
          "label": "Cruisers",
          "href": "/ships/cruisers/"
        },
        {
          "label": "Carriers",
          "href": "/ships/carriers/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Base ship cards for 0.98.5a. Standard hulls without officer, skill or hullmod adjustments. Tactical examples assume the stated deployment budget.",
      "references": [
        {
          "label": "Starsector Wiki — Onslaught",
          "url": "https://starsector.wiki.gg/wiki/Onslaught"
        },
        {
          "label": "Starsector Wiki — Conquest",
          "url": "https://starsector.wiki.gg/wiki/Conquest"
        },
        {
          "label": "Starsector Wiki — Paragon",
          "url": "https://starsector.wiki.gg/wiki/Paragon"
        },
        {
          "label": "Starsector Wiki — Astral",
          "url": "https://starsector.wiki.gg/wiki/Astral"
        },
        {
          "label": "Starsector Wiki — Eagle",
          "url": "https://starsector.wiki.gg/wiki/Eagle"
        }
      ]
    },
    {
      "category": "ships",
      "id": "phase-ships",
      "title": "Phase Ships",
      "summary": "Pick the spot where you will return to normal space before you cloak. You need enough room to emerge, fire and survive the cooldown. High hard flux can cost you the speed you expected to escape with.",
      "stats": [
        "Three-second base recloak delay",
        "Hard flux builds in phase",
        "Check peak time"
      ],
      "tags": [
        "Three-second base recloak delay",
        "Hard flux builds in phase",
        "Check peak time",
        "Plan around the exit",
        "Why the second pass feels slower",
        "Pick the opening your fleet can exploit",
        "Watch the second clock"
      ],
      "sections": [
        {
          "h": "Plan around the exit",
          "body": "<p>In phase you can pass through another ship, but cannot emerge inside it. Your weapons cannot fire while phased. Aim for open space beside a distracted target. If you need to cross another hull to reach safety afterward, allow for three seconds in normal space before the standard cloak is available again.</p>"
        },
        {
          "h": "Why the second pass feels slower",
          "body": "<p>Cloaking generates hard flux and prevents its dissipation. At zero hard flux, accelerated time can give you three times normal effective movement. Without Adaptive Phase Coils, reaching half your flux capacity in hard flux cuts the movement factor in phase to one third. That cancels the speed advantage. Leave room to emerge voluntarily before full flux forces you out.</p>"
        },
        {
          "h": "Pick the opening your fleet can exploit",
          "body": "<p>The 12 DP Afflictor amplifies damage against a target but pays heavily in flux. Use it when allies are ready to fire. The 18 DP Harbinger can briefly disable a ship with Quantum Disruptor. Against another phase ship, that system can even force it back into normal space. For 35 DP the Doom adds Mine Strike and forward missile mounts. I would choose it to threaten a retreat route.</p>"
        },
        {
          "h": "Watch the second clock",
          "body": "<p>Listed peak performance times are 180 seconds for the Afflictor, 300 for the Harbinger and 420 for the Doom. Accelerated time also speeds up readiness degradation. Treat the figures as a comparison. Actual battle time depends on when enemies are present and how much time you spend phased. If the target keeps denying you a safe exit, return to support instead of circling in phase.</p>"
        }
      ],
      "related": [
        {
          "label": "Phase Fleets",
          "href": "/fleet-building/phase-fleets/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "0.98.5a standard phase hulls and cloak. The combat readiness overview covers 0.98a. No Adaptive Phase Coils or officer bonuses.",
      "references": [
        {
          "label": "Starsector Wiki — Phase Cloak",
          "url": "https://starsector.wiki.gg/wiki/Phase_Cloak"
        },
        {
          "label": "Starsector Wiki — Afflictor",
          "url": "https://starsector.wiki.gg/wiki/Afflictor"
        },
        {
          "label": "Starsector Wiki — Harbinger",
          "url": "https://starsector.wiki.gg/wiki/Harbinger"
        },
        {
          "label": "Starsector Wiki — Doom",
          "url": "https://starsector.wiki.gg/wiki/Doom"
        },
        {
          "label": "Starsector Wiki — Combat guide",
          "url": "https://starsector.wiki.gg/wiki/Combat_guide"
        }
      ]
    },
    {
      "category": "ships",
      "id": "carriers",
      "title": "Carriers",
      "summary": "Start with the wing’s job. Two Condors give four bays for 20 deployment points. A single Heron or Mora gives three at the same price, with different ways to survive and support a strike.",
      "stats": [
        "Condor has two bays",
        "Heron and Mora have three each",
        "Astral has six"
      ],
      "tags": [
        "Condor has two bays",
        "Heron and Mora have three each",
        "Astral has six",
        "Choose where the carrier will fight",
        "Plan the bomber’s return trip",
        "Read a weak second strike",
        "A six-bay decision"
      ],
      "sections": [
        {
          "h": "Choose where the carrier will fight",
          "body": "<p>Two Condors let you split the wings across two positions, but each hull has only 500 armor. For a mobile group I would take the Heron. Its base top speed is 80 and Targeting Feed boosts fighter damage. The Mora has a speed of 45, but 1,250 armor and Damper Field make it my choice when the line may collapse back onto the carrier.</p>"
        },
        {
          "h": "Plan the bomber’s return trip",
          "body": "<p>Fit a wing using a fighter LPC in a bay. Bombers need to return after spending their payload, and a slow formation can take losses on approach. Send protection with them. If the squadron gets through but is spending too much time away from the target between attacks, consider the Astral’s Recall Device for quicker rearming.</p>"
        },
        {
          "h": "Read a weak second strike",
          "body": "<p>Watch the replacement rate alongside the wing count. Lost craft take longer to replace as the rate falls. If the first pass costs most of a wing, regroup before sending the survivors back. Check whether enemy point defense or the length of the approach is causing the losses.</p>"
        },
        {
          "h": "A six-bay decision",
          "body": "<p>Two Herons cost 40 DP and can operate on separate flanks. One Astral costs 50 DP, groups all six bays together and brings two large missile mounts. Choose the pair for separated objectives, or the Astral for coordinated bomber cycles with missile support.</p>"
        }
      ],
      "related": [
        {
          "label": "Capital Ships",
          "href": "/ships/capital-ships/"
        },
        {
          "label": "Point Defense Weapons",
          "href": "/weapons/pd-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "0.98.5a standard carrier cards. The fighter overview covers 0.98a. Replacement advice uses observed wing losses as the decision point and assumes no exact drain rate.",
      "references": [
        {
          "label": "Starsector Wiki — Condor",
          "url": "https://starsector.wiki.gg/wiki/Condor"
        },
        {
          "label": "Starsector Wiki — Heron",
          "url": "https://starsector.wiki.gg/wiki/Heron"
        },
        {
          "label": "Starsector Wiki — Mora",
          "url": "https://starsector.wiki.gg/wiki/Mora"
        },
        {
          "label": "Starsector Wiki — Astral",
          "url": "https://starsector.wiki.gg/wiki/Astral"
        },
        {
          "label": "Starsector Wiki — Fighters",
          "url": "https://starsector.wiki.gg/wiki/Fighters"
        }
      ]
    },
    {
      "category": "ships",
      "id": "logistics-ships",
      "title": "Logistics Ships",
      "summary": "A Buffalo adds 400 cargo capacity. A Phaeton adds 800 fuel capacity. Check what the new ship will consume before counting its tanks toward a longer trip.",
      "stats": [
        "Buffalo freighter",
        "Phaeton tanker",
        "10 crew per hull",
        "2 fuel per light-year each"
      ],
      "tags": [
        "Buffalo freighter",
        "Phaeton tanker",
        "10 crew per hull",
        "2 fuel per light-year each",
        "Measure two shortfalls",
        "What one ship adds",
        "One contract, two constraints",
        "When to leave the tanker behind"
      ],
      "sections": [
        {
          "h": "Measure two shortfalls",
          "body": "<p>Before buying either ship, plan the entire route including the return. Record how much more cargo space you need after setting aside room for supplies. Separately, compare your fuel requirement with your current tanks. If your ships can already carry the load, compare restocking with the cost of maintaining another hull.</p>"
        },
        {
          "h": "What one ship adds",
          "body": "<ul><li><strong>Buffalo.</strong> A freighter with 400 cargo capacity, 80 fuel capacity and a base maintenance cost of 3 supplies per month.</li><li><strong>Phaeton.</strong> A tanker with 20 cargo capacity, 800 fuel capacity and base maintenance of 4 supplies per month.</li></ul><p>Each needs 10 crew at minimum and uses 2 fuel per light-year. The figures describe capacity. You still need to fill the tanks.</p>"
        },
        {
          "h": "One contract, two constraints",
          "body": "<p>Suppose your existing fleet needs another 310 cargo spaces and is short of tank capacity by 120 fuel. The complete route is 20 light-years. Budget <strong>40 fuel per added ship</strong> for that distance. Hold all other costs constant for this comparison.</p><ul><li>The Buffalo fits the cargo with 90 spaces left. After allowing for its own travel, its tank adds only 40 usable fuel toward the shortfall. You still need room for 80.</li><li>The Phaeton adds 760 usable fuel, but the cargo still needs 290 more spaces.</li><li>Both ships give 420 cargo spaces and 880 fuel capacity. After allowing 80 for their own travel, you gain 800 toward the original fuel requirement. That leaves room for another 110 cargo and 680 fuel.</li></ul>"
        },
        {
          "h": "When to leave the tanker behind",
          "body": "<p>Both together call for 20 more crew at minimum and 7 more supplies per month before modifiers. With only 19 spare crew, I would delay or reduce the load.</p><p>Try the same 20-light-year trip with a different starting fleet. If the original fuel shortfall is only 40, the Buffalo’s tank exactly covers that gap and its own 40 fuel. At a shortfall of 41 the tank is one unit too small to avoid an overload. A refueling stop may make the freighter alone practical. Recheck each leg’s distance, hyperspace entry and ability costs whenever your route changes.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan the return trip",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Price a cargo run",
          "href": "/beginner-guides/make-credits-fast/"
        },
        {
          "label": "Budget a first trip home",
          "href": "/beginner-guides/beginner-survival-guide/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, 0.98.5a. Standard hulls without modifiers. Community figures. This example reserves space for supplies in advance and isolates distance costs. Survival mode changes tank capacities.",
      "references": [
        {
          "url": "https://starsector.wiki.gg/wiki/Buffalo",
          "label": "Buffalo freighter figures"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Phaeton",
          "label": "Phaeton tanker figures"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Fuel",
          "label": "Fuel use in hyperspace and for abilities"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Crew",
          "label": "Skeleton crew requirements and losses"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Supplies",
          "label": "Excess capacity penalties, deployment and maintenance"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Survival_mode",
          "label": "Survival mode changes to the tutorial and fuel tanks"
        }
      ]
    },
    {
      "title": "Best Ships in Starsector",
      "category": "ships",
      "id": "best-ships",
      "summary": "For a small combat budget, compare one Hammerhead with two Wolves. Both options cost ten deployment points in the base examples, but they solve different problems.",
      "stats": [
        "Hammerhead",
        "Wolf",
        "Deployment points",
        "Simulator"
      ],
      "tags": [
        "best ships",
        "Hammerhead",
        "Wolf",
        "Deployment points",
        "Simulator"
      ],
      "sections": [
        {
          "h": "Choose one hull or two",
          "body": "<p>My first pick for a single ship to pilot is the Hammerhead destroyer. If you need a second ship free to move separately, try a pair of Wolf frigates instead. These are candidates for a specific budget. A different matchup may reward a different choice.</p>"
        },
        {
          "h": "What ten deployment points buy",
          "body": "<p>The standard Hammerhead costs 10 deployment points. Each Wolf costs 5, so two cost 10 together. Compare the base hulls before factoring in your own modifiers.</p><p>For a longer voyage, one Hammerhead lists 2 fuel per light-year and 10 supplies per month. Each Wolf lists 1 and 5 respectively. In this pair the base travel rates tie. Purchase costs and the expense of equipping the hulls are separate.</p>"
        },
        {
          "h": "Run the same fight twice",
          "body": "<p>In Refit, select your intended pilot ship and enter the simulator. Pick a familiar opponent. For the Wolf run, add the second frigate from Allies if you have it in your fleet. Keep the opponent and your goal fixed.</p><p>Try to keep the enemy away from an imaginary convoy behind you. Record whether it passes your line, whether you must retreat to vent and whether either frigate is lost. Winning after the enemy passes your convoy may still be a poor escort result.</p>"
        },
        {
          "h": "Break a tie",
          "body": "<p>If the pair succeeds only while you personally rescue the other frigate, I would take the destroyer for this job. If the second ship routinely catches an enemy that slips past you, I would take the pair. Repeat against a faster opponent before generalizing the result.</p>"
        }
      ],
      "related": [
        {
          "label": "Read the flux marker",
          "href": "/combat/flux-management/"
        },
        {
          "label": "Budget the next purchase",
          "href": "/fleet-building/early-game-fleets/"
        }
      ],
      "sources": [
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Standard hull listings for 0.98.5a and simulator controls documented for 0.98a. No officers or cost modifiers assumed.",
      "references": [
        {
          "label": "Hammerhead destroyer deployment points and base logistics",
          "url": "https://starsector.wiki.gg/wiki/Hammerhead"
        },
        {
          "label": "Wolf frigate deployment points and base logistics",
          "url": "https://starsector.wiki.gg/wiki/Wolf"
        },
        {
          "label": "Refit simulator opponent selection and fleet allies",
          "url": "https://starsector.wiki.gg/wiki/Simulator"
        }
      ]
    },
    {
      "category": "weapons",
      "id": "ballistic-weapons",
      "title": "Ballistic Weapons",
      "summary": "Choose a firing distance before filling the medium ballistic slots. A Heavy Mauler reaches 1,000 units but a Heavy Needler reaches only 700. In the gap, your armor gun may spend its volleys hitting shields.",
      "stats": [
        "Kinetic for shields",
        "High explosive for armor",
        "Compare sustained flux"
      ],
      "tags": [
        "Kinetic for shields",
        "High explosive for armor",
        "Compare sustained flux",
        "Read the damage type before the fire rate",
        "Build around a shared engagement range",
        "Check whether the ship can afford both guns",
        "When a close-range swap backfires"
      ],
      "sections": [
        {
          "h": "Read the damage type before the fire rate",
          "body": "<p>A ballistic mount can hold weapons with very different jobs. A hypothetical 100 points of kinetic damage counts as 200 against shields and 50 against armor. High explosive reverses those values. Armor can reduce the hit further, and shield efficiency changes the resulting flux. These figures compare the damage types before those steps.</p>"
        },
        {
          "h": "Build around a shared engagement range",
          "body": "<p>At 750 units, a medium Heavy Autocannon reaches the target with its 800 range while a Heavy Needler falls short. The autocannon costs 10 ordnance points, five fewer than the Needler, but has very poor listed accuracy. If the target is small, watch where the shots actually land before accepting that saving.</p>"
        },
        {
          "h": "Check whether the ship can afford both guns",
          "body": "<p>One Heavy Needler and one Heavy Mauler cost 27 ordnance points. Their listed average flux costs add to 320 per second when both keep firing. A ship dissipating 300 would gain 20 flux per second on those weapons alone. Leave additional room for shields, and expect bursts to move the gauge faster than the average.</p>"
        },
        {
          "h": "When a close-range swap backfires",
          "body": "<p>An Assault Chaingun cuts the armor weapon’s reach to 450 and raises its listed flux demand to 400 per second. At 600 units that gun contributes nothing. I would use it on a ship that can close and stay close. If you want a limited-ammunition finishing volley instead, check for a separate missile mount and save its shots for an opening.</p>"
        }
      ],
      "related": [
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        },
        {
          "label": "Best Weapons in Starsector",
          "href": "/weapons/best-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodified 0.98a weapon cards and flux rules, with damage multipliers checked against 0.98.5a. Examples exclude range bonuses and incoming fire.",
      "references": [
        {
          "label": "Starsector Wiki — Weapons",
          "url": "https://starsector.wiki.gg/wiki/Weapons"
        },
        {
          "label": "Starsector Wiki — Damage Types",
          "url": "https://starsector.wiki.gg/wiki/Damage_Types"
        },
        {
          "label": "Starsector Wiki — Heavy Needler",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Needler"
        },
        {
          "label": "Starsector Wiki — Heavy Autocannon",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Autocannon"
        },
        {
          "label": "Starsector Wiki — Heavy Mauler",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Mauler"
        },
        {
          "label": "Starsector Wiki — Assault Chaingun",
          "url": "https://starsector.wiki.gg/wiki/Assault_Chaingun"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        }
      ]
    },
    {
      "category": "weapons",
      "id": "energy-weapons",
      "title": "Energy Weapons",
      "summary": "The energy slot tells you what fits. The damage type and delivery method tell you what to shoot. For repeat pressure, try a Pulse Laser. For a brief opening, bank Autopulse charges. For fire support, check the beam’s damage type.",
      "stats": [
        "Pulse Laser at 600 range",
        "Autopulse Laser at 700",
        "Beam options at 1,000"
      ],
      "tags": [
        "Pulse Laser at 600 range",
        "Autopulse Laser at 700",
        "Beam options at 1,000",
        "Projectile pressure on a raised shield",
        "Can the ship run two Pulse Lasers?",
        "A charged weapon has two budgets",
        "When a beam fits better"
      ],
      "sections": [
        {
          "h": "Projectile pressure on a raised shield",
          "body": "<p>A medium Pulse Laser fires energy bolts for 100 base damage at 80 flux per shot. Standard energy damage has equal multipliers against shields and armor, before their separate defenses apply. Ordinary in-range projectile hits add hard flux to a raised shield, while standard beams add soft flux the target can dissipate with its shield up.</p>"
        },
        {
          "h": "Can the ship run two Pulse Lasers?",
          "body": "<p>One lists 240 flux per second. Two draw 480. On a hypothetical ship dissipating 500 per second, that leaves 20 for sustained shield upkeep and other weapons. If upkeep alone is 60, the ship gains 40 flux per second before incoming hits. Shorten the firing window or remove a gun if you cannot make room to recover.</p>"
        },
        {
          "h": "A charged weapon has two budgets",
          "body": "<p>The large Autopulse Laser stores 30 charges. Ten shots cost 1,250 firing flux for 1,500 base damage if all ten shots connect. Its listed sustained flux cost is only 250 per second, but its burst rate is 1,250 per second. Check the space left on the flux bar before committing to a full burst.</p>"
        },
        {
          "h": "When a beam fits better",
          "body": "<p>At 900 units the two projectile choices above fall short on base range. A medium Graviton Beam and a large High Intensity Laser each reach 1,000. The former supports shield pressure with kinetic damage. The latter deals high-explosive damage to exposed armor. Both use energy mounts despite their different effects.</p>"
        }
      ],
      "related": [
        {
          "label": "Beam Weapons",
          "href": "/weapons/beam-weapons/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Standard 0.98a weapons and shield mechanics, with 0.98.5a damage-type checks. Hypothetical flux examples omit enemy fire, officer bonuses and equipment modifiers.",
      "references": [
        {
          "label": "Starsector Wiki — Weapons",
          "url": "https://starsector.wiki.gg/wiki/Weapons"
        },
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Starsector Wiki — Damage Types",
          "url": "https://starsector.wiki.gg/wiki/Damage_Types"
        },
        {
          "label": "Starsector Wiki — Pulse Laser",
          "url": "https://starsector.wiki.gg/wiki/Pulse_Laser"
        },
        {
          "label": "Starsector Wiki — Autopulse Laser",
          "url": "https://starsector.wiki.gg/wiki/Autopulse_Laser"
        },
        {
          "label": "Starsector Wiki — Graviton Beam",
          "url": "https://starsector.wiki.gg/wiki/Graviton_Beam"
        },
        {
          "label": "Starsector Wiki — High Intensity Laser",
          "url": "https://starsector.wiki.gg/wiki/High_Intensity_Laser"
        }
      ]
    },
    {
      "category": "weapons",
      "id": "missile-weapons",
      "title": "Missile Weapons",
      "summary": "Use a Sabot to pressure a raised shield, a guided Harpoon to punish an opening and a Reaper when you can predict the target’s path. Save enough ammunition to act on the opening you create.",
      "stats": [
        "Sabot SRM for shields",
        "Harpoon MRM for exposed targets",
        "Reaper is unguided"
      ],
      "tags": [
        "Sabot SRM for shields",
        "Harpoon MRM for exposed targets",
        "Reaper is unguided",
        "Read the target before launching",
        "Give the finisher time to arrive",
        "When to risk the torpedo",
        "Count firing opportunities, not just rounds"
      ],
      "sections": [
        {
          "h": "Read the target before launching",
          "body": "<p>The small Sabot SRM carries three missiles and has a listed range of 1,200. The guided first stage releases five kinetic penetrators. If all five hit the shield, their combined 1,000 base damage counts as 2,000 shield damage before shield efficiency. A target that lowers its shield changes that calculation. Do not assume every launch produces an overload.</p>"
        },
        {
          "h": "Give the finisher time to arrive",
          "body": "<p>The small Harpoon MRM carries three guided missiles and reaches 2,500. Its 750 high-explosive damage per missile is more useful against exposed armor than a raised shield. Against a ship already close to overload, launch when your guns or allies can keep it under pressure through the missile’s flight. Check for point defense along the approach.</p>"
        },
        {
          "h": "When to risk the torpedo",
          "body": "<p>The small Reaper-class Torpedo gives one unguided shot at a listed range of 1,200. Its 4,000 base damage makes a clean hit attractive. If the target is turning freely, wait. I would fire across a short, predictable line when the enemy is committed to a turn or has little room to dodge.</p>"
        },
        {
          "h": "Count firing opportunities, not just rounds",
          "body": "<p>The medium Sabot SRM Pod and Harpoon MRM Pod each hold 12 rounds. The Sabot pod fires pairs, giving six full salvos. The Harpoon pod fires four at a time, giving only three. If you launch once from each pod at every target, the Harpoons run out while six Sabots remain.</p>"
        }
      ],
      "related": [
        {
          "label": "Missile Saturation",
          "href": "/combat/missile-saturation/"
        },
        {
          "label": "Point Defense Weapons",
          "href": "/weapons/pd-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "0.98a standard launchers and pods. Damage multipliers checked against 0.98.5a. No ammo bonuses, interception or misses in the numerical example.",
      "references": [
        {
          "label": "Starsector Wiki — Missile",
          "url": "https://starsector.wiki.gg/wiki/Missile"
        },
        {
          "label": "Starsector Wiki — Weapons",
          "url": "https://starsector.wiki.gg/wiki/Weapons"
        },
        {
          "label": "Starsector Wiki — Sabot SRM",
          "url": "https://starsector.wiki.gg/wiki/Sabot_SRM"
        },
        {
          "label": "Starsector Wiki — Harpoon MRM",
          "url": "https://starsector.wiki.gg/wiki/Harpoon_MRM"
        },
        {
          "label": "Starsector Wiki — Reaper-class Torpedo",
          "url": "https://starsector.wiki.gg/wiki/Reaper-class_Torpedo"
        },
        {
          "label": "Starsector Wiki — Sabot SRM Pod",
          "url": "https://starsector.wiki.gg/wiki/Sabot_SRM_Pod"
        },
        {
          "label": "Starsector Wiki — Harpoon MRM Pod",
          "url": "https://starsector.wiki.gg/wiki/Harpoon_MRM_Pod"
        },
        {
          "label": "Starsector Wiki — Damage Types",
          "url": "https://starsector.wiki.gg/wiki/Damage_Types"
        },
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        }
      ]
    },
    {
      "category": "weapons",
      "id": "pd-weapons",
      "title": "Point Defense Weapons",
      "summary": "Watch where the first missile gets through. If no turret can turn toward that side, improve the arc. If the guns track the salvo but cannot clear it, overlap their fire or move an escort closer.",
      "stats": [
        "PD Laser for tracking",
        "Flak Cannon for groups",
        "Vulcan Cannon for close defense"
      ],
      "tags": [
        "PD Laser for tracking",
        "Flak Cannon for groups",
        "Vulcan Cannon for close defense",
        "Start with the uncovered side",
        "Match the gun to the available mount",
        "Try the 400-unit check",
        "Put the escort on the approach"
      ],
      "sections": [
        {
          "h": "Start with the uncovered side",
          "body": "<p>Check the mounting arc before comparing damage. Turrets cover wider angles than fixed hardpoints. For an enemy bomber approaching from behind, look for an aft-facing turret. A second forward mount may leave the same gap even if its weapon has more range.</p>"
        },
        {
          "h": "Match the gun to the available mount",
          "body": "<p>A small energy PD Laser tracks missiles and fighters out to 500. A medium ballistic Flak Cannon reaches the same distance and uses proximity-fused shells to scatter fragments. Give flak a clear view of the direction from which groups approach. With only a small ballistic slot, a Vulcan Cannon offers rapid fire at 250 range. Prolonged bursts hurt its accuracy.</p>"
        },
        {
          "h": "Try the 400-unit check",
          "body": "<p>Imagine a missile 400 units from each gun, directly inside its arc. The laser and flak can already engage. The Vulcan needs the missile to close another 150 units. If a target goes from outside the Vulcan’s range to impact before you see useful fire, consider earlier coverage instead of another short gun.</p>"
        },
        {
          "h": "Put the escort on the approach",
          "body": "<p>An Enforcer has medium ballistic side turrets with coverage toward the bow and stern. Try one with flak on the threatened side of a carrier. In the simulator, repeat an attack from the same direction and watch whether the escort fires before the missiles reach the carrier. Range is measured from the defending weapon in this example.</p>"
        }
      ],
      "related": [
        {
          "label": "Missile Weapons",
          "href": "/weapons/missile-weapons/"
        },
        {
          "label": "Destroyers",
          "href": "/ships/destroyers/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "0.98a weapon cards and refit reference, 0.98.5a Enforcer. Geometric example ignores projectile travel, targeting delay, modifiers and obstruction. It does not predict interceptions.",
      "references": [
        {
          "label": "Starsector Wiki — Weapons",
          "url": "https://starsector.wiki.gg/wiki/Weapons"
        },
        {
          "label": "Starsector Wiki — PD Laser",
          "url": "https://starsector.wiki.gg/wiki/PD_Laser"
        },
        {
          "label": "Starsector Wiki — Flak Cannon",
          "url": "https://starsector.wiki.gg/wiki/Flak_Cannon"
        },
        {
          "label": "Starsector Wiki — Vulcan Cannon",
          "url": "https://starsector.wiki.gg/wiki/Vulcan_Cannon"
        },
        {
          "label": "Starsector Wiki — Enforcer",
          "url": "https://starsector.wiki.gg/wiki/Enforcer"
        },
        {
          "label": "Starsector Wiki — Refit Screen",
          "url": "https://starsector.wiki.gg/wiki/Refit_Screen"
        }
      ]
    },
    {
      "category": "weapons",
      "id": "beam-weapons",
      "title": "Beam Weapons",
      "summary": "If beams keep touching an enemy shield but the flux bar barely moves, check what else is hitting it. Ordinary beams generate soft flux, which the defender can dissipate with the shield still up.",
      "stats": [
        "Tactical Laser for reach",
        "Graviton Beam for shield support",
        "High Intensity Laser for armor"
      ],
      "tags": [
        "Tactical Laser for reach",
        "Graviton Beam for shield support",
        "High Intensity Laser for armor",
        "Why a steady hit may achieve little",
        "Pick the beam for the opening",
        "A support battery at 1,000 range",
        "Should you fit High Scatter Amplifier?"
      ],
      "sections": [
        {
          "h": "Why a steady hit may achieve little",
          "body": "<p>Beams apply damage along the line of fire without projectile travel. An ordinary beam can keep making contact while the target sheds soft flux. Pair it with in-range projectile fire to add hard flux. If the defender keeps recovering, check whether your projectiles are actually in range when the beam starts.</p>"
        },
        {
          "h": "Pick the beam for the opening",
          "body": "<p>The small Tactical Laser offers 1,000 range at 60 flux per second. For a medium mount, the Graviton Beam at the same range helps other weapons pressure the shield. On a large mount, the High Intensity Laser deals high-explosive damage. Keep it on an exposed armor face when an overload drops the shield.</p>"
        },
        {
          "h": "A support battery at 1,000 range",
          "body": "<p>A Graviton Beam and a High Intensity Laser together draw 75 plus 400 flux per second. With 500 dissipation, that leaves only 25 per second for other sustained costs. One Tactical Laser adds 60 and pushes the battery 35 above the limit before shield upkeep.</p>"
        },
        {
          "h": "Should you fit High Scatter Amplifier?",
          "body": "<p>The hullmod makes beams inflict hard flux but halves the portion of base range above 200. A 1,000-range beam falls to 600 before other modifiers. If your plan depends on supporting an ally from 800 away, keep the ordinary beam or change your position first.</p>"
        }
      ],
      "related": [
        {
          "label": "Energy Weapons",
          "href": "/weapons/energy-weapons/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodified 0.98a beam mechanics and cards except where the amplifier is specified. Tactical Laser and damage-type data use 0.98.5a. No ship-specific range bonuses.",
      "references": [
        {
          "label": "Starsector Wiki — Weapons",
          "url": "https://starsector.wiki.gg/wiki/Weapons"
        },
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Starsector Wiki — Tactical Laser",
          "url": "https://starsector.wiki.gg/wiki/Tactical_Laser"
        },
        {
          "label": "Starsector Wiki — Graviton Beam",
          "url": "https://starsector.wiki.gg/wiki/Graviton_Beam"
        },
        {
          "label": "Starsector Wiki — High Intensity Laser",
          "url": "https://starsector.wiki.gg/wiki/High_Intensity_Laser"
        },
        {
          "label": "Starsector Wiki — Damage Types",
          "url": "https://starsector.wiki.gg/wiki/Damage_Types"
        },
        {
          "label": "Starsector Wiki — High Scatter Amplifier",
          "url": "https://starsector.wiki.gg/wiki/High_Scatter_Amplifier"
        }
      ]
    },
    {
      "category": "weapons",
      "id": "best-weapons",
      "title": "Best Weapons in Starsector",
      "summary": "My first choices are the Heavy Needler for breaking shields and the Heavy Mauler for hitting exposed armor. If you fight beyond 700 range, change the shield weapon or bring a closer ally.",
      "stats": [
        "Medium ballistic pair costs 27 OP",
        "Small Sabot for burst",
        "Large energy choice depends on range"
      ],
      "tags": [
        "Medium ballistic pair costs 27 OP",
        "Small Sabot for burst",
        "Large energy choice depends on range",
        "Best medium ballistic pair for a close pass",
        "Best small missile for a short shield opening",
        "Best large energy choice depends on the target",
        "Break a tie with a repeatable test"
      ],
      "sections": [
        {
          "h": "Best medium ballistic pair for a close pass",
          "body": "<p>At 650 range the Heavy Needler and Heavy Mauler can both fire. The Needler puts kinetic damage into shields. Follow with the Mauler’s high-explosive burst when the shield drops. The pair needs two medium ballistic slots and 27 ordnance points. At 900 range only the Mauler reaches, leaving the enemy free to catch its shots on a shield.</p>"
        },
        {
          "h": "Best small missile for a short shield opening",
          "body": "<p>If you have room for one small missile rack and your main guns already break armor, I would spend 4 points on a Sabot SRM. It gives three launches. Use one when your guns are ready to follow up. Against an opponent that keeps its shield down, a guided Harpoon MRM offers high-explosive damage for the same points.</p>"
        },
        {
          "h": "Best large energy choice depends on the target",
          "body": "<p>At 20 points each, the Autopulse Laser and High Intensity Laser compete for the same mount. Pick the Autopulse for a charged burst inside 700. At 850, pick the High Intensity Laser if allies can open a shield. Its 1,000 range reaches that far, but its high-explosive beam is poor at forcing the shield down alone.</p>"
        },
        {
          "h": "Break a tie with a repeatable test",
          "body": "<p>In the refit simulator, face the same target twice. Change one weapon and keep the rest of the loadout fixed. Count how many openings end before your second weapon fires. If both tests fail because the target stays outside the shorter gun’s reach, fix the range mismatch before spending more points.</p>"
        }
      ],
      "related": [
        {
          "label": "Ballistic Weapons",
          "href": "/weapons/ballistic-weapons/"
        },
        {
          "label": "Beam Weapons",
          "href": "/weapons/beam-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Recommendations use standard 0.98a mount and weapon cards, with 0.98.5a damage-type multipliers. No range extensions or extra missiles. Suggested tests are not recorded results.",
      "references": [
        {
          "label": "Starsector Wiki — Heavy Needler",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Needler"
        },
        {
          "label": "Starsector Wiki — Heavy Mauler",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Mauler"
        },
        {
          "label": "Starsector Wiki — Sabot SRM",
          "url": "https://starsector.wiki.gg/wiki/Sabot_SRM"
        },
        {
          "label": "Starsector Wiki — Harpoon MRM",
          "url": "https://starsector.wiki.gg/wiki/Harpoon_MRM"
        },
        {
          "label": "Starsector Wiki — Autopulse Laser",
          "url": "https://starsector.wiki.gg/wiki/Autopulse_Laser"
        },
        {
          "label": "Starsector Wiki — High Intensity Laser",
          "url": "https://starsector.wiki.gg/wiki/High_Intensity_Laser"
        },
        {
          "label": "Starsector Wiki — Damage Types",
          "url": "https://starsector.wiki.gg/wiki/Damage_Types"
        },
        {
          "label": "Starsector Wiki — Refit Screen",
          "url": "https://starsector.wiki.gg/wiki/Refit_Screen"
        }
      ]
    },
    {
      "category": "fighters",
      "id": "fighter-wings",
      "title": "Fighter Wings",
      "summary": "A wing takes one bay. Pick its job by watching what reaches your ships and what stops your strike on the way out.",
      "stats": [
        "One chip per free bay",
        "Broadsword costs 8 OP",
        "Three fighters per Broadsword wing"
      ],
      "tags": [
        "One chip per free bay",
        "Broadsword costs 8 OP",
        "Three fighters per Broadsword wing",
        "Check which bays you can change",
        "Watch the first contact",
        "Spend the second bay on the bottleneck"
      ],
      "sections": [
        {
          "h": "Check which bays you can change",
          "body": "<p>On the refit screen, look for a free fighter bay and spare ordnance points (OP). A limited production chip (LPC) specifies the whole wing. Bays have no size classes, but some ships have permanent wings. A Shepherd's installed drones cannot be traded for bombers.</p>"
        },
        {
          "h": "Watch the first contact",
          "body": "<p>If missiles and hostile fighters keep reaching your hull, look at interceptors. Their speed and point defense suit that task, though chasing a target into its guns can cost you the wing. A support wing with zero engagement range stays with its own carrier. It cannot fly ahead to protect a strike.</p>"
        },
        {
          "h": "Spend the second bay on the bottleneck",
          "body": "<p>Suppose your bombers cross open space safely and then vanish in defensive fire. Try a Broadsword escort. It flies ahead, uses flares to distract point defense and brings two light machine guns per fighter to pressure shields.</p><p>One full Broadsword wing gives three fighters for 8 OP. Two would give six for 16 OP. On a ship with only two free bays that leaves no space for the bombers you wanted to protect. Test one escort alongside the original strike wing and count how many bombers reach release range.</p>"
        }
      ],
      "related": [
        {
          "label": "Bomber Wings",
          "href": "/fighters/bomber-wings/"
        },
        {
          "label": "Carrier Doctrine",
          "href": "/fighters/carrier-doctrine/"
        },
        {
          "label": "Shield Mechanics",
          "href": "/combat/shield-mechanics/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Fighter",
          "url": "https://starsector.wiki.gg/wiki/Fighter"
        },
        {
          "label": "Starsector Wiki — Broadsword",
          "url": "https://starsector.wiki.gg/wiki/Broadsword"
        }
      ]
    },
    {
      "category": "fighters",
      "id": "bomber-wings",
      "title": "Bomber Wings",
      "summary": "Watch one attack from launch to impact. A bomber that dies before release needs different help from one whose torpedo hits a raised shield.",
      "stats": [
        "Dagger carries Atropos",
        "Longbow carries Sabot",
        "Both have 4,000 engagement range"
      ],
      "tags": [
        "Dagger carries Atropos",
        "Longbow carries Sabot",
        "Both have 4,000 engagement range",
        "If the torpedoes hit shields",
        "If the bombers never launch their weapons",
        "Price two possible refits"
      ],
      "sections": [
        {
          "h": "If the torpedoes hit shields",
          "body": "<p>A Dagger wing carries Atropos torpedoes. When a target keeps its shield up through impact, pair the Daggers with Longbows. Their kinetic Sabots put pressure on shields. The two designs share a flight speed, but the target can still turn, vent or break away. Watch which payload arrives first.</p>"
        },
        {
          "h": "If the bombers never launch their weapons",
          "body": "<p>Try a Broadsword wing in the other bay. Its flares draw defensive fire and its guns put pressure on shields. Watch for the escort ahead of the bombers as they enter point-defense range. If both wings arrive intact and shields still stop the strike, reconsider the Longbow.</p>"
        },
        {
          "h": "Price two possible refits",
          "body": "<p>With two free bays, 18 OP buys a wing of three Daggers. Add two Longbows for 12 more OP, bringing the strike to five bombers for 30 OP. The escort alternative costs 26 OP for three Daggers and three Broadswords.</p><p>The second group has more craft but fewer bombers. Compare hits on the target over two attack runs, allowing time for the bombers to return and rearm.</p>"
        }
      ],
      "related": [
        {
          "label": "Fighter Wings",
          "href": "/fighters/fighter-wings/"
        },
        {
          "label": "Carrier Doctrine",
          "href": "/fighters/carrier-doctrine/"
        },
        {
          "label": "Shield Mechanics",
          "href": "/combat/shield-mechanics/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Fighter",
          "url": "https://starsector.wiki.gg/wiki/Fighter"
        },
        {
          "label": "Starsector Wiki — Dagger",
          "url": "https://starsector.wiki.gg/wiki/Dagger"
        },
        {
          "label": "Starsector Wiki — Longbow",
          "url": "https://starsector.wiki.gg/wiki/Longbow"
        },
        {
          "label": "Starsector Wiki — Broadsword",
          "url": "https://starsector.wiki.gg/wiki/Broadsword"
        }
      ]
    },
    {
      "category": "fighters",
      "id": "carrier-doctrine",
      "title": "Carrier Doctrine",
      "summary": "Choose a carrier for where it should fight, then use the replacement rate to decide whether another attack will arrive in strength.",
      "stats": [
        "Heron keeps distance under AI",
        "Mora fights with its guns",
        "Regroup recalls the wings"
      ],
      "tags": [
        "Heron keeps distance under AI",
        "Mora fights with its guns",
        "Regroup recalls the wings",
        "Decide where the hull belongs",
        "Direct your own launch",
        "Read the return trip"
      ],
      "sections": [
        {
          "h": "Decide where the hull belongs",
          "body": "<p>Under AI control a dedicated carrier such as the Heron tries to stay outside enemy weapon range. A battle carrier such as the Mora joins the fighting with its own weapons. Putting a Converted Hangar on a gunship gives it battle-carrier behavior. Plan a safe firing position for that hull even if you only wanted the extra wing.</p>"
        },
        {
          "h": "Direct your own launch",
          "body": "<p>On your piloted carrier, select the enemy before switching to Engage. Without a target, fighters can seek the nearest hostile ship. Toggle back to Regroup to recall them. The default key is Z. Use it if a retreating frigate is pulling the wing away from the ship you need to stop.</p>"
        },
        {
          "h": "Read the return trip",
          "body": "<p>A depleted wing slows the replacement cycle. A bomber returning empty also counts against recovery, so a falling rate can follow a successful strike. Regroup slows the drain while the wing comes back.</p><p>For a Broadsword with a base replacement time of 10 seconds, a steady 50% rate implies about 20 seconds for a replacement. That excludes flight time. If the next strike leaves without its escorts, regroup and wait for the formation to fill before committing again.</p>"
        }
      ],
      "related": [
        {
          "label": "Fighter Wings",
          "href": "/fighters/fighter-wings/"
        },
        {
          "label": "Bomber Wings",
          "href": "/fighters/bomber-wings/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Fighter",
          "url": "https://starsector.wiki.gg/wiki/Fighter"
        },
        {
          "label": "Starsector Wiki — Broadsword",
          "url": "https://starsector.wiki.gg/wiki/Broadsword"
        }
      ]
    },
    {
      "category": "hullmods",
      "id": "best-hullmods",
      "title": "Best Hullmods",
      "summary": "Choose the hullmod that fixes the first failure in combat. Range helps a cruiser that cannot open fire. Shield efficiency helps one that retreats as soon as the exchange starts.",
      "stats": [
        "Check hull size before comparing costs.",
        "Missile capacity and firing speed are different limits.",
        "Venting bonuses apply during active venting."
      ],
      "tags": [
        "Check hull size before comparing costs.",
        "Missile capacity and firing speed are different limits.",
        "Venting bonuses apply during active venting.",
        "When the main guns arrive too late",
        "When the shield fills the flux bar",
        "When weapons stop working",
        "Make a fair comparison"
      ],
      "sections": [
        {
          "h": "When the main guns arrive too late",
          "body": "<p>Integrated Targeting Unit extends ballistic and energy range by 10%, 20%, 40% or 60% from frigate through capital. A cruiser gun with 800 base range reaches 1,120 with the 40% bonus alone. Do not count on the same increase for missiles. Dedicated Targeting Core cannot be combined with it.</p>"
        },
        {
          "h": "When the shield fills the flux bar",
          "body": "<p>Hardened Shields reduces damage taken by shields by 20%. Try it when incoming hits drive the problem. If flux rises even while firing without taking hits with shields down, compare weapon costs with dissipation before spending points on shield protection.</p>"
        },
        {
          "h": "When weapons stop working",
          "body": "<p>If EMP hits are disabling components, Resistant Flux Conduits halves EMP damage and improves dissipation while venting by 25%. That venting bonus does not pay for sustained gunfire. For a missile ship that simply runs dry, Expanded Missile Racks doubles ammunition. Check the build-in penalty carefully if you rely on rapid follow-up shots.</p>"
        },
        {
          "h": "Make a fair comparison",
          "body": "<p>On a cruiser, Hardened Shields and Integrated Targeting Unit each cost 15 OP. Keep the guns, officer and opponent fixed and swap only that slot. Compare where the first shot lands and whether you can stay in range long enough to fire a second cycle.</p>"
        }
      ],
      "related": [
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        },
        {
          "label": "S-Mod Planning",
          "href": "/hullmods/s-mod-planning/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a. Ordinary hullmods and standard guns, no additional range modifiers.",
      "references": [
        {
          "label": "Starsector Wiki — Hullmods",
          "url": "https://starsector.wiki.gg/wiki/Hullmods"
        },
        {
          "label": "Starsector Wiki — Integrated Targeting Unit",
          "url": "https://starsector.wiki.gg/wiki/Integrated_Targeting_Unit"
        },
        {
          "label": "Starsector Wiki — Hardened Shields",
          "url": "https://starsector.wiki.gg/wiki/Hardened_Shields"
        },
        {
          "label": "Starsector Wiki — Resistant Flux Conduits",
          "url": "https://starsector.wiki.gg/wiki/Resistant_Flux_Conduits"
        },
        {
          "label": "Starsector Wiki — Expanded Missile Racks",
          "url": "https://starsector.wiki.gg/wiki/Expanded_Missile_Racks"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Starsector Wiki — EMP",
          "url": "https://starsector.wiki.gg/wiki/EMP"
        }
      ]
    },
    {
      "category": "hullmods",
      "id": "logistics-hullmods",
      "title": "Logistics Hullmods",
      "summary": "At the dock, identify the ship limiting the next trip. Fix the slowest hull for travel, the most expensive one for upkeep or a leading sensor contact for stealth.",
      "stats": [
        "Two ordinary logistics hullmods per ship.",
        "Install or remove them while docked.",
        "Permanent logistics conversions do not occupy those two slots."
      ],
      "tags": [
        "Two ordinary logistics hullmods per ship.",
        "Install or remove them while docked.",
        "Permanent logistics conversions do not occupy those two slots.",
        "Pick the ship that changes fleet speed",
        "Trade carrying space against upkeep",
        "Fit the route you actually fly"
      ],
      "sections": [
        {
          "h": "Pick the ship that changes fleet speed",
          "body": "<p>Augmented Drive Field adds two maximum burn levels. Suppose two freighters both have burn 7 and the rest of the fleet has burn 9. Raising only one freighter to 9 still leaves a burn 7 ship. Raise both and the slowest ship now has burn 9, before fleetwide modifiers.</p>"
        },
        {
          "h": "Trade carrying space against upkeep",
          "body": "<p>Efficiency Overhaul cuts the ship’s maintenance supplies, fuel use and minimum crew by 20%. It also accelerates recovery, but faster readiness recovery still costs the same total supplies.</p><p>Expanded Cargo Holds adds the larger of a size-based increase or 30% of capacity. A cruiser-sized freighter with 500 base space gains 150 rather than the fixed 100. The normal mod raises civilian-grade maintenance by half. Consider a permanent conversion if you will keep hauling with this hull.</p>"
        },
        {
          "h": "Fit the route you actually fly",
          "body": "<p>For a survey trip, Surveying Equipment lowers machinery and supply requirements. Compare the displayed survey cost before buying another upgrade. For a smuggling route, inspect the five largest ship profiles on the sensor tooltip. Insulated Engine Assembly halves the fitted ship’s profile. Reducing an already quiet sixth ship cannot lower the current top five.</p>"
        }
      ],
      "related": [
        {
          "label": "Best Industry Skills",
          "href": "/skills/best-industry-skills/"
        },
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a, unmodified hull values without fleetwide bonuses or stacking effects.",
      "references": [
        {
          "label": "Starsector Wiki — Hullmods",
          "url": "https://starsector.wiki.gg/wiki/Hullmods"
        },
        {
          "label": "Starsector Wiki — Augmented Drive Field",
          "url": "https://starsector.wiki.gg/wiki/Augmented_Drive_Field"
        },
        {
          "label": "Starsector Wiki — Sustained Burn",
          "url": "https://starsector.wiki.gg/wiki/Sustained_Burn"
        },
        {
          "label": "Starsector Wiki — Efficiency Overhaul",
          "url": "https://starsector.wiki.gg/wiki/Efficiency_Overhaul"
        },
        {
          "label": "Starsector Wiki — Expanded Cargo Holds",
          "url": "https://starsector.wiki.gg/wiki/Expanded_Cargo_Holds"
        },
        {
          "label": "Starsector Wiki — Surveying Equipment",
          "url": "https://starsector.wiki.gg/wiki/Surveying_Equipment"
        },
        {
          "label": "Starsector Wiki — Insulated Engine Assembly",
          "url": "https://starsector.wiki.gg/wiki/Insulated_Engine_Assembly"
        },
        {
          "label": "Starsector Wiki — Sensors",
          "url": "https://starsector.wiki.gg/wiki/Sensors"
        },
        {
          "label": "Starsector Wiki — Campaign guide",
          "url": "https://starsector.wiki.gg/wiki/Campaign_guide"
        }
      ]
    },
    {
      "category": "hullmods",
      "id": "s-mod-planning",
      "title": "S-Mod Planning",
      "summary": "Budget the points you would spend after the conversion. A hullmod that frees 20 ordnance points can still make a missile cruiser worse if its permanent effect slows the salvo you built around.",
      "stats": [
        "A normal conversion costs one story point.",
        "Most ships have two standard S-mod slots.",
        "Read the permanent effect before confirming."
      ],
      "tags": [
        "A normal conversion costs one story point.",
        "Most ships have two standard S-mod slots.",
        "Read the permanent effect before confirming.",
        "Separate three kinds of upgrade",
        "Price a missile cruiser with its assigned captain",
        "Compare a dedicated freighter"
      ],
      "sections": [
        {
          "h": "Separate three kinds of upgrade",
          "body": "<p>A removable hullmod usually spends ordnance points (OP). Building it in makes it permanent, returns that OP budget and may add a bonus or penalty. Best of the Best raises the usual limit from two permanent conversions to three. Enhancing an eligible factory-installed hullmod costs a story point but uses no conversion slot. That factory mod already cost zero OP.</p>"
        },
        {
          "h": "Price a missile cruiser with its assigned captain",
          "body": "<p>Expanded Missile Racks costs a cruiser 20 OP. The ordinary mod doubles missile ammunition. The permanent version frees those 20 OP but cuts missile firing rate by 20%. Try the normal version with your actual officer first. Missile Specialization already increases the ammunition supply. If the ship ends a fight with missiles left but cannot fire the next volley soon enough, keep the racks removable or try spending those points elsewhere.</p>"
        },
        {
          "h": "Compare a dedicated freighter",
          "body": "<p>A civilian freighter that always carries Expanded Cargo Holds offers a different return. Building it in doubles the cargo gain and removes the ordinary maintenance penalty. A permanent logistics mod also frees an ordinary logistics slot. Name the second upgrade you would fit with the released capacity before committing a story point.</p>"
        }
      ],
      "related": [
        {
          "label": "Best Hullmods",
          "href": "/hullmods/best-hullmods/"
        },
        {
          "label": "Min-Maxing Officers",
          "href": "/guides/officer-min-maxing/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector 0.98a examples, normal refits. Check later versions for altered S-mod effects.",
      "references": [
        {
          "label": "Starsector Wiki — Hullmods",
          "url": "https://starsector.wiki.gg/wiki/Hullmods"
        },
        {
          "label": "Starsector Wiki — Expanded Missile Racks",
          "url": "https://starsector.wiki.gg/wiki/Expanded_Missile_Racks"
        },
        {
          "label": "Starsector Wiki — Expanded Cargo Holds",
          "url": "https://starsector.wiki.gg/wiki/Expanded_Cargo_Holds"
        },
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        }
      ]
    },
    {
      "category": "skills",
      "id": "best-combat-skills",
      "title": "Best Combat Skills",
      "summary": "Start with the moment your flagship loses control of a fight. Choose Helmsmanship if you cannot leave a bad exchange, Impact Mitigation if you take hits on armor, or Combat Endurance if the battle simply outlasts you.",
      "stats": [
        "Combat skills affect the ship you pilot.",
        "Four first-tier picks open the second Combat tier.",
        "Check a ship system’s actual properties before investing."
      ],
      "tags": [
        "Combat skills affect the ship you pilot.",
        "Four first-tier picks open the second Combat tier.",
        "Check a ship system’s actual properties before investing.",
        "Match protection to the damage report",
        "Check which target you struggle to finish",
        "Choose the next tier around one fight"
      ],
      "sections": [
        {
          "h": "Match protection to the damage report",
          "body": "<p>Helmsmanship improves top speed and maneuverability. Try it on a fast ship that needs to turn away before the enemy closes. For a slower armored brawler, Impact Mitigation reduces damage to armor, weapons and engines. If the shields take most hits, Field Modulation reduces shield damage instead.</p>"
        },
        {
          "h": "Check which target you struggle to finish",
          "body": "<p>Ordinary Target Analysis adds 15% damage against cruisers and 20% against capitals. Its elite effect extends the benefit to smaller targets. A ballistic gunship that already kills large targets but cannot bring its guns into reach may get more from Ballistic Mastery and its range increase.</p>"
        },
        {
          "h": "Choose the next tier around one fight",
          "body": "<p>Combat Endurance gives another minute of peak operation and slows readiness loss after that period. For short, decisive attacks, consider the second tier once four first-tier skills are in place. Systems Expertise gives an extra charge to a charged system and improves charge recovery only if charges regenerate. A missile-heavy flagship with empty launchers may benefit more from Missile Specialization.</p>"
        }
      ],
      "related": [
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        },
        {
          "label": "Best Hullmods",
          "href": "/hullmods/best-hullmods/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a on PC. Check the in-game skill text on later builds.",
      "references": [
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        }
      ]
    },
    {
      "category": "skills",
      "id": "best-industry-skills",
      "title": "Best Industry Skills",
      "summary": "Take Bulk Transport if you keep leaving cargo behind. Take Salvaging when the holds return empty. Field Repairs is the better opening choice when battles keep cutting trips short.",
      "stats": [
        "Capacity and consumption solve different problems.",
        "Extra salvage resources exclude rare blueprints.",
        "Check monthly ship maintenance separately from repairs."
      ],
      "tags": [
        "Capacity and consumption solve different problems.",
        "Extra salvage resources exclude rare blueprints.",
        "Check monthly ship maintenance separately from repairs.",
        "Compare two exploration runs",
        "Use the expense that ended the last trip",
        "Put a price on a later skill"
      ],
      "sections": [
        {
          "h": "Compare two exploration runs",
          "body": "<p>With 1,200 base cargo space and no other modifiers, Bulk Transport adds 50%, bringing the total to 1,800. The full cargo bonus applies up to 2,000 base cargo capacity. Fuel and personnel have separate limits. Non-militarized civilian freighters can also benefit from the burn bonus.</p><p>If you already have spare space, Salvaging improves ordinary resources recovered from derelicts and adds post-battle salvage. Extra scrap is useful for staying out longer, but the derelict resource bonus does not improve rare blueprint drops.</p>"
        },
        {
          "h": "Use the expense that ended the last trip",
          "body": "<p>For a fighting fleet, Field Repairs speeds repairs outside battle and restores some hull and armor damage free afterward. Its full repair bonuses apply at up to 240 total deployment points. If travel alone drains the tanks, compare Containment Procedures instead.</p>"
        },
        {
          "h": "Put a price on a later skill",
          "body": "<p>Makeshift Equipment cuts monthly ship maintenance by half or 100 supplies, whichever saves less. A 120-supply bill falls to 60. A 300-supply bill falls to 200. It also reduces survey requirements.</p><p>If you spend most of your time developing colonies, compare Industrial Planning. Its commodity increase applies to industries on the governed colony, while the higher monthly custom production ceiling applies across your colonies.</p>"
        }
      ],
      "related": [
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        },
        {
          "label": "Logistics Hullmods",
          "href": "/hullmods/logistics-hullmods/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a on PC. Check the in-game skill text on later builds.",
      "references": [
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        }
      ]
    },
    {
      "category": "skills",
      "id": "best-leadership-skills",
      "title": "Best Leadership Skills",
      "summary": "Count the ships with captains before buying Leadership skills. Small officer-led wings, carriers and a reserve of unofficered ships benefit from different parts of the tree.",
      "stats": [
        "Three first-tier picks unlock the officer tier.",
        "Training raises officer quality.",
        "Management raises roster capacity."
      ],
      "tags": [
        "Three first-tier picks unlock the officer tier.",
        "Training raises officer quality.",
        "Management raises roster capacity.",
        "Start with the ships you deploy",
        "When fighter losses decide the battle",
        "Decide where the next officer belongs"
      ],
      "sections": [
        {
          "h": "Start with the ships you deploy",
          "body": "<p>Tactical Drills gives combat ships a broad weapon damage bonus. Coordinated Maneuvers rewards deploying officer-led ships, especially frigates. Two eligible frigates and a destroyer contribute 6 + 6 + 3 = <strong>15 percentage points</strong> of navigation rating. The speed benefit caps at 20% and excludes fighters.</p><p>For small ships assigned to attack larger ones, compare Wolfpack Tactics. Its frigate damage bonus applies against ships bigger than frigates. Its destroyer bonus applies against cruisers and capitals. Both need eligible captains.</p>"
        },
        {
          "h": "When fighter losses decide the battle",
          "body": "<p>Pick Carrier Group if damaged wings cannot replace fighters quickly enough. It speeds replacement and reduces damage to fighters. Fighter Uplink instead improves offensive performance and speed. Both skills scale with fighter bays, reaching their full listed effects with eight or fewer. Officers strengthen the effect on their own carriers.</p>"
        },
        {
          "h": "Decide where the next officer belongs",
          "body": "<p>After three first-tier choices, take Officer Training for additional level and elite capacity on regular captains. Take Officer Management if the roster limit leaves key ships unassigned. Check the current tooltip for the exact limit.</p><p>At the final tier, Support Doctrine helps hulls still without officers. A plain 30-point ship saves 6 deployment points, while a 60-point example reaches the 10-point savings cap. Best of the Best instead opens another permanent hullmod slot for ships worth long-term investment.</p>"
        }
      ],
      "related": [
        {
          "label": "Officer Training",
          "href": "/skills/officer-training/"
        },
        {
          "label": "Mid Game Fleets",
          "href": "/fleet-building/mid-game-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a on PC. Check the in-game skill text on later builds.",
      "references": [
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        },
        {
          "label": "Starsector Wiki — Officer",
          "url": "https://starsector.wiki.gg/wiki/Officer"
        }
      ]
    },
    {
      "category": "skills",
      "id": "officer-training",
      "title": "Officer Training",
      "summary": "Pick the ship before you hire its captain. A cautious officer suited to a long-range battery can leave a close-range gunship circling outside its useful range.",
      "stats": [
        "Hire at a market through the comms directory.",
        "Assign from a ship’s portrait in Fleet.",
        "Mentor before the officer reaches the level cap."
      ],
      "tags": [
        "Hire at a market through the comms directory.",
        "Assign from a ship’s portrait in Fleet.",
        "Mentor before the officer reaches the level cap.",
        "Start with a job description",
        "Decide who gets the mentoring point",
        "Separate the captain’s choices from your own"
      ],
      "sections": [
        {
          "h": "Start with a job description",
          "body": "<p>For a cruiser expected to hold a line, try a Steady officer and give the main guns similar reach. For a fast ship meant to close, try Aggressive. A Cautious captain prefers to stay outside the enemy’s reach, so check whether your own weapons can fire from there. These are tendencies. Watch where the ship actually opens fire.</p>"
        },
        {
          "h": "Decide who gets the mentoring point",
          "body": "<p>Officers earn experience according to their time in combat. Put a trainee on a ship you actually deploy. Spending one story point on mentoring doubles their experience gain, broadens future skill choices and allows an immediate one-step personality adjustment. A Steady recruit can shift to Aggressive in that step. Going all the way to Reckless takes more than one step.</p>"
        },
        {
          "h": "Separate the captain’s choices from your own",
          "body": "<p>At level-up, pick a skill for the ship the officer pilots. For example, Impact Mitigation protects armor, weapons and engines. Spend a story point on an elite upgrade only after checking the extra effect.</p><p>The player’s Leadership skill <strong>Officer Training</strong> raises the usual officer level ceiling from five to six and adds an elite slot. A fixed-skill mercenary cannot follow this training plan.</p>"
        }
      ],
      "related": [
        {
          "label": "Min-Maxing Officers",
          "href": "/guides/officer-min-maxing/"
        },
        {
          "label": "AI Officer Builds",
          "href": "/skills/ai-officer-builds/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a on PC. Check the in-game skill text on later builds.",
      "references": [
        {
          "label": "Starsector Wiki — Officer",
          "url": "https://starsector.wiki.gg/wiki/Officer"
        },
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        }
      ]
    },
    {
      "category": "skills",
      "id": "ai-officer-builds",
      "title": "AI Officer Builds",
      "summary": "First check who is flying. A human captain under AI control can change personality. An AI core on a standard Remnant combat ship stays Fearless, so build around its willingness to close.",
      "stats": [
        "Match effective ranges before adding guns.",
        "Test a missile launcher against a vulnerable target.",
        "Try a core’s skill set before permanent integration."
      ],
      "tags": [
        "Match effective ranges before adding guns.",
        "Test a missile launcher against a vulnerable target.",
        "Try a core’s skill set before permanent integration.",
        "Steady line cruiser",
        "Aggressive missile attacker",
        "Fearless automated combat hull"
      ],
      "sections": [
        {
          "h": "Steady line cruiser",
          "body": "<p>Pair similar-range ballistic weapons with Ballistic Mastery for range and damage. Add Ordnance Expertise for dissipation if firing the battery keeps filling the flux bar. Watch the opening exchange. If only the longest gun fires before the ship backs away, try a less expensive shot or shorten the gap between weapon ranges.</p>"
        },
        {
          "h": "Aggressive missile attacker",
          "body": "<p>Use Helmsmanship for mobility and Missile Specialization for ammo. Check that the ship can also threaten shields with its other weapons. Compare a pass against an enemy with low flux to one against an overloaded target. Launch behavior varies by missile, so a delayed shot alone is a poor reason to change the captain.</p>"
        },
        {
          "h": "Fearless automated combat hull",
          "body": "<p>For a shielded Remnant warship, try Field Modulation and Ordnance Expertise first. The former eases pressure on the shield, the latter helps pay for the weapons. If the ship overloads while taking hits, compare hard flux with ordinary firing costs. Extra dissipation alone cannot normally clear hard flux behind a raised shield. Elite Field Modulation is an exception.</p><p>Core skills are elite and can be reassigned freely. A Gamma core offers three skills versus seven for an Alpha, but the corresponding multipliers on automated ship deployment cost for the skill budget rise from two to four. Check the fleet budget before upgrading. Full integration adds a skill but ties the core to the ship.</p>"
        }
      ],
      "related": [
        {
          "label": "Officer Training",
          "href": "/skills/officer-training/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Vanilla Starsector 0.98a combat ships. Core example assumes Automated Ships and an ordinary Remnant warship. AI tendencies are observations, not guaranteed scripts.",
      "references": [
        {
          "label": "Starsector Wiki — Officer",
          "url": "https://starsector.wiki.gg/wiki/Officer"
        },
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Starsector Wiki — AI Behavior",
          "url": "https://starsector.wiki.gg/wiki/AI_Behavior"
        }
      ]
    },
    {
      "category": "factions",
      "id": "hegemony",
      "title": "Hegemony AI Inspections",
      "summary": "The Hegemony targets colony AI use. Count defeated inspection groups, then weigh the value of installing your next core against turning it in.",
      "stats": [
        "AI core use",
        "Inspection fleets",
        "Three sets to defeat",
        "Core rewards"
      ],
      "tags": [
        "AI core use",
        "Inspection fleets",
        "Three sets to defeat",
        "Core rewards",
        "What ends AI inspections?",
        "Where is the AI interest coming from?",
        "Should you turn in a spare Beta core?",
        "How long would the core take to earn that much?"
      ],
      "sections": [
        {
          "h": "What ends AI inspections?",
          "body": "<p>Defeat three sets of Hegemony inspection fleets to resolve this crisis. Count whole inspections. Destroying three ships from one inspection fleet can count toward only one set. If you have stopped two complete sets, one remains.</p><p>Check whether your colony patrols will engage before leaving the system. They generally attack hostile fleets, but they can let a crisis fleet from a non-hostile faction pass. Identify the <a href=\"/colonies/colony-threats/\">specific threat to your colony</a> before relying on them.</p>"
        },
        {
          "h": "Where is the AI interest coming from?",
          "body": "<p>Check the administrator as well as the buildings. An Alpha core in a building adds four points of Hegemony interest. An Alpha administrator adds ten. Two buildings with one Alpha each therefore contribute eight, still two fewer than the administrator alone.</p><p>Use that comparison to plan new assignments. Interest alone gives no inspection date. An Alpha administrator can become unsafe to remove after time in charge, so think through that choice before appointing one.</p>"
        },
        {
          "h": "Should you turn in a spare Beta core?",
          "body": "<p>Take a spare Beta to a Hegemony market administrator for a base reward of 30,000 credits and four reputation points with the Hegemony. The same core handed to Tri-Tachyon pays 90,000 credits and one point with that faction. Check which relationship you want to improve before making the trip.</p><p>Those are rewards for handing over a core. Keep your tally of defeated inspections separate.</p>"
        },
        {
          "h": "How long would the core take to earn that much?",
          "body": "<p>Suppose a building costs 20,000 credits a month. Isolating the 25% Beta discount gives a saving of 5,000 a month. Six months match the Hegemony payout. Matching the larger Tri-Tachyon offer takes eighteen.</p><p>Check the <a href=\"/colonies/ai-cores/\">other effects of installing a core</a> before choosing. Lower demand can change the share of supplies your faction provides, which also affects upkeep. Installing the Beta adds two points of Hegemony interest and draws Luddic Path interest too.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare core assignments",
          "href": "/colonies/ai-cores/"
        },
        {
          "label": "Read a colony warning",
          "href": "/colonies/colony-threats/"
        },
        {
          "label": "Check monthly costs",
          "href": "/colonies/hazard-rating/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. Core hand-ins use base rewards before reputation limits. The savings example holds all other costs constant.",
      "references": [
        {
          "label": "How the Hegemony inspection crisis ends",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "When colony patrols engage",
          "url": "https://starsector.wiki.gg/wiki/Colony#Fleets"
        },
        {
          "label": "Interest from building cores and administrators",
          "url": "https://starsector.wiki.gg/wiki/AI_core#Types"
        },
        {
          "label": "Risks of replacing an AI administrator",
          "url": "https://starsector.wiki.gg/wiki/Colony#Administrator"
        },
        {
          "label": "Core rewards by type and faction",
          "url": "https://starsector.wiki.gg/wiki/AI_core#Giving_to_factions"
        },
        {
          "label": "Monthly upkeep and changes to local supply",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        },
        {
          "label": "Which assignments attract faction interest",
          "url": "https://starsector.wiki.gg/wiki/Colony#AI_cores"
        }
      ]
    },
    {
      "category": "factions",
      "id": "tri-tachyon",
      "title": "Tri-Tachyon Commerce Raiding",
      "summary": "Disrupt Tri-Tachyon trade to end the crisis. Then compare the effect of a trade agreement and a second exporter on your share of the market.",
      "stats": [
        "Export competition",
        "Mercenary raids",
        "Trade agreement",
        "Market share"
      ],
      "tags": [
        "Export competition",
        "Mercenary raids",
        "Trade agreement",
        "Market share",
        "Why is Tri-Tachyon after your colonies?",
        "What if the mercenary raid is over?",
        "Will a trade agreement increase your market share?",
        "Should you build another copy of that industry?"
      ],
      "sections": [
        {
          "h": "Why is Tri-Tachyon after your colonies?",
          "body": "<p>Tri-Tachyon cares about competing commodities. If a raid threatens your system, check which industries produce exports. For a separate look at your exposure, list the commodities that actually earn you income and the colonies that produce them.</p><p>Leave crew and marines out of an export revenue estimate. Recreational drugs and harvested organs only earn export revenue at a free port. Those are income rules. They do not tell you which goods triggered a raid.</p>"
        },
        {
          "h": "What if the mercenary raid is over?",
          "body": "<p>Check the crisis again before sending your fleet away. The mercenary attack and commerce raiding are parts of the same conflict. The condition for ending it is enough disruption to Tri-Tachyon’s commercial operations. A successful defense by itself gives you no assurance the conflict is over.</p><p>If a different faction is now threatening your system, check the <a href=\"/colonies/colony-threats/\">new warning</a>. A <a href=\"/factions/persean-league/\">Persean League blockade</a> calls for a different response.</p>"
        },
        {
          "h": "Will a trade agreement increase your market share?",
          "body": "<p>A trade agreement can become available after the crisis. It raises accessibility for both sides. For a quick comparison, assume just two colonies export equal amounts of the same commodity and neither is limited by shipping capacity.</p><p>If yours has 80% accessibility and the Tri-Tachyon colony has 120%, your share is 80 divided by 200, or 40%. Suppose the two readings later rise to 100% and 150%. Your share stays at 40% because 100 divided by 250 gives the same fraction. Both ports improved by a quarter.</p><p>Use the actual readings from your campaign. If production differs or more colonies compete, the two numbers alone cannot tell you your share.</p>"
        },
        {
          "h": "Should you build another copy of that industry?",
          "body": "<p>Try adding a third exporter to the original example. Suppose a <a href=\"/colonies/industries/\">new industry</a> on your second colony produces the same amount at 80% accessibility. The three weights are now 80, 80 and 120. Each of your colonies gets 80 out of 280, or about 28.6%.</p><p>Together they claim 160 out of 280, about 57.1%. Your first colony lost share, yet your faction gained about 17.1 percentage points overall. Compare that gain with the <a href=\"/colonies/hazard-rating/\">extra upkeep</a> and the other uses for that industry slot.</p>"
        }
      ],
      "related": [
        {
          "label": "Check available industry slots",
          "href": "/colonies/industries/"
        },
        {
          "label": "Plan around a blockade",
          "href": "/factions/persean-league/"
        },
        {
          "label": "Compare colony sites",
          "href": "/colonies/best-colony-locations/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. The example uses equal, unrestricted exports and hypothetical accessibility readings. The final comparison uses unrounded fractions.",
      "references": [
        {
          "label": "Mercenaries, commerce raiding and the possible trade agreement",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "Which exports earn income",
          "url": "https://starsector.wiki.gg/wiki/Colony#Income"
        },
        {
          "label": "How access weights the share of equal exporters",
          "url": "https://starsector.wiki.gg/wiki/Colony#Accessibility"
        },
        {
          "label": "Limits on industry slots",
          "url": "https://starsector.wiki.gg/wiki/Colony#Buildings"
        },
        {
          "label": "The cost of running a second industry",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        }
      ]
    },
    {
      "category": "factions",
      "id": "persean-league",
      "title": "Persean League Blockade",
      "summary": "Blockaded costs 60 percentage points of accessibility. Check which imports still fit before spending credits on a port upgrade.",
      "stats": [
        "System blockade",
        "−60 points of access",
        "Stockpile options",
        "League membership"
      ],
      "tags": [
        "System blockade",
        "−60 points of access",
        "Stockpile options",
        "League membership",
        "How much can you import during a blockade?",
        "Can a colony still bring in five units?",
        "Would a Waystation help?",
        "Fight the blockade or join the League?"
      ],
      "sections": [
        {
          "h": "How much can you import during a blockade?",
          "body": "<p>The Persean League targets growing colonies with a system blockade. If the Blockaded condition appears, read the current accessibility. Use that number directly if it already includes the penalty.</p><p>For trade with other factions, count one unit of capacity per ten full percentage points of accessibility. Round down. Trade within your own faction gets five more units. These limits apply separately to each commodity, both coming in and going out.</p>"
        },
        {
          "h": "Can a colony still bring in five units?",
          "body": "<p>Start at 105% accessibility before the blockade. Losing 60 points leaves 45%. Your import limit from other factions falls from ten units to four. If you need five units of one commodity from outside your faction, you are one short.</p><p>The same colony can still bring in up to nine units per commodity from your own faction. Check whether another colony of yours can supply the goods. Capacity alone cannot fill the order.</p>"
        },
        {
          "h": "Would a Waystation help?",
          "body": "<p>A Waystation adds ten accessibility points. In this example it would take 45% to 55%, enough for five units from outside your faction. At 39% the same addition only gets you to 49%, still one point below the 50% you need.</p><p>For an immediate shortage, look at the resource stockpile. If it holds the right goods, enable <strong>Use stockpiles during shortages</strong>. The setting starts off. Personal storage is separate. Compare the remaining gap with the <a href=\"/colonies/hazard-rating/\">monthly cost of another building</a>.</p>"
        },
        {
          "h": "Fight the blockade or join the League?",
          "body": "<p>Defeating the fleets and joining the League are two ways to resolve the crisis. Established Polity and League Development Programs each give ten extra points of accessibility. You get one of these bonuses on your colonies.</p><p>If your original 105% was unchanged apart from the blockade, removing the penalty and applying one bonus leaves 115%. That supports eleven units per commodity in trade with other factions. The access bonus alone gives you no reason to favor membership. Read the terms before deciding whether to join.</p>"
        }
      ],
      "related": [
        {
          "label": "Identify other trade threats",
          "href": "/colonies/colony-threats/"
        },
        {
          "label": "Compare sites for imports",
          "href": "/colonies/best-colony-locations/"
        },
        {
          "label": "Estimate building upkeep",
          "href": "/colonies/hazard-rating/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. The 105% starting value excludes the blockade and any new Waystation. The resolution example assumes no new building.",
      "references": [
        {
          "label": "League pressure, resolution and colony conditions",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "Trade capacity and accessibility modifiers",
          "url": "https://starsector.wiki.gg/wiki/Colony#Accessibility"
        },
        {
          "label": "Stockpiles, storage and shortages",
          "url": "https://starsector.wiki.gg/wiki/Colony#Resources"
        },
        {
          "label": "Monthly upkeep and changes to local supply",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        }
      ]
    },
    {
      "category": "factions",
      "id": "sindrian-diktat",
      "title": "Sindrian Diktat Fuel Crisis",
      "summary": "Choose a Waystation for fleet refueling. If you export fuel, estimate what defeating the Diktat expedition could add to your income.",
      "stats": [
        "Fuel Production",
        "Waystation",
        "Export income",
        "Saturation bombardment"
      ],
      "tags": [
        "Fuel Production",
        "Waystation",
        "Export income",
        "Saturation bombardment",
        "Do you just need a refueling stop?",
        "Read the output before expanding",
        "Which fleet earns the reward?",
        "Is the defense worth the cost?"
      ],
      "sections": [
        {
          "h": "Do you just need a refueling stop?",
          "body": "<p>A Waystation stockpiles fuel even on a world with no Fuel Production. Check how much is available before you <a href=\"/beginner-guides/supply-fuel-basics/\">budget the return trip</a>. Taking stockpiled fuel for your fleet normally costs its full market value on your monthly account. If you deposited fuel yourself, you can take back that amount without paying for it again, provided the colony hasn’t used it.</p><p>The Diktat objects to competing fuel production. Seeing fuel in your stockpile tells you little about whether this colony is a producer.</p>"
        },
        {
          "h": "Read the output before expanding",
          "body": "<p>Base Fuel Production equals colony size minus two. A size 5 colony produces three economic units. On a world without an atmosphere, installing a Synchrotron Core adds three more, bringing that example to six. Assume full inputs and no other production modifiers.</p><p>Use the production figure to compare industries. To forecast revenue, check export income separately. Accessibility affects how much of the market you reach, so doubling output alone cannot promise twice the credits.</p>"
        },
        {
          "h": "Which fleet earns the reward?",
          "body": "<p>If the Sindrian Diktat launches its major colony attack, the threat is saturation bombardment. Defeating the attacking fleets resolves that crisis and increases income from fuel exports by 25%. Look for the Diktat attack in your <a href=\"/colonies/colony-threats/\">colony warnings</a> before counting on the bonus.</p>"
        },
        {
          "h": "Is the defense worth the cost?",
          "body": "<p>Suppose fuel exports earn 24,000 credits a month and other income adds 16,000. One quarter of the fuel earnings adds 6,000. Monthly income rises from 40,000 to 46,000 before upkeep, assuming nothing else changes.</p><p>If you spent 30,000 extra credits on the defense, the bonus alone would cover that after five full months. At zero fuel exports, it adds nothing. Consider the danger to the colony separately when deciding whether to send your fleet.</p>"
        }
      ],
      "related": [
        {
          "label": "Estimate fuel for both legs",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Check industry slots",
          "href": "/colonies/industries/"
        },
        {
          "label": "Compare monthly upkeep",
          "href": "/colonies/hazard-rating/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Starsector 0.98.5a, normal campaign. Fuel production and the reward for defeating an active Diktat expedition. No story outcomes or fixed crisis threshold assumed.",
      "references": [
        {
          "label": "Waystation supplies and stockpile charges",
          "url": "https://starsector.wiki.gg/wiki/Colony#Resources"
        },
        {
          "label": "Base fuel output and the Synchrotron Core",
          "url": "https://starsector.wiki.gg/wiki/Fuel"
        },
        {
          "label": "Colony size and industry output",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_size"
        },
        {
          "label": "Accessibility and market share",
          "url": "https://starsector.wiki.gg/wiki/Colony#Accessibility"
        },
        {
          "label": "Faction triggers, attacks and rewards",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "Which activities earn export income",
          "url": "https://starsector.wiki.gg/wiki/Colony#Income"
        },
        {
          "label": "Monthly building expenses",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        },
        {
          "label": "Alexander Mosolov on the 0.98.5a RC10 hotfix",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o"
        }
      ]
    },
    {
      "category": "factions",
      "id": "luddic-church",
      "title": "Luddic Church Takeover",
      "summary": "Check for Luddic Majority on the threatened colony. Defeating the Church takeover fleets doubles the benefits of that condition.",
      "stats": [
        "Luddic Majority",
        "Takeover fleets",
        "Stability",
        "Recent Unrest"
      ],
      "tags": [
        "Luddic Majority",
        "Takeover fleets",
        "Stability",
        "Recent Unrest",
        "Which warning did you get?",
        "Can your patrols handle it?",
        "How much income is at risk?",
        "What counts as victory?"
      ],
      "sections": [
        {
          "h": "Which warning did you get?",
          "body": "<p>A Church takeover concerns a player colony with Luddic Majority. Match the faction and target on the warning before you redirect your fleet. For a notice about sleeper cells or supplies for cell sabotage, check the <a href=\"/factions/luddic-path/\">Luddic Path</a>. A cell warning alone gives you no reason to hunt for a Church expedition.</p>"
        },
        {
          "h": "Can your patrols handle it?",
          "body": "<p>Check your relations with the approaching faction. Colony patrols attack hostile fleets, but they can let a crisis fleet from a non-hostile faction pass. Nearby patrols can join when you engage. If the Church is still neutral, plan for your own fleet to start the fight.</p>"
        },
        {
          "h": "How much income is at risk?",
          "body": "<p>Read current stability before adding up penalties. Each point of Recent Unrest costs one stability. Each point of stability below five cuts income by 20% of the amount before that penalty.</p><p>For example, a colony at five stability earns 50,000 credits a month before upkeep. With two new points of unrest and no other changes, stability falls to three. The 40% cut costs 20,000 credits a month. At four stability the loss would be 10,000. If the display already shows three with the unrest included, use three as it stands.</p>"
        },
        {
          "h": "What counts as victory?",
          "body": "<p>Restoring stability can reduce the income loss. To earn the Church reward, defeat the takeover fleets. The doubling applies to the benefits from Luddic Majority. Compare those bonuses before and after the battle. The reward specifies no fixed increase to total colony income.</p>"
        }
      ],
      "related": [
        {
          "label": "Calculate Pather interest",
          "href": "/factions/luddic-path/"
        },
        {
          "label": "Identify a colony threat",
          "href": "/colonies/colony-threats/"
        },
        {
          "label": "Separate income from upkeep",
          "href": "/colonies/hazard-rating/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Starsector 0.98.5a, normal campaign. An existing Luddic Majority and a Church takeover warning. The unrest example assumes two new points and makes no prediction about the expedition’s timing.",
      "references": [
        {
          "label": "Faction triggers, attacks and rewards",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "Cell thresholds, local interest and base support",
          "url": "https://starsector.wiki.gg/wiki/Colony#Luddic_Path_cells"
        },
        {
          "label": "Which fleets patrols engage",
          "url": "https://starsector.wiki.gg/wiki/Colony#Fleets"
        },
        {
          "label": "Stability factors and income penalties",
          "url": "https://starsector.wiki.gg/wiki/Colony#Stability"
        },
        {
          "label": "Monthly building expenses",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        },
        {
          "label": "Alexander Mosolov on the 0.98.5a RC10 hotfix",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o"
        }
      ]
    },
    {
      "category": "factions",
      "id": "luddic-path",
      "title": "Luddic Path Cell Thresholds",
      "summary": "Count Pather interest per colony. The usual cell threshold rises from seven to fourteen after you defeat the Path’s major attack.",
      "stats": [
        "Pather interest",
        "Sleeper cells",
        "AI cores",
        "Base support"
      ],
      "tags": [
        "Pather interest",
        "Sleeper cells",
        "AI cores",
        "Base support",
        "Can this colony take one more core?",
        "What does an active cell change?",
        "Trace the supply route",
        "Why can cells return after victory?"
      ],
      "sections": [
        {
          "h": "Can this colony take one more core?",
          "body": "<p>Suppose you have an Alpha core in one building and a Beta in another. They add four and two points of Pather interest. With no other sources, that colony sits at six. A Gamma in a third building adds one and reaches the usual seven-point threshold for a cell.</p><p>If a second colony has no interest, installing that Gamma there leaves the two colonies at six and one. Neither reaches seven on its own. Check both colonies for other sources first. Mining adds one point, so a mine on the first world would put it at seven even without the Gamma.</p>"
        },
        {
          "h": "What does an active cell change?",
          "body": "<p>A sleeper cell has no immediate effect on local operations. An active cell costs one stability and can attempt sabotage with supplies from a Path base. If the warning names a <a href=\"/factions/luddic-church/\">Luddic Church takeover</a>, check Luddic Majority instead.</p>"
        },
        {
          "h": "Trace the supply route",
          "body": "<p>Inspect the flight plan of a suspected smuggler near the affected colony. Following it can lead you to the supporting base. Intercepting one shipment can interrupt delivery, but the base can send another. Destroying that base disrupts the cells it supports. Other bases can still appear.</p>"
        },
        {
          "h": "Why can cells return after victory?",
          "body": "<p>Defeating the Path’s major bombardment attack doubles the threshold. The same seven points now fall short by seven. An Alpha administrator alone adds ten, leaving room for three more points before a cell becomes possible. A separate Alpha in a building adds four and reaches fourteen.</p><p>Review <a href=\"/colonies/ai-cores/\">where each core will serve</a> before making the appointment. An Alpha that has governed for some time can become unsafe to remove.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare core assignments",
          "href": "/colonies/ai-cores/"
        },
        {
          "label": "Read a Church warning",
          "href": "/factions/luddic-church/"
        },
        {
          "label": "Check for an AI inspection",
          "href": "/factions/hegemony/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Starsector 0.98.5a, normal campaign. Player colonies without a special agreement with the Path. Count all local sources before comparing with the threshold. No mission spoilers.",
      "references": [
        {
          "label": "Cell thresholds, local interest and base support",
          "url": "https://starsector.wiki.gg/wiki/Colony#Luddic_Path_cells"
        },
        {
          "label": "Interest from each building core and an administrator",
          "url": "https://starsector.wiki.gg/wiki/AI_core#Types"
        },
        {
          "label": "One core per building and faction interest",
          "url": "https://starsector.wiki.gg/wiki/Colony#AI_cores"
        },
        {
          "label": "Faction triggers, attacks and rewards",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "Risks of replacing an Alpha administrator",
          "url": "https://starsector.wiki.gg/wiki/Colony#Administrator"
        },
        {
          "label": "Stability factors and income penalties",
          "url": "https://starsector.wiki.gg/wiki/Colony#Stability"
        },
        {
          "label": "Alexander Mosolov on the 0.98.5a RC10 hotfix",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o"
        }
      ]
    },
    {
      "title": "Pirates",
      "category": "factions",
      "id": "pirates",
      "summary": "For a colony suffering Pirate Activity, find the responsible base before spending supplies chasing nearby fleets.",
      "stats": [
        "Pirate Activity",
        "Intel",
        "Grizzled spacer",
        "Station"
      ],
      "tags": [
        "pirates",
        "Pirate Activity",
        "Intel",
        "Grizzled spacer",
        "Station"
      ],
      "sections": [
        {
          "h": "Identify the problem",
          "body": "<p>Pirates start hostile in the standard campaign described here. A pirate fleet on your route and the Pirate Activity market condition call for different decisions. If your immediate job is delivering cargo, consider going around the fleet. If a market shows the condition, inspect the rest of the system.</p><p>A pirate base targeting a system can reduce accessibility and stability across its markets. It can also send raids. Seeing trouble at two colonies in that system need not mean two separate bases.</p>"
        },
        {
          "h": "Find the source",
          "body": "<p>Check Intel for the location. If Pirate Activity is present but the location is missing, visit a bar in the affected system. Look for the grizzled spacer and buy the drinks to get the lead.</p><p>Read the location before departing. A base can orbit a planet or sit inside terrain such as an asteroid belt. Searching only inhabited markets can miss it entirely.</p>"
        },
        {
          "h": "Budget the response",
          "body": "<p>Suppose a freighter is waiting to bring supplies to a second colony and you have one combat group. Decide whether that shipment can wait. If it cannot, finish the delivery first and return with a fleet prepared for a station fight.</p><p>Destroying the station destroys that base. Another can appear later. After the sortie, check the market condition again and keep a note of which base you hit. If pressure returns, compare the new Intel entry before repeating the trip.</p>"
        }
      ],
      "related": [
        {
          "label": "Other colony threats",
          "href": "/colonies/colony-threats/"
        },
        {
          "label": "Plan the round trip",
          "href": "/beginner-guides/supply-fuel-basics/"
        }
      ],
      "sources": [
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Campaign and combat mechanics documented for 0.98a. Check later builds and mods in your game.",
      "references": [
        {
          "label": "Pirate faction and standard starting relations",
          "url": "https://starsector.wiki.gg/wiki/Pirates"
        },
        {
          "label": "System effects, location lead, station and replacement bases",
          "url": "https://starsector.wiki.gg/wiki/Pirate_Base"
        }
      ]
    },
    {
      "title": "Remnants",
      "category": "factions",
      "id": "remnants",
      "summary": "Count the warning beacon pings in hyperspace before committing your survey fleet. The signal describes the system, not the strength of a single patrol.",
      "stats": [
        "Warning beacon",
        "Low",
        "Medium",
        "High"
      ],
      "tags": [
        "remnants",
        "Warning beacon",
        "Low",
        "Medium",
        "High"
      ],
      "sections": [
        {
          "h": "What the beacon tells you",
          "body": "<p>Spoilers for exploration. The Remnants are autonomous fleets. A warning beacon in hyperspace can tell you roughly what waits inside. Listen for a repeating pattern before deciding whether to enter.</p>"
        },
        {
          "h": "One ping · Low",
          "body": "<p>Expect small frigate groups. If your fleet consists mostly of survey and cargo ships, compare the escorts you have with the ships you would be prepared to lose. Low danger can still be enough to end a lightly defended trip.</p>"
        },
        {
          "h": "Two pings · Medium",
          "body": "<p>The opposition can include destroyers and cruisers. A damaged battlestation may be present. If you have only planned for a short survey, decide in advance what sighting will make you leave. My cutoff for a lightly escorted expedition would be the first group I cannot confidently avoid.</p>"
        },
        {
          "h": "Three pings · High",
          "body": "<p>Plan for large fleets. I would mark the system for a separate combat expedition and take fragile cargo home first. Beating a small group near your entry point tells you little about the next contact.</p>"
        },
        {
          "h": "Choose between two stops",
          "body": "<p>Imagine two equally valuable survey targets. The nearer one has a three-ping beacon and the farther one a single ping. Price the longer route with a return reserve. If that fits, take the lower-risk stop. If it fails the fuel check, shorten the expedition instead of assuming the nearer system is a safe shortcut.</p>"
        }
      ],
      "related": [
        {
          "label": "Check fuel and supplies",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Survey planning",
          "href": "/beginner-guides/exploration-basics/"
        }
      ],
      "sources": [
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Campaign and combat mechanics documented for 0.98a. Check later builds and mods in your game.",
      "references": [
        {
          "label": "Fleet origins and warning beacon pings, fleet sizes and possible damaged battlestation",
          "url": "https://starsector.wiki.gg/wiki/Remnants"
        }
      ]
    },
    {
      "category": "colonies",
      "id": "colony-setup-guide",
      "title": "Colony Setup Guide and Founding Costs",
      "summary": "In Normal mode, founding costs 1,000 crew, 100 heavy machinery and 200 supplies. Check what your fleet will have left after you settle.",
      "stats": [
        "Normal mode",
        "1,000 crew",
        "100 heavy machinery",
        "200 supplies"
      ],
      "tags": [
        "Normal mode",
        "1,000 crew",
        "100 heavy machinery",
        "200 supplies",
        "Check the planet first",
        "Pack for the return trip",
        "Can you settle with 234 supplies?",
        "What happens when you found it?"
      ],
      "sections": [
        {
          "h": "Check the planet first",
          "body": "<p>Pick a planet without an existing faction market. Complete the full survey and explore any ruins. A preliminary survey shows the hazard rating and survey requirements, but it does not clear the planet for settlement.</p><p>Meet the crew and machinery requirements shown for the full survey. The survey consumes supplies, so check your stock again after surveying and exploring. If you have yet to choose a site, <a href=\"/colonies/best-colony-locations/\">compare two possible locations</a> before loading the colony fleet.</p>"
        },
        {
          "h": "Pack for the return trip",
          "body": "<p>Make three separate checks in orbit, after any exploration losses. These are my departure checks for a fleet that will return without resupplying.</p><ul><li><strong>Crew.</strong> Subtract 1,000. Keep at least the fleet’s minimum crew aboard. Falling short hurts combat readiness.</li><li><strong>Heavy machinery.</strong> Subtract 100. Keep extra if you intend to survey another planet on the way back.</li><li><strong>Supplies.</strong> Subtract 200. Compare the rest with your <a href=\"/beginner-guides/supply-fuel-basics/\">return trip budget</a>. Check fuel separately.</li></ul>"
        },
        {
          "h": "Can you settle with 234 supplies?",
          "body": "<p>Suppose you arrive with 264 supplies and spend 30 on a full survey. There are no ruins or further losses. You now have 234 supplies, 1,220 crew and 120 heavy machinery. Your fleet needs 200 crew to operate and you want 40 supplies for the trip home.</p><p>Founding would leave 220 crew, 20 machinery and only <strong>34 supplies</strong>. You can pay the founding cost, but you would be six supplies short of your travel target. I’d wait until I had at least 240 supplies in orbit after the survey. If you leave to buy more, allow for what you’ll use coming back.</p>"
        },
        {
          "h": "What happens when you found it?",
          "body": "<p>The new colony starts at size 3. Population &amp; Infrastructure is in place and a Spaceport enters the construction queue at no construction cost. Check the queue before planning your next expense. You still need to cover monthly upkeep, which depends in part on the planet’s hazard rating.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare colony sites",
          "href": "/colonies/best-colony-locations/"
        },
        {
          "label": "Estimate monthly upkeep",
          "href": "/colonies/hazard-rating/"
        },
        {
          "label": "Budget a full survey",
          "href": "/beginner-guides/exploration-basics/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialForums",
        "reddit",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. Community references. The fleet, survey quote and return budget are hypothetical. Survival mode has different requirements.",
      "references": [
        {
          "label": "Colony requirements, starting size and Spaceport queue",
          "url": "https://starsector.wiki.gg/wiki/Colony"
        },
        {
          "label": "Preliminary and full survey costs",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        },
        {
          "label": "Crew requirements and combat readiness",
          "url": "https://starsector.wiki.gg/wiki/Crew"
        },
        {
          "label": "Heavy machinery for founding and surveys in Normal mode",
          "url": "https://starsector.wiki.gg/wiki/Heavy_Machinery"
        },
        {
          "label": "Fleet maintenance and founding supplies",
          "url": "https://starsector.wiki.gg/wiki/Supplies"
        },
        {
          "label": "How Survival mode differs from Normal",
          "url": "https://starsector.wiki.gg/wiki/Survival_mode"
        }
      ]
    },
    {
      "category": "colonies",
      "id": "best-colony-locations",
      "title": "Best Colony Locations for a First Settlement",
      "summary": "For a first trading colony, look for a low-hazard world near other markets. Check that it can produce and ship what you intend to sell.",
      "stats": [
        "First colony",
        "Planet survey",
        "Accessibility",
        "Export capacity"
      ],
      "tags": [
        "First colony",
        "Planet survey",
        "Accessibility",
        "Export capacity",
        "Choose what you want to sell",
        "Check trade access before settling",
        "A choice between two ore worlds",
        "When the cheaper site wins"
      ],
      "sections": [
        {
          "h": "Choose what you want to sell",
          "body": "<p>Take two promising worlds and write down the product you want from each. If you want to supply ore, check each world for its own deposits before planning a mine. A rich deposit elsewhere in the system is a reason to survey that planet too.</p><p>Use the free preliminary survey to compare hazards. Spend supplies on a <a href=\"/beginner-guides/exploration-basics/\">full survey</a> to check deposits and ruins. I’d eliminate a mining candidate that lacks the resource I came for, even if it has the lower hazard rating.</p>"
        },
        {
          "h": "Check trade access before settling",
          "body": "<p>Nearby markets help accessibility. Isolation, hostilities and pirate activity can reduce it. Your port also matters, so compare both sites with the same port plan. Treat any estimate before settlement as provisional.</p><p>For trade with other factions, each full 10 percentage points of positive accessibility supports one unit of each commodity in either direction. These are market units. The rule for trade within your own faction is different.</p>"
        },
        {
          "h": "A choice between two ore worlds",
          "body": "<p>Suppose both sites can produce seven market units of ore. Your goal is to export all seven to other factions. The numbers below are projected values after construction.</p><ul><li><strong>Outer moon.</strong> Hazard of 100% keeps upkeep lower. At 65% accessibility, however, only six full groups of ten fit. One of the seven units is above the external export limit.</li><li><strong>Inner planet.</strong> Hazard of 125% means higher upkeep for equivalent buildings. At 85% accessibility the limit is eight units, enough for all seven with one unit of capacity left over.</li></ul><p>I’d choose the inner planet for this particular target if I could afford its upkeep. The limit tells you what can move. It does not guarantee a buyer or a profit.</p>"
        },
        {
          "h": "When the cheaper site wins",
          "body": "<p>If the outer moon can reach <strong>70% accessibility</strong>, it also has room for seven units. That takes a five percentage point increase from 65%. Compare the cost of achieving that increase with the <a href=\"/colonies/hazard-rating/\">extra upkeep on the inner planet</a>. If your goal is only six units, the outer moon already clears that test.</p>"
        }
      ],
      "related": [
        {
          "label": "Load the colony fleet",
          "href": "/colonies/colony-setup-guide/"
        },
        {
          "label": "Compare hazard costs",
          "href": "/colonies/hazard-rating/"
        },
        {
          "label": "Plan a survey trip",
          "href": "/beginner-guides/exploration-basics/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. Illustrative worlds with identical output and no trade disruptions. The comparison concerns cross-faction capacity only.",
      "references": [
        {
          "label": "Colony accessibility, trade limits, upkeep and site selection",
          "url": "https://starsector.wiki.gg/wiki/Colony"
        },
        {
          "label": "What a survey reveals about hazards and resources",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        }
      ]
    },
    {
      "category": "colonies",
      "id": "hazard-rating",
      "title": "Hazard Rating and Monthly Colony Upkeep",
      "summary": "A 150% hazard rating makes 8,000 credits of base monthly upkeep cost 12,000 before other modifiers. Here’s how to compare two planets.",
      "stats": [
        "Monthly upkeep",
        "Hazard multiplier",
        "Growth",
        "Hazard pay"
      ],
      "tags": [
        "Monthly upkeep",
        "Hazard multiplier",
        "Growth",
        "Hazard pay",
        "Read the percentage as a multiplier",
        "What does a tougher planet cost?",
        "Why the actual bill can differ",
        "Check growth separately"
      ],
      "sections": [
        {
          "h": "Read the percentage as a multiplier",
          "body": "<p>Planetary conditions determine the hazard rating. You can see it on a preliminary survey. Take the number before the percent sign, divide it by 100 and multiply by the buildings’ monthly upkeep before hazard and other adjustments.</p><p>At 150% hazard, the multiplier is 1.5. The increase over the 100% baseline is <strong>50%</strong>. If you are starting with an expense that already includes hazard, applying 1.5 again would count it twice.</p>"
        },
        {
          "h": "What does a tougher planet cost?",
          "body": "<p>Suppose the same set of buildings at the same colony size costs 8,000 credits a month before modifiers. Each 25 percentage point change in hazard moves that bill by 2,000 credits.</p><ul><li><strong>75% hazard</strong> brings the bill down to 6,000 credits.</li><li><strong>100% hazard</strong> leaves it at 8,000.</li><li><strong>125% hazard</strong> raises it to 10,000.</li><li><strong>175% hazard</strong> raises it to 14,000.</li></ul><p>With 13,000 credits available each month for these buildings, the 125% site leaves 3,000 to spare. The 175% site runs 1,000 over budget. To match the cheaper site’s margin, the tougher world would have to earn or save another <strong>4,000 credits per month</strong> with everything else held equal.</p>"
        },
        {
          "h": "Why the actual bill can differ",
          "body": "<p>Use the same colony size for the comparison. Growing a colony increases building upkeep. A Beta or Alpha Core installed in a building can reduce that building’s upkeep, and meeting demand within your own faction can also cut costs. Check these factors before blaming the planet for a change in expenses.</p>"
        },
        {
          "h": "Check growth separately",
          "body": "<p>Hazard above 100% also slows population growth. Hazard pay can counter that growth penalty. Keep the buildings’ hazard multiplier in your monthly estimate even if you turn on hazard pay.</p><p>If the colony can cover upkeep but struggles to sell enough goods, check <a href=\"/colonies/best-colony-locations/\">accessibility and export capacity</a> next.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare two colony sites",
          "href": "/colonies/best-colony-locations/"
        },
        {
          "label": "Check settlement costs",
          "href": "/colonies/colony-setup-guide/"
        },
        {
          "label": "Preview hazards on survey",
          "href": "/beginner-guides/exploration-basics/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. The sample budget uses hypothetical building costs, fixed size and no other upkeep modifiers. It excludes hazard pay and other expenses.",
      "references": [
        {
          "label": "Colony hazard, building upkeep, growth and hazard pay",
          "url": "https://starsector.wiki.gg/wiki/Colony"
        },
        {
          "label": "Hazard preview during a preliminary survey",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        }
      ]
    },
    {
      "category": "colonies",
      "id": "industries",
      "title": "How Many Industries Can a Colony Support?",
      "summary": "A size 3 colony has one industry slot. Patrol HQ leaves it free, but upgrading to a Military Base uses a slot. Plan your next two builds together.",
      "stats": [
        "Size 3 · one slot",
        "Size 4 · two slots",
        "Size 5 · three slots",
        "Size 6 · four slots"
      ],
      "tags": [
        "Size 3 · one slot",
        "Size 4 · two slots",
        "Size 5 · three slots",
        "Size 6 · four slots",
        "Count industry slots before spending credits",
        "Can you keep Mining and add a Military Base?",
        "Check stability before choosing Commerce",
        "What if every slot is occupied?"
      ],
      "sections": [
        {
          "h": "Count industry slots before spending credits",
          "body": "<p>Subtract two from colony size to get the industry limit. Then subtract the industries already operating. Structures such as Patrol HQ use no industry slot, although they still cost credits each month. Commerce and Military Base count even if you built them for trade or defense.</p><p>When choosing your first export, check the full survey for deposits and compare <a href=\"/colonies/best-colony-locations/\">accessibility at each site</a>. High production alone cannot tell you how much you can export. Check <a href=\"/colonies/hazard-rating/\">hazard and upkeep</a> before committing to a building bill.</p>"
        },
        {
          "h": "Can you keep Mining and add a Military Base?",
          "body": "<p>Suppose a size 3 colony already has Mining and Patrol HQ. Mining fills the only industry slot. The headquarters can still send out two light patrols. Keep it while you wait for growth if you want to retain the mine.</p><p>At size 4, you have two slots in total. Upgrading Patrol HQ to Military Base uses the second and gives you larger patrols. Adding Commerce as well would take three slots. You can keep Mining and choose one of those projects now, then revisit the other at size 5.</p>"
        },
        {
          "h": "Check stability before choosing Commerce",
          "body": "<p>Commerce gives you an open market where normal tariffs apply. It also costs three stability. If you start at seven and nothing else changes, you drop to four. That puts you one point below five, where the stability penalty cuts income by 20%.</p><p>Starting at eight would leave five, avoiding that penalty. These figures isolate stability. Compare the full income and upkeep figures before deciding whether the extra market pays for itself.</p>"
        },
        {
          "h": "What if every slot is occupied?",
          "body": "<p>At size 6, four industries fill the normal limit. If your immediate goal is lower running costs, compare the upkeep on the buildings you already have. A <a href=\"/colonies/ai-cores/\">Beta core</a> can reduce one building’s upkeep without a new industry, though using it attracts faction attention.</p><p>For defense, check which fleet is approaching. Patrols can attack hostiles, but they can let a crisis fleet from a non-hostile faction pass. Review the <a href=\"/colonies/colony-threats/\">colony warning</a> before giving up a productive slot for stronger patrols.</p>"
        }
      ],
      "related": [
        {
          "label": "Estimate monthly upkeep",
          "href": "/colonies/hazard-rating/"
        },
        {
          "label": "Compare building cores",
          "href": "/colonies/ai-cores/"
        },
        {
          "label": "Identify the threat",
          "href": "/colonies/colony-threats/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. The mine and patrol sequence is an example. The Commerce comparison isolates the stability penalty.",
      "references": [
        {
          "label": "Industry slots and structures by colony size",
          "url": "https://starsector.wiki.gg/wiki/Colony#Buildings"
        },
        {
          "label": "Patrol HQ, upgrades and response to hostile fleets",
          "url": "https://starsector.wiki.gg/wiki/Colony#Fleets"
        },
        {
          "label": "Commerce and the colony market",
          "url": "https://starsector.wiki.gg/wiki/Colony#Resources"
        },
        {
          "label": "Stability modifiers and income penalties",
          "url": "https://starsector.wiki.gg/wiki/Colony#Stability"
        },
        {
          "label": "Building costs and core discounts",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        },
        {
          "label": "How trade capacity limits exports",
          "url": "https://starsector.wiki.gg/wiki/Colony#Accessibility"
        },
        {
          "label": "Deposits and full surveys",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        }
      ]
    },
    {
      "category": "colonies",
      "id": "ai-cores",
      "title": "Gamma, Beta or Alpha Core for a Colony?",
      "summary": "Start with the building’s problem. A Gamma core reduces demand, a Beta also cuts upkeep by 25%, and an Alpha adds a bonus specific to that building.",
      "stats": [
        "One core per building",
        "Gamma · lower demand",
        "Beta · lower upkeep too",
        "Alpha · building bonus"
      ],
      "tags": [
        "One core per building",
        "Gamma · lower demand",
        "Beta · lower upkeep too",
        "Alpha · building bonus",
        "How AI cores affect a shortage",
        "Where does a Beta core save more?",
        "Decide what the Alpha is for",
        "Check Luddic Path interest before installing"
      ],
      "sections": [
        {
          "h": "How AI cores affect a shortage",
          "body": "<p>Suppose an industry demands four units of one input and three of another. A Gamma core lowers those demands to three and two. If you already supply three and two, that closes both gaps. A Beta or Alpha gives the same demand reduction. Only one core fits in the building.</p><p>Check the other <a href=\"/colonies/industries/\">industries on the colony</a> before committing a Beta or Alpha here. If all you needed was that last unit of each input, a Gamma does the job.</p>"
        },
        {
          "h": "Where does a Beta core save more?",
          "body": "<p>Compare two monthly upkeep bills before core discounts. At 12,000 credits, a Beta saves 3,000 and leaves 9,000. At 4,000 credits it saves 1,000 and leaves 3,000. With only one Beta, the more expensive building saves you 2,000 more per month.</p><p>This comparison holds <a href=\"/colonies/hazard-rating/\">hazard</a> and other discounts fixed. Recheck the colony total after installation. Changing input demand can change the share supplied by your own faction, which affects upkeep across the colony.</p>"
        },
        {
          "h": "Decide what the Alpha is for",
          "body": "<p>An Alpha in a building keeps the demand and upkeep benefits and adds a special effect. For example, an Alpha in a Spaceport adds 20 percentage points of accessibility. Check whether trade capacity is limiting your exports before using it there.</p><p>Appointing an Alpha as colony administrator is a separate choice. It draws no salary and has Industrial Planning and Hypercognition. After it has governed for a while, removal can have consequences. Avoid treating that appointment as a short trial.</p>"
        },
        {
          "h": "Check Luddic Path interest before installing",
          "body": "<p>For building installations, a Gamma adds one point of Pather interest, a Beta adds two and an Alpha adds four. An Alpha administrator adds ten. All of these uses also attract Hegemony attention.</p><p>Suppose this colony has five points of Pather interest before you add a core to a building that has none. Gamma takes it to six. Beta takes it to seven, the usual threshold for a cell before you defeat the major Luddic Path attack. That threshold concerns local cells. For Hegemony inspections, check the separate <a href=\"/colonies/colony-threats/\">colony crisis warning</a>.</p>"
        }
      ],
      "related": [
        {
          "label": "Choose the next industry",
          "href": "/colonies/industries/"
        },
        {
          "label": "Check faction threats",
          "href": "/colonies/colony-threats/"
        },
        {
          "label": "Check operating costs",
          "href": "/colonies/hazard-rating/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. Colony buildings and administrators only. The input quantities, upkeep bills and starting interest are examples.",
      "references": [
        {
          "label": "Individual core bonuses and faction interest",
          "url": "https://starsector.wiki.gg/wiki/AI_core#Types"
        },
        {
          "label": "One installation per building and cumulative benefits",
          "url": "https://starsector.wiki.gg/wiki/Colony#AI_cores"
        },
        {
          "label": "Direct discount and the in-faction supply share",
          "url": "https://starsector.wiki.gg/wiki/Colony#Upkeep"
        },
        {
          "label": "Spaceport bonus and export capacity",
          "url": "https://starsector.wiki.gg/wiki/Colony#Accessibility"
        },
        {
          "label": "Administrator skills, salary and removal risk",
          "url": "https://starsector.wiki.gg/wiki/Colony#Administrator"
        },
        {
          "label": "Interest by source and cell thresholds",
          "url": "https://starsector.wiki.gg/wiki/Colony#Luddic_Path_cells"
        },
        {
          "label": "Hegemony inspection trigger",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        }
      ]
    },
    {
      "category": "colonies",
      "id": "colony-threats",
      "title": "Colony Threats and Crisis Warnings",
      "summary": "Check which warning you have. A lost convoy, a local pirate base, an active Pather cell and a faction crisis call for different responses.",
      "stats": [
        "Shipping Disruption · lost trade",
        "Pirate Activity · check the bar",
        "Active cell · −1 stability",
        "Crisis · identify the faction"
      ],
      "tags": [
        "Shipping Disruption · lost trade",
        "Pirate Activity · check the bar",
        "Active cell · −1 stability",
        "Crisis · identify the faction",
        "Shipping Disruption or Pirate Activity?",
        "Find out whether a Pather cell is active",
        "Read the faction warning before sending your fleet",
        "Did the warning name a territorial claim?"
      ],
      "sections": [
        {
          "h": "Shipping Disruption or Pirate Activity?",
          "body": "<p>If you see Shipping Disruption, check for a temporary loss of accessibility and shortages after a convoy was destroyed. Look at the colony resource stockpile. If it contains the missing goods, the “Use stockpiles during shortages” option can help cover the gap. It starts switched off.</p><p><a href=\"/factions/pirates/\">Pirate Activity</a> is another clue. A nearby base can lower both stability and accessibility. Check Intel for the base. If its location is unknown, visit the dockside bar on an affected colony. A grizzled spacer may tell you where it is for free.</p>"
        },
        {
          "h": "Find out whether a Pather cell is active",
          "body": "<p>A sleeper cell has no immediate effect. An active cell costs one stability and can attempt sabotage with supplies from a Luddic Path base. If stability was five, that one-point loss takes it to four and triggers a 20% income penalty from stability alone.</p><p>At the affected market’s dockside bar, look for a Pather who can identify the base system for 10,000 credits. Intercepting smugglers can interrupt supplies, but the base can send more. Review your <a href=\"/colonies/ai-cores/\">installed cores</a> and other sources of local interest as well.</p>"
        },
        {
          "h": "Read the faction warning before sending your fleet",
          "body": "<p>Watch for the faction selected at 500 crisis points. The next major milestone is 600. At 540 points you are 60 points from that mark. This is a progress gap, so use the event details for timing.</p><ul><li><strong>Hegemony.</strong> Check AI use and look for inspection fleets.</li><li><strong>Persean League.</strong> Check for a system blockade as your colonies grow.</li><li><strong><a href=\"/factions/tri-tachyon/\">Tri-Tachyon</a>.</strong> Check for mercenary raids and attacks on trade linked to competition in commodity markets.</li></ul><p>Local patrols may ignore crisis fleets from non-hostile factions. Before upgrading a <a href=\"/colonies/industries/\">Patrol HQ</a>, check who is actually approaching.</p>"
        },
        {
          "h": "Did the warning name a territorial claim?",
          "body": "<p>Another faction can send a territorial expedition if you settle in its claimed system. The <a href=\"/colonies/colony-setup-guide/\">founding screen</a> warns you about a claim. If you have yet to settle, compare an unclaimed system before committing your crew.</p><p>A commission with the claimant prevents these expeditions. They also stop at colony size 5. That protection applies to territorial expeditions only. Keep monitoring other faction crises and local activity.</p>"
        }
      ],
      "related": [
        {
          "label": "Review AI use",
          "href": "/colonies/ai-cores/"
        },
        {
          "label": "Compare patrol upgrades",
          "href": "/colonies/industries/"
        },
        {
          "label": "Check before settling",
          "href": "/colonies/colony-setup-guide/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "Normal campaign, version 0.98.5a. The stability and crisis readings are examples. No fixed attack date is assumed.",
      "references": [
        {
          "label": "Pirate bases, bar leads and shipping disruption",
          "url": "https://starsector.wiki.gg/wiki/Colony#Pirates"
        },
        {
          "label": "Resource stockpiles during shortages",
          "url": "https://starsector.wiki.gg/wiki/Colony#Resources"
        },
        {
          "label": "Cell states, supply routes and locating the base",
          "url": "https://starsector.wiki.gg/wiki/Colony#Luddic_Path_cells"
        },
        {
          "label": "Income effects of lost stability",
          "url": "https://starsector.wiki.gg/wiki/Colony#Stability"
        },
        {
          "label": "Progress milestones and faction responses",
          "url": "https://starsector.wiki.gg/wiki/Colony#Colony_crisis"
        },
        {
          "label": "Limits of patrol intervention",
          "url": "https://starsector.wiki.gg/wiki/Colony#Fleets"
        },
        {
          "label": "System claims, commissions and size limits",
          "url": "https://starsector.wiki.gg/wiki/Colony#Territorial_expeditions"
        }
      ]
    },
    {
      "category": "exploration",
      "id": "domain-era-ruins",
      "title": "Domain-era Ruins",
      "summary": "Spot orbital junk, price a full survey and check whether your fleet can work the ruins before spending your return supplies.",
      "stats": [
        "Free preliminary survey",
        "Full survey reveals ruins",
        "Salvage needs vary by site"
      ],
      "tags": [
        "Survey",
        "Space junk",
        "Salvaging",
        "Tech-Mining",
        "exploration",
        "Domain-era Ruins"
      ],
      "sections": [
        {
          "h": "Which planet gets your last survey?",
          "body": "<p>Look for junk orbiting an uninhabited world. The 0.98a exploration guide links denser junk to larger ruins. If two worlds cost the same to survey, I would check the busier orbit first. A blueprint or a colony item is a possible find, so leave room for an ordinary haul of metals and supplies too.</p><p>In 0.98.5a, approach the planet and select <strong>Perform a survey</strong>. The free preliminary report gives the hazard rating and the full survey requirements. A missing ruins entry at this stage tells you nothing. Complete the full survey to reveal any ruins and open the option to explore them.</p>"
        },
        {
          "h": "Set a supply ceiling before committing",
          "body": "<p>Suppose you carry 95 supplies and want to keep 60 for the trip home. That leaves 35 for surveying. A quote of 40 would leave 55, five short of your reserve. A quote of 30 leaves 65, so you have five to spare. These are example quotes. Set your own reserve and account for travel between stops.</p><p>The full survey consumes supplies. Crew and heavy machinery must be available, but the survey itself leaves them intact. Check the salvage requirements separately once you know the size of the ruins.</p>"
        },
        {
          "h": "Can your fleet work the site?",
          "body": "<p>Use these 0.98a figures as targets for effective salvage. Check the interaction screen if playing a later build.</p>",
          "list": [
            "Scattered ruins need 100 crew and 30 heavy machinery for full staffing.",
            "Widespread ruins need 170 crew and 60 heavy machinery.",
            "Extensive ruins need 230 crew and 80 heavy machinery.",
            "Vast ruins need 300 crew and 100 heavy machinery."
          ]
        },
        {
          "h": "When to come back with more machinery",
          "body": "<p>With 250 crew and 65 heavy machinery you meet both Widespread targets. At Extensive ruins you have 20 crew to spare but lack 15 machinery. If you want bulk cargo, consider returning with that extra machinery. If you want a rare blueprint, the 0.98a salvage rules give you less reason to delay. Higher salvage effectiveness improves common drops without improving rare drops.</p>"
        },
        {
          "h": "What changes if you settle here?",
          "body": "<p>In 0.98a a colony with ruins can build Tech-Mining. Its monthly finds appear in Intel and go to your designated production point. Check that destination before flying back to the ruins to collect them. As the site depletes, review the industry description before you commit to another month of upkeep.</p>"
        }
      ],
      "related": [
        {
          "label": "Salvaging",
          "href": "/exploration/salvaging/"
        },
        {
          "label": "Research stations",
          "href": "/exploration/research-stations/"
        },
        {
          "label": "Colony industries",
          "href": "/colonies/industries/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "references": [
        {
          "label": "Orbital junk and possible finds (0.98a)",
          "url": "https://starsector.wiki.gg/wiki/Exploration"
        },
        {
          "label": "Preliminary and full surveys (0.98.5a)",
          "url": "https://starsector.wiki.gg/wiki/Survey"
        },
        {
          "label": "Crew, machinery and salvage effectiveness (0.98a)",
          "url": "https://starsector.wiki.gg/wiki/Salvaging"
        },
        {
          "label": "Colony finds and depletion (0.98a)",
          "url": "https://starsector.wiki.gg/wiki/Tech-Mining"
        }
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Unmodded Starsector. Survey steps use 0.98.5a. Orbital clues, loot, salvage targets and Tech-Mining use 0.98a."
    },
    {
      "category": "exploration",
      "id": "research-stations",
      "title": "Research Stations",
      "summary": "Search the giant planets as well as the central star. After looting a station, check the debris field before setting course home.",
      "stats": [
        "Black holes and neutron stars",
        "100 crew and 30 heavy machinery",
        "Second salvage opportunity"
      ],
      "tags": [
        "Black holes and neutron stars",
        "100 crew and 30 heavy machinery",
        "Second salvage opportunity",
        "Search from the center outward",
        "Check the return trip before committing",
        "Look twice for blueprints"
      ],
      "sections": [
        {
          "h": "Search from the center outward",
          "body": "<p>Research stations often orbit black holes or neutron stars. Check those orbits first, then sweep the system's gas and ice giants. Stations can also turn up in asteroid belts or open space, including in other kinds of systems. An empty central orbit is a reason to widen your search if supplies allow.</p>"
        },
        {
          "h": "Check the return trip before committing",
          "body": "<p>The salvage reference lists 100 crew and 30 units of heavy machinery for effective station recovery. With 110 crew and 24 machinery you are six machinery short. Treat that as a warning about recovery efficiency. Check the surroundings for patrols before bringing a vulnerable fleet close.</p>"
        },
        {
          "h": "Look twice for blueprints",
          "body": "<p>Check the station haul for blueprints, hullmod specifications and AI cores. Colony items are also possible but rare. Set aside the fuel and supplies you need for the way back.</p><p>Exploring the station leaves an unstable debris field with a similar loot pool. Scavenge that field if the area is safe. Even if the first haul was mostly commodities, the field is another opportunity to find rare equipment.</p>"
        }
      ],
      "related": [
        {
          "label": "Salvaging",
          "href": "/exploration/salvaging/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Research Station",
          "url": "https://starsector.wiki.gg/wiki/Research_Station"
        },
        {
          "label": "Starsector Wiki — Salvaging",
          "url": "https://starsector.wiki.gg/wiki/Salvaging"
        }
      ]
    },
    {
      "category": "exploration",
      "id": "warning-beacons",
      "title": "Warning Beacons",
      "summary": "Count the pings before entering a system. They describe the scale of the Remnant presence, so a fleet prepared to survey a planet may still be poorly equipped to reach it.",
      "stats": [
        "One ping for low danger",
        "Two for medium",
        "Three for high"
      ],
      "tags": [
        "One ping for low danger",
        "Two for medium",
        "Three for high",
        "One ping on a survey route",
        "Two pings and a station question",
        "Three pings before a long return trip"
      ],
      "sections": [
        {
          "h": "One ping on a survey route",
          "body": "<p>Low danger usually means a few small fleets of frigates. Check what you brought besides transports. A lone survey ship has little margin for error even at the lowest rating. Keep the jump point on the return route in view while you inspect nearby targets.</p>"
        },
        {
          "h": "Two pings and a station question",
          "body": "<p>Medium systems can have cruisers as well as frigates and destroyers. A damaged battlestation may be present. If the objective is a single survey, compare the approach to the nearest exit before chasing a patrol. A station can produce new fleets. Beating the group in sight may only open a temporary path.</p>"
        },
        {
          "h": "Three pings before a long return trip",
          "body": "<p>Expect a working battlestation and large fleets with capital support. Remnant fleets here can pursue you on sight. If your holds are already full of equipment you want to keep, mark the system and return after unloading. For a dedicated combat trip, reserve resources for several contacts instead of judging the system by the first patrol.</p>"
        }
      ],
      "related": [
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        },
        {
          "label": "Battle Positioning",
          "href": "/combat/battle-positioning/"
        },
        {
          "label": "Hyperspace",
          "href": "/maps-sector/hyperspace/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded 0.98a warning beacon reference. Includes Remnant system spoilers. Threat ratings describe the system, not the outcome of a fight.",
      "references": [
        {
          "label": "Starsector Wiki — Warning Beacon",
          "url": "https://starsector.wiki.gg/wiki/Warning_Beacon"
        }
      ]
    },
    {
      "category": "exploration",
      "id": "hyperspace-storms",
      "title": "Hyperspace Storms",
      "summary": "If a dark cloud ahead starts to brighten, decide whether you can afford a hit before entering. A damaged fleet can lose more in repairs than it saves in travel time.",
      "stats": [
        "Brightening precedes lightning",
        "Strikes can displace the fleet",
        "Watch combat readiness"
      ],
      "tags": [
        "Brightening precedes lightning",
        "Strikes can displace the fleet",
        "Watch combat readiness",
        "Read the cloud before plotting a detour",
        "Choose a crossing for this cargo",
        "Check the cost after the strike"
      ],
      "sections": [
        {
          "h": "Read the cloud before plotting a detour",
          "body": "<p>Dark deep hyperspace lowers your sensor profile and can slow a fleet. A cloud that brightens and then flashes with lightning has a different risk. Storm strikes can hit a random ship’s hull, armor and combat readiness, then throw the whole fleet off course. Larger fleets take heavier hits.</p>"
        },
        {
          "h": "Choose a crossing for this cargo",
          "body": "<p>If you are carrying survey equipment home with little repair stock, aim around the active patch. If a faster crossing is worth the risk, turn off Sustained Burn before maneuvering. The higher top speed comes with poorer acceleration.</p><p>For a deliberate ride, align the travel direction through the center of the storm. An off-center strike can send you sideways. Watch the new heading after each displacement. A ship that has lost too much readiness can leave Emergency Burn unavailable when you need to correct course.</p>"
        },
        {
          "h": "Check the cost after the strike",
          "body": "<p>Pause and compare readiness, supplies and the distance to the next market. If you still plan to fight at the destination, leave time to recover. Solar Shielding reduces the readiness impact of storms on a fitted ship. That protection is no reason to count on a straight crossing.</p>"
        }
      ],
      "related": [
        {
          "label": "Hyperspace",
          "href": "/maps-sector/hyperspace/"
        },
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        },
        {
          "label": "Logistics Hullmods",
          "href": "/hullmods/logistics-hullmods/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Hyperspace",
          "url": "https://starsector.wiki.gg/wiki/Hyperspace"
        },
        {
          "label": "Starsector Wiki — Solar Shielding",
          "url": "https://starsector.wiki.gg/wiki/Solar_Shielding"
        },
        {
          "label": "Starsector Wiki — Sustained Burn",
          "url": "https://starsector.wiki.gg/wiki/Sustained_Burn"
        }
      ]
    },
    {
      "category": "exploration",
      "id": "salvaging",
      "title": "Salvaging",
      "summary": "Match your crew and heavy machinery to the largest target on the route. A fleet equipped for a fresh battle site can still be short at a derelict mothership.",
      "stats": [
        "Fresh debris needs 30 crew and 10 machinery for full effect",
        "Survey ship needs 170 and 60",
        "Mothership needs 300 and 100"
      ],
      "tags": [
        "Fresh debris needs 30 crew and 10 machinery for full effect",
        "Survey ship needs 170 and 60",
        "Mothership needs 300 and 100",
        "Read the target before using Scavenge",
        "Calculate the shortfall on the next leg",
        "Separate routine returns from rare finds"
      ],
      "sections": [
        {
          "h": "Read the target before using Scavenge",
          "body": "<p>A derelict ship and fresh debris from combat each list 30 crew and 10 heavy machinery for effective recovery. A stable field generated with the sector can call for as many as 150 crew and 50 machinery. Check which kind you have before judging the result.</p>"
        },
        {
          "h": "Calculate the shortfall on the next leg",
          "body": "<p>Imagine a fleet with 180 crew and 65 heavy machinery. It clears the listed 170 and 60 for a Domain-era survey ship. A derelict mothership needs 300 and 100 for full effect. That leaves you short by 120 crew and 35 machinery there. Compare each stop against your current roster and cargo.</p>"
        },
        {
          "h": "Separate routine returns from rare finds",
          "body": "<p>Higher salvaging effectiveness improves common returns such as supplies and weapons. It does not raise the rare loot drop rate. If you want blueprints, check the debris left after a research station or survey ship. That new field can draw from a similar pool.</p><p>After a large fight in system space, look for fresh debris. A battle in hyperspace cannot generate that field, so do not spend time circling for one there.</p>"
        }
      ],
      "related": [
        {
          "label": "Research Stations",
          "href": "/exploration/research-stations/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Salvaging",
          "url": "https://starsector.wiki.gg/wiki/Salvaging"
        },
        {
          "label": "Starsector Wiki — Research Station",
          "url": "https://starsector.wiki.gg/wiki/Research_Station"
        }
      ]
    },
    {
      "category": "fleet-building",
      "id": "early-game-fleets",
      "title": "Early Fleets · When to Buy a Freighter",
      "summary": "Use the freighter calculator to see how many trips recover the cost of a new ship. Compare profit per day, cargo space and the lowest sale that breaks even.",
      "stats": [
        "Cargo room",
        "Fuel per LY",
        "Supplies per day"
      ],
      "tags": [
        "early game fleet",
        "fleet composition",
        "freighter",
        "escort",
        "tanker",
        "trade profit",
        "cargo capacity",
        "break even",
        "freighter calculator",
        "ship payback",
        "sale price",
        "payback"
      ],
      "sections": [
        {
          "h": "Choose the next ship by the job it solves",
          "body": "<p>Start with the ships you already have. Pick a job you want to repeat, then record why you turned back or left money behind. Buy a freighter only if you can fill the extra space with cargo worth carrying. If your last run ended with empty holds, try another buyer or a smaller purchase first.</p>",
          "list": [
            "Cargo left at port — Pack supplies and equipment first. Compare the space left with the space your proposed cargo needs.",
            "Too little fuel capacity — Check the fuel target against maximum fuel. If the tank fits the target but is half empty, price a refill before a tanker.",
            "Losing fights — Decide whether you need an escort or can avoid that fight. Check the cost of repairs and recovery after a similar encounter before setting a budget."
          ]
        },
        {
          "h": "Measure the extra carrying room",
          "body": "<p>Suppose your planned cargo takes 100 space and you have 80 free after loading for the round trip. You need another 20. A second fleet configuration with 110 free solves that problem and leaves 10 spare. Compare free space after packing each fleet separately. Extra supplies can change the answer.</p><p>Check the <a href=\"/beginner-guides/supply-fuel-basics/#fleet-planner\">round-trip fuel and supply planner</a> twice. For a hypothetical 20 light-years (LY) over 10 days, the current fleet at 3 fuel per LY and 2 supplies per day uses 60 fuel and 20 supplies. With the freighter at 4 fuel per LY and 2.5 supplies per day, budget 80 fuel and 25 supplies. This distance estimate excludes jump and ability costs. Keep a separate reserve for each fleet. Do not count it as spent if you bring it home.</p>"
        },
        {
          "h": "Test the freighter against your current fleet",
          "body": "<p>In this example, replacing fuel costs 20 credits per unit and replacing supplies costs 100. The extra 20 fuel and 5 supplies cost 900 credits together. If you also expect 300 more in other expenses, the extra cargo must earn more than 1,200 after its purchase price to improve the trip.</p><p>Put these illustrative totals into the <a href=\"/beginner-guides/supply-fuel-basics/#trade-plan\">trade profit calculator</a>. Both routes use the same ports. Include fees in the sale and purchase amounts.</p>",
          "list": [
            "A · Current fleet — Buy for 8,000 and sell for 14,000. Enter 1,200 fuel cost, 2,000 supply cost, 800 other costs and 10 days. Net profit is 2,000 credits.",
            "B · Add the freighter — Buy for 10,000 and sell for 18,000. Enter 1,600 fuel cost, 2,500 supply cost, 1,100 other costs and 10 days. Net profit is 2,800 credits."
          ]
        },
        {
          "h": "How many trips until it pays for itself?",
          "body": "<p>The freighter earns an extra 800 credits per trip. If buying and fitting it costs 6,000, seven trips recover only 5,600. Eight recover 6,400. I would wait if I expected the opportunity to last only three trips. This calculation assumes identical prices and costs each time, no resale value and enough starting cash to pay for the ship and the larger load.</p><p>Test the delay that would erase the advantage. A earns 200 credits per day. At an unchanged net of 2,800, B matches that rate at 14 days. If the delay adds supply costs, B falls behind sooner. Enter the longer duration and revise the expenses together. Skip the purchase if you cannot cover the return leg after paying for the cargo.</p>"
        },
        {
          "h": "What if the buyer cuts the price?",
          "body": "<p>Suppose you can make exactly eight runs before the contract ends. Keep the smaller fleet’s sale at 14,000 credits. Only the extra cargo on B faces a price cut. To recover 6,000 in eight runs, B must beat A by at least 750 per trip. That means a net of 2,750.</p><p>B spends 10,000 on the goods and 5,200 on the trip. Add the required 2,750 and you get a <strong>minimum sale of 17,950 credits</strong> after fees. At that price the two choices tie after eight trips. At 18,000, buying the ship puts you ahead by only 400 in total.</p><p>Try 17,900 for B’s sales in the freighter calculator above. It still earns 2,700 a trip, but its 700 advantage recovers just 5,600 over eight runs. Keeping A leaves you 400 credits richer. If the price also changes for A, update both sales before deciding.</p>"
        }
      ],
      "related": [
        {
          "label": "Logistics ships",
          "href": "/ships/logistics-ships/"
        },
        {
          "label": "Starting ships",
          "href": "/beginner-guides/best-starting-ships/"
        },
        {
          "label": "Fuel and supply calculator",
          "href": "/beginner-guides/supply-fuel-basics/"
        },
        {
          "label": "Choose a combat escort group",
          "href": "/fleet-building/mid-game-fleets/"
        }
      ],
      "sources": [
        "officialSite"
      ],
      "lastUpdated": "2026-12-31",
      "scope": "Campaign planning with player-entered rates. Units and capacity checks use the 0.98a-RC7 API mirror. Prices, fleets and trip lengths are fictional.",
      "references": [
        {
          "label": "Cargo, fuel capacity and free space",
          "url": "https://github.com/jaghaimo/starsector-api/blob/0.98a-RC7/src/com/fs/starfarer/api/campaign/CargoAPI.java#L126-L161"
        },
        {
          "label": "Fleet rates, repair and recovery costs",
          "url": "https://github.com/jaghaimo/starsector-api/blob/0.98a-RC7/src/com/fs/starfarer/api/fleet/FleetLogisticsAPI.java#L6-L43"
        },
        {
          "label": "Fuel uses beyond distance traveled",
          "url": "https://starsector.wiki.gg/wiki/Fuel"
        }
      ]
    },
    {
      "category": "fleet-building",
      "id": "mid-game-fleets",
      "title": "Midgame Fleets · Second Eagle or Heron?",
      "summary": "Start with one Eagle and two Hammerheads for 40 deployment points. Choose the fourth ship by the fight you lose and the fuel you need to bring home.",
      "stats": [
        "Eagle for sustained pressure",
        "Two Hammerheads to cover the sides",
        "Heron for a three-wing strike option"
      ],
      "tags": [
        "mid game fleet",
        "midgame fleet",
        "Eagle cruiser",
        "Hammerhead destroyer",
        "Heron carrier",
        "fuel reserve",
        "deployment points",
        "Medium Escort"
      ],
      "sections": [
        {
          "h": "Give the cruiser the first officer",
          "body": "<p>Fit the Eagle’s medium ballistic and energy mounts so the main guns can work at similar ranges. Start with a Steady captain. The Eagle’s base combat speed is 60. A Hammerhead’s is 90, so keep one destroyer close enough to guard the flank while the other moves to intercept. If both rush ahead, try Medium Escort on the cruiser to request a destroyer or up to two frigates.</p>"
        },
        {
          "h": "Choose between another Eagle and a Heron",
          "body": "<p>Either addition costs 20 deployment points (DP). If the first cruiser is surrounded before its support arrives, try a second cruiser to widen the line. If enemies back away with high flux, try the Heron instead. Its three fighter bays and Targeting Feed give you a way to send a strike without dragging both destroyers forward.</p>"
        },
        {
          "h": "Budget for the return flight",
          "body": "<p>At stock values, an Eagle and a Heron each cost 20 deployment points, use 20 supplies per month and burn 3 fuel per light-year. Each Hammerhead costs 10 points, 10 supplies per month and 2 fuel per light-year. Either four-ship group totals <strong>60 DP, 60 supplies per month and 10 fuel per light-year</strong>. The slowest hulls have burn 8.</p><p>Tank capacity breaks the tie. An Eagle carries 100 fuel, a Hammerhead 60 and a Heron 60. Suppose you leave with full tanks for 20 light-years of hyperspace travel, with no refuelling. You want 90 units left before paying for jumps, abilities or a detour. Count only these combat ships.</p>",
          "list": [
            "Three ships · The original group holds 220. At 7 per light-year it spends 140 and keeps 80, ten short of your target.",
            "Add the Heron · Capacity rises to 280, but the trip now uses 200. The carrier brings exactly the 60 extra fuel it consumes on this route. You still have 80 left.",
            "Add another Eagle · With 320 capacity and the same 200 travel cost, you keep 120. That clears the target by 30."
          ]
        },
        {
          "h": "How far can the carrier group go?",
          "body": "<p>With the same 90-unit reserve, the Heron group can spend 280 minus 90, or 190 fuel. At 10 per light-year that covers <strong>19 light-years in total</strong>. A nine-light-year outbound leg leaves ten for the return. If the return takes eleven, shorten the route, arrange a refill or take the second Eagle.</p><p>Use the <a href=\"/beginner-guides/supply-fuel-basics/#fleet-planner\">round-trip planner</a> with your actual fleet rates. Include the fuel needs of freighters and tankers, check the route display and set aside supplies for repairs and readiness recovery. If those costs put the return beyond your budget, reconsider the fourth ship or the mission.</p>"
        }
      ],
      "related": [
        {
          "label": "Cruisers",
          "href": "/ships/cruisers/"
        },
        {
          "label": "Carriers",
          "href": "/ships/carriers/"
        },
        {
          "label": "Check a freighter purchase",
          "href": "/fleet-building/early-game-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-30",
      "scope": "Stock 0.98.5a hulls. Combat and campaign references cover base mechanics. Sample travel budgets exclude modifiers, jumps and abilities.",
      "references": [
        {
          "label": "Starsector Wiki — Eagle",
          "url": "https://starsector.wiki.gg/wiki/Eagle"
        },
        {
          "label": "Starsector Wiki — Hammerhead",
          "url": "https://starsector.wiki.gg/wiki/Hammerhead"
        },
        {
          "label": "Starsector Wiki — Heron",
          "url": "https://starsector.wiki.gg/wiki/Heron"
        },
        {
          "label": "Starsector Wiki — Officer",
          "url": "https://starsector.wiki.gg/wiki/Officer"
        },
        {
          "label": "Starsector Wiki — Combat Screen",
          "url": "https://starsector.wiki.gg/wiki/Combat_Screen"
        },
        {
          "label": "Starsector Wiki — Campaign guide",
          "url": "https://starsector.wiki.gg/wiki/Campaign_guide"
        },
        {
          "label": "Starsector Wiki — Campaign Screen",
          "url": "https://starsector.wiki.gg/wiki/Campaign_Screen"
        },
        {
          "label": "Starsector Wiki — Fuel",
          "url": "https://starsector.wiki.gg/wiki/Fuel"
        },
        {
          "label": "Starsector Wiki — Supplies",
          "url": "https://starsector.wiki.gg/wiki/Supplies"
        }
      ]
    },
    {
      "category": "fleet-building",
      "id": "endgame-fleets",
      "title": "Endgame Fleets",
      "summary": "Plan an opening group that works at the low end of your deployment allowance. Keep a second option for the next engagement, especially in a high-danger Remnant system.",
      "stats": [
        "Build around one capital’s weakness.",
        "Check the actual deployment limit before adding reinforcements.",
        "Leave enough fuel and readiness to return for a colony crisis."
      ],
      "tags": [
        "Build around one capital’s weakness.",
        "Check the actual deployment limit before adding reinforcements.",
        "Leave enough fuel and readiness to return for a colony crisis.",
        "Build a 160-point opening",
        "Decide who gets an elite captain",
        "Budget for the encounter after this one",
        "Know when to turn home"
      ],
      "sections": [
        {
          "h": "Build a 160-point opening",
          "body": "<p>At a standard 400-point battle size, a 40% share gives 160 deployment points (DP). One example is a Paragon at 60, an Onslaught at 40, two Eagles at 20 each and two Hammerheads at 10 each. If you want a three-bay Heron instead, trade one Eagle for it at the same cost.</p><p>The Paragon can absorb pressure with Fortress Shield but cannot start a new volley while it is active. The Onslaught needs cover at the rear. Keep an escort available when the line turns.</p>"
        },
        {
          "h": "Decide who gets an elite captain",
          "body": "<p>Compare officer quality on the ships you intend to deploy. On a shield-heavy anchor, elite Field Modulation permits some hard flux dissipation behind ordinary raised shields. On a capital struggling to turn, elite Impact Mitigation improves maneuverability. Officer quality and numbers also affect the initial DP split. In battles offering neutral objectives, capture them to open reinforcement space. Station fights lack those objectives.</p>"
        },
        {
          "h": "Budget for the encounter after this one",
          "body": "<p>A high-danger Remnant beacon signals large automated fleets with capital support. Before committing a second time, inspect readiness on the hulls that fought first. Deployment itself uses readiness, and restoring it consumes supplies. A fresh replacement may be more useful than a damaged capital.</p>"
        },
        {
          "h": "Know when to turn home",
          "body": "<p>Check Colony Crises in Intel before taking a distant fight. A major attack can involve several fleets. Identify the main force and check the return route while your strongest ships are still available. If you expect to fight at the station, plan a defense that can deploy without capturing objectives.</p>"
        }
      ],
      "related": [
        {
          "label": "Capital Ships",
          "href": "/ships/capital-ships/"
        },
        {
          "label": "Warning Beacons",
          "href": "/exploration/warning-beacons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Stock 0.98.5a hull costs with standard 0.98a deployment and skill rules, no DP reductions. Example for ordinary field battles.",
      "references": [
        {
          "label": "Starsector Wiki — Combat Screen",
          "url": "https://starsector.wiki.gg/wiki/Combat_Screen"
        },
        {
          "label": "Starsector Wiki — Paragon",
          "url": "https://starsector.wiki.gg/wiki/Paragon"
        },
        {
          "label": "Starsector Wiki — Onslaught",
          "url": "https://starsector.wiki.gg/wiki/Onslaught"
        },
        {
          "label": "Starsector Wiki — Eagle",
          "url": "https://starsector.wiki.gg/wiki/Eagle"
        },
        {
          "label": "Starsector Wiki — Hammerhead",
          "url": "https://starsector.wiki.gg/wiki/Hammerhead"
        },
        {
          "label": "Starsector Wiki — Heron",
          "url": "https://starsector.wiki.gg/wiki/Heron"
        },
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        },
        {
          "label": "Starsector Wiki — Remnants",
          "url": "https://starsector.wiki.gg/wiki/Remnants"
        },
        {
          "label": "Starsector Wiki — Combat Readiness",
          "url": "https://starsector.wiki.gg/wiki/Combat_Readiness"
        },
        {
          "label": "Starsector Wiki — Colony Crises",
          "url": "https://starsector.wiki.gg/wiki/Colony_Crises"
        },
        {
          "label": "Starsector Wiki — Campaign Screen",
          "url": "https://starsector.wiki.gg/wiki/Campaign_Screen"
        }
      ]
    },
    {
      "category": "fleet-building",
      "id": "exploration-fleets",
      "title": "Exploration Fleets",
      "summary": "Build an exploration fleet around the first thing that would force you home. Empty fuel tanks, full cargo holds and expensive surveys each call for a different change.",
      "stats": [
        "Dram for fuel",
        "Buffalo for cargo",
        "Survey budget separate from travel"
      ],
      "tags": [
        "Dram for fuel",
        "Buffalo for cargo",
        "Survey budget separate from travel",
        "Run a range check before hiring another escort",
        "Compare survey kits",
        "Keep a return load"
      ],
      "sections": [
        {
          "h": "Run a range check before hiring another escort",
          "body": "<p>Read fleet fuel use and press F1 over the fuel display to see the cost of each ship. A Dram or Phaeton adds tanker capacity. A Buffalo or Colossus gives cargo space. If fuel is the problem, filling a freighter with equipment for the next expedition will not extend this one.</p><p>For a short scouting trip I would start with a tanker, a freighter and enough combat ships to protect them. Recheck consumption after the last ship joins. A fleet bound for a high-danger beacon needs a different combat plan from one charting quiet systems.</p>"
        },
        {
          "h": "Compare survey kits",
          "body": "<p>A full survey consumes supplies and requires enough crew and machinery on hand. Makeshift Equipment halves those requirements. Surveying Equipment on ships reduces machinery and supply costs after that skill, with a floor of five for each.</p><p>Suppose a normal survey starts at 100 crew, 40 machinery and 60 supplies. With the skill alone the figures become 50, 20 and 30. With another 10 points of reduction from the hullmod the figures are 50, 10 and 20. The hullmod does not fill a crew shortage.</p>"
        },
        {
          "h": "Keep a return load",
          "body": "<p>Before committing to one last survey, remove its quoted supplies from your current stock on paper. Then compare the remainder with the maintenance and repair allowance for the trip back. Leave space for valuable finds and avoid counting fuel you hope to salvage as part of the return reserve.</p>"
        }
      ],
      "related": [
        {
          "label": "Hyperspace",
          "href": "/maps-sector/hyperspace/"
        },
        {
          "label": "Resource Worlds",
          "href": "/maps-sector/resource-worlds/"
        },
        {
          "label": "Warning Beacons",
          "href": "/exploration/warning-beacons/"
        },
        {
          "label": "Logistics Hullmods",
          "href": "/hullmods/logistics-hullmods/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Normal campaign. Survey rules follow the 0.98.5a reference. Hullmod and ship examples use 0.98a documentation.",
      "references": [
        {
          "label": "Starsector Wiki — Exploration",
          "url": "https://starsector.wiki.gg/wiki/Exploration"
        },
        {
          "label": "Starsector Wiki — Hyperspace",
          "url": "https://starsector.wiki.gg/wiki/Hyperspace"
        },
        {
          "label": "Starsector Wiki — Surveying",
          "url": "https://starsector.wiki.gg/wiki/Surveying"
        },
        {
          "label": "Starsector Wiki — Surveying Equipment",
          "url": "https://starsector.wiki.gg/wiki/Surveying_Equipment"
        },
        {
          "label": "Starsector Wiki — Warning Beacon",
          "url": "https://starsector.wiki.gg/wiki/Warning_Beacon"
        }
      ]
    },
    {
      "category": "fleet-building",
      "id": "carrier-fleets",
      "title": "Carrier Fleets",
      "summary": "Before adding another carrier, watch one attack from launch to recovery. An exposed flight deck, a depleted wing and an expensive loadout call for different changes.",
      "stats": [
        "Two bays per Condor",
        "Check wing cost separately",
        "Regroup before the next attack"
      ],
      "tags": [
        "Two bays per Condor",
        "Check wing cost separately",
        "Regroup before the next attack",
        "Count the ships holding the line",
        "Price a change one deck at a time",
        "Tell a lost wing from a slow turnaround"
      ],
      "sections": [
        {
          "h": "Count the ships holding the line",
          "body": "<p>Imagine deploying two Condors behind a cruiser. You have four fighter bays, yet only one hull in that group you intend to keep in gun range. If enemies keep coming around both sides of the cruiser, try spending the next deployment on a flank guard.</p><p>A dedicated carrier such as the Condor normally tries to stay outside enemy gun range under AI control. A battle carrier can close to fight with its own weapons. Check which behavior your formation depends on before assigning the front rank.</p>"
        },
        {
          "h": "Price a change one deck at a time",
          "body": "<p>On a two-bay Condor, two Broadsword heavy fighter wings cost 16 ordnance points. Replace one with a Dagger bomber wing and the bill becomes 26. You need ten more points on that ship. Making the change on both Condors takes another ten on the second hull.</p><p>Try the mixed loadout on just one hull first. Watch whether the bombers reach the intended target and return. If you cannot spare the points without losing a fitting you rely on, keep the second ship as it was.</p>"
        },
        {
          "h": "Tell a lost wing from a slow turnaround",
          "body": "<p>Spent bombers heading home to rearm count against the replacement rate even when they survive the strike. Look for returning craft before blaming losses. If the wings keep arriving piecemeal, give them a break between attacks.</p><p>When personally flying the carrier, use Z under the default bindings to switch to Regroup. The wings return and the replacement rate declines more slowly while depleted. Watch for a fuller complement, pick a target and switch back to Engage. If a flank is collapsing, secure the carrier first.</p>"
        }
      ],
      "related": [
        {
          "label": "Carriers",
          "href": "/ships/carriers/"
        },
        {
          "label": "Battle Positioning",
          "href": "/combat/battle-positioning/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded fleets using 0.98a wing costs and fighter behavior. The Condor bay count is also documented for 0.98.5a. Check the refit screen if your version differs.",
      "references": [
        {
          "label": "Starsector Wiki — Fighter",
          "url": "https://starsector.wiki.gg/wiki/Fighter"
        },
        {
          "label": "Starsector Wiki — Condor",
          "url": "https://starsector.wiki.gg/wiki/Condor"
        },
        {
          "label": "Starsector Wiki — Broadsword",
          "url": "https://starsector.wiki.gg/wiki/Broadsword"
        },
        {
          "label": "Starsector Wiki — Dagger",
          "url": "https://starsector.wiki.gg/wiki/Dagger"
        }
      ]
    },
    {
      "category": "fleet-building",
      "id": "phase-fleets",
      "title": "Phase Fleets",
      "summary": "Plan the exit before sending a phase ship through the opposing line. Use the rest of the fleet to keep an enemy facing forward while the phase ship finds an open firing angle.",
      "stats": [
        "Cloaked ships cannot fire",
        "Hard flux slows the approach",
        "Clear space before emerging"
      ],
      "tags": [
        "Cloaked ships cannot fire",
        "Hard flux slows the approach",
        "Clear space before emerging",
        "Give the phase ship a short approach",
        "Use a brief firing window",
        "Rotate attackers when the exit gets slow"
      ],
      "sections": [
        {
          "h": "Give the phase ship a short approach",
          "body": "<p>Start with one ship that can hold an enemy’s attention and one phase ship off to the side. Wait until the opponent is committed before moving in. Phase cloak lets you cross through a ship in normal space, but you need an empty position to return to normal space. Aim beyond the target’s outline.</p>"
        },
        {
          "h": "Use a brief firing window",
          "body": "<p>You cannot fire while phased. Emerge where the target has few weapons pointing at you, deliver a burst and move away before the enemy can turn. Accelerated time while cloaked helps long weapon cooldowns pass. It also makes prolonged phase use costly in combat readiness.</p>"
        },
        {
          "h": "Rotate attackers when the exit gets slow",
          "body": "<p>Cloaking generates hard flux and the speed advantage falls as hard flux rises. A return trip through the same gap may take longer than the approach. If your attacker is already struggling to clear the target, send the next ship from a different angle instead of ordering both into the gap.</p><p>Let the first ship recover in normal space behind your line. If the opposing formation leaves no safe place to emerge, keep the flanker outside and let the main group draw a ship out first.</p>"
        }
      ],
      "related": [
        {
          "label": "Phase Ships",
          "href": "/ships/phase-ships/"
        },
        {
          "label": "Battle Positioning",
          "href": "/combat/battle-positioning/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded campaign. Phase mechanics follow the 0.98.5a reference. Fleet roles are a suggested exercise based on the 0.98a combat guide.",
      "references": [
        {
          "label": "Starsector Wiki — Phase Cloak",
          "url": "https://starsector.wiki.gg/wiki/Phase_Cloak"
        },
        {
          "label": "Starsector Wiki — Combat guide",
          "url": "https://starsector.wiki.gg/wiki/Combat_guide"
        }
      ]
    },
    {
      "title": "Flux Management",
      "category": "combat",
      "id": "flux-management",
      "summary": "Check the marker on the flux bar before you back away. It tells you how much pressure will remain if you stop firing but keep shields up.",
      "stats": [
        "Soft flux",
        "Hard flux",
        "Overload",
        "Active venting"
      ],
      "tags": [
        "flux management",
        "Soft flux",
        "Hard flux",
        "Overload",
        "Active venting"
      ],
      "sections": [
        {
          "h": "Read the divider",
          "body": "<p>Hard flux sits to the left of the small marker on the bar. Soft flux fills the rest of the occupied space. Most gunfire from your own weapons adds soft flux. Keeping a shield raised also adds soft flux, and absorbing a projectile on it builds hard flux.</p><p>For an ordinary shield ship without special modifiers, passive dissipation can work on soft flux with shields up. To clear hard flux you normally need to lower them. Soft flux gets cleared first.</p>"
        },
        {
          "h": "Two ships at the same reading",
          "body": "<p>Imagine a bar 80% full. On ship A the marker sits at 20% of total capacity. The remaining 60 percentage points are soft flux. On ship B the marker sits at 70%, leaving just 10 points of soft flux.</p><p>Stop shooting on A and see whether dissipation beats shield upkeep. If so, you can make room behind the shield. B can recover very little room that way. Start moving out of the firing lane while you still have some margin.</p>"
        },
        {
          "h": "When to vent",
          "body": "<p>If another shield hit would push you past capacity, the shield absorbs it and the ship overloads. You cannot start a vent during an overload. Try to create separation earlier.</p><p>With no incoming fire, lower shields for ordinary recovery. Active venting clears flux faster but locks you into movement alone until the bar drains. Before venting, check for another attacker coming around your cover.</p>"
        },
        {
          "h": "Try this in Refit",
          "body": "<p>Use the simulator against the same opponent twice. First watch the marker while firing from outside its reach. Then stop firing and take a few hits on your shield. Compare what disappears once you pull away with the shield still raised.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare two simulator lineups",
          "href": "/ships/best-ships/"
        },
        {
          "label": "Shield mechanics",
          "href": "/combat/shield-mechanics/"
        }
      ],
      "sources": [
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Campaign and combat mechanics documented for 0.98a. Check later builds and mods in your game.",
      "references": [
        {
          "label": "Flux marker, soft and hard flux, overload and vent restrictions",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Refit simulator and choosing opponents",
          "url": "https://starsector.wiki.gg/wiki/Simulator"
        }
      ]
    },
    {
      "category": "combat",
      "id": "shield-mechanics",
      "title": "Shield Mechanics",
      "summary": "If armor is taking hits, check the angle first. If the shield catches every shot but the ship overloads, compare the damage type and flux cost.",
      "stats": [
        "Front follows the bow",
        "Omni follows aim",
        "Lower flux per damage is better"
      ],
      "tags": [
        "Front follows the bow",
        "Omni follows aim",
        "Lower flux per damage is better",
        "Trace the angle of the hit",
        "Estimate what one shot costs",
        "Make a gap to recover"
      ],
      "sections": [
        {
          "h": "Trace the angle of the hit",
          "body": "<p>Right-click to raise shields. A front shield faces the bow. An omni shield deploys toward the cursor and takes time to rotate when you change aim. Both expand from a narrow arc. Raise the shield before the shot arrives.</p><p>Against two attackers, picture lines from your ship's center to each one. A fighter behind a partial arc can still hit armor. Turning the bow may cover that flank while uncovering another. A full 360° arc removes this gap once deployed.</p>"
        },
        {
          "h": "Estimate what one shot costs",
          "body": "<p>Take a hypothetical 200 base damage hit and a shield rated at 0.8 flux per damage. A kinetic hit doubles against shields, producing 320 flux. A high explosive hit halves to 100 shield damage and produces 80 flux. Fragmentation at a quarter gives 40 flux. These figures exclude upkeep, skills and other modifiers.</p>"
        },
        {
          "h": "Make a gap to recover",
          "body": "<p>Upkeep adds soft flux. Most projectile impacts add hard flux, which normally stays while the shield is raised. Beams generally give soft flux instead. Flux Shunt and elite Field Modulation can allow some hard flux to dissipate through a raised shield.</p><p>If you can break contact, lower shields to recover. Active venting is faster but leaves you moving without weapons or shields until the bar clears. A hit that exceeds capacity can overload you even though the shield catches that hit. Get behind cover before the next volley.</p>"
        }
      ],
      "related": [
        {
          "label": "Fighter Wings",
          "href": "/fighters/fighter-wings/"
        },
        {
          "label": "Bomber Wings",
          "href": "/fighters/bomber-wings/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        }
      ]
    },
    {
      "category": "combat",
      "id": "armor-mechanics",
      "title": "Armor Mechanics",
      "summary": "Compare four 150-damage shots against fresh armor in Starsector 0.98a and see when to switch weapons or turn your ship.",
      "stats": [
        "0.98a",
        "600 armor",
        "150 per shot",
        "85% reduction cap"
      ],
      "tags": [
        "Armor grid",
        "HE damage",
        "Kinetics",
        "Hull damage",
        "Armor tanks",
        "combat",
        "Armor Mechanics"
      ],
      "sections": [
        {
          "h": "Where to aim",
          "body": "<p>If the target still has its shields up, favor kinetic fire. When the shield drops, aim a heavy high-explosive (HE) shot at a patch you can hit again. Watch the target turn. If your next shot lands on the opposite side, it may face fresh armor.</p><p>Use that same turn defensively. When the armor grid shows a black patch under fire, try to bring a green section toward the attacker. Green marks intact armor. The darker cells have taken damage.</p>"
        },
        {
          "h": "Why the impact point matters",
          "body": "<p>Each intact cell starts with one fifteenth of the ship’s armor rating. For a ship rated at 600, that gives 40 per cell. A hit counts nine central cells at full strength and twelve surrounding cells at half strength. On an untouched patch, that adds up to 9 × 40 + 12 × 20 = 600.</p><p>Call that local total A. Multiply the projectile’s base damage by its armor multiplier to get D. For a standard hit on fresh armor, the amount to distribute across the cells is <strong>D × max(0.15, D / (D + A))</strong>. The 0.15 sets a floor because standard armor can reduce the adjusted hit by at most 85%.</p>"
        },
        {
          "h": "Four shots compared on separate fresh targets",
          "body": "<p>Each example starts with one 150-damage projectile and 600 local armor. The shield multiplier is shown for choosing a weapon before the shield falls. Only the armor multiplier enters the calculation here.</p>",
          "list": [
            "High explosive (0.5× shields, 2× armor) gives D = 300. The hit deals 300 × 300 / 900 = 100 armor damage.",
            "Energy (1× shields, 1× armor) gives D = 150. The hit deals 150 × 150 / 750 = 30 armor damage.",
            "Kinetic (2× shields, 0.5× armor) gives D = 75. The fraction is 1/9, so the floor applies. The hit deals 75 × 0.15 = 11.25 armor damage.",
            "Fragmentation (0.25× shields, 0.25× armor) gives D = 37.5. The fraction is 1/17, so the hit deals 37.5 × 0.15 = 5.625 armor damage."
          ]
        },
        {
          "h": "One big hit or two small ones?",
          "body": "<p>Split the 150 HE shot into two 75 HE shots on separate, untouched patches. Each has D = 150 and deals 30 armor damage. That gives 60 total against the single shot’s 100. When comparing weapons with similar damage per second, check damage per shot too.</p><p>If both shots hit the same patch, the second meets damaged cells. Reusing 600 for that second hit would overstate the protection. These examples stop at the first impact on fresh armor and exclude beams, EMP, skills, hull damage and other modifiers.</p>"
        }
      ],
      "related": [
        {
          "label": "Shield Mechanics",
          "href": "/combat/shield-mechanics/"
        },
        {
          "label": "Flux Management",
          "href": "/combat/flux-management/"
        },
        {
          "label": "Patch Notes",
          "href": "/patch-notes/patch-notes/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "scope": "Projectile examples use Starsector 0.98a. Only the damage type multipliers were cross-checked for 0.98.5a.",
      "references": [
        {
          "url": "https://starsector.wiki.gg/wiki/Armor",
          "label": "Armor grid, reduction formula and exceptions (0.98a)"
        },
        {
          "url": "https://raw.githubusercontent.com/jaghaimo/starsector-api/0.98a-RC7/src/com/fs/starfarer/api/combat/DamageType.java",
          "label": "DamageType values in the 0.98a-RC7 API mirror"
        },
        {
          "url": "https://starsector.wiki.gg/wiki/Damage_Types",
          "label": "Damage types and shield multipliers (0.98.5a)"
        }
      ],
      "lastUpdated": "2026-12-18"
    },
    {
      "category": "combat",
      "id": "missile-saturation",
      "title": "Missile Saturation",
      "summary": "Missile saturation depends on how many threats reach a ship together. Watch the last stretch of the approach before adding another launcher.",
      "stats": [
        "Sabot pressures shields",
        "Harpoon finishes exposed targets",
        "Count interceptions separately"
      ],
      "tags": [
        "Sabot pressures shields",
        "Harpoon finishes exposed targets",
        "Count interceptions separately",
        "Identify where the attack failed",
        "Arrange the order of arrival",
        "Decide how much to commit"
      ],
      "sections": [
        {
          "h": "Identify where the attack failed",
          "body": "<p>Watch one volley against a ship with its shield up. Missiles that vanish en route may be taking fire from point defense. Missiles that reach the shield but leave armor untouched have a different problem. High explosive damage is reduced against shields, so firing another isolated Harpoon may simply waste ammunition.</p>"
        },
        {
          "h": "Arrange the order of arrival",
          "body": "<p>A Sabot releases kinetic submunitions as it approaches. Use that pressure to raise the target’s flux, then try to land several Harpoons as the shield drops or overloads. Judge the timing by the impacts. Launching every weapon together from different ranges can spread the arrivals out.</p><p>If the first missiles are being shot down before the second group is close, shorten the gap between launches or change the approach. A guided missile with limited turning ability still benefits from a launcher facing toward the target.</p>"
        },
        {
          "h": "Decide how much to commit",
          "body": "<p>Two unmodified small Harpoon MRM racks hold three rounds each. Firing one from each rack commits two of six and leaves four. If those two drew defensive fire while a teammate forced an overload, the remaining rounds now have a better target. If all you saw was an intact shield, wait for a better opening.</p>"
        }
      ],
      "related": [
        {
          "label": "Missile Weapons",
          "href": "/weapons/missile-weapons/"
        },
        {
          "label": "Point Defense Weapons",
          "href": "/weapons/pd-weapons/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Missile",
          "url": "https://starsector.wiki.gg/wiki/Missile"
        },
        {
          "label": "Starsector Wiki — Sabot SRM",
          "url": "https://starsector.wiki.gg/wiki/Sabot_SRM"
        },
        {
          "label": "Starsector Wiki — Harpoon MRM",
          "url": "https://starsector.wiki.gg/wiki/Harpoon_MRM"
        },
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        }
      ]
    },
    {
      "category": "combat",
      "id": "fighter-control",
      "title": "Fighter Control",
      "summary": "Target an enemy before you engage. Use Z to call wings back when they chase the wrong ship or your next bomber run lacks an escort.",
      "stats": [
        "Z toggles Engage and Regroup",
        "Broadsword replacement 10 s at 100%",
        "Dagger replacement 18 s at 100%"
      ],
      "tags": [
        "Engage",
        "Regroup",
        "Broadsword",
        "Dagger",
        "Replacement rate",
        "combat",
        "Fighter Control"
      ],
      "sections": [
        {
          "h": "Redirect a wasted attack",
          "body": "<p>Suppose a frigate is closer than the cruiser you want to hit. Without a selected target, wings in Engage mode can head for the nearest hostile. If they are already chasing the frigate, press <strong>Z</strong> to switch to Regroup and bring them back to your carrier. Select the cruiser and switch back to Engage when you want to send the group.</p><p>Check the target before the second press. Selecting a friendly ship can send fighters to escort it. A support wing with zero engagement range stays with its own carrier even when you select a distant enemy.</p>"
        },
        {
          "h": "Send the escort with the bombers",
          "body": "<p>Consider a Broadsword fighter wing and a Dagger bomber wing on the same carrier. Both list 4,000 engagement range. The Broadswords can move at 200, but a mixed formation travels at the speed of its slowest type, here the Daggers at 175. Plan the approach around the bombers.</p><p>Fighters tend to move ahead to draw point defense. If the Broadswords are depleted and the target still has strong defenses, try regrouping before the next run. For defense against incoming missiles and fighters, look at interceptors instead.</p>"
        },
        {
          "h": "Will a replacement fit a 20-second opening?",
          "body": "<p>For one destroyed craft, divide the listed replacement time by the replacement rate as a fraction. Suppose the rate stays at 75% and each replacement starts immediately. Compare the two losses separately.</p>",
          "list": [
            "One Broadsword takes 10 ÷ 0.75, about 13.3 seconds. It could be ready with roughly 6.7 seconds left.",
            "One Dagger takes 18 ÷ 0.75, or 24 seconds. It misses the opening by 4 seconds.",
            "At 100%, that Dagger would take 18 seconds, leaving just 2 seconds to reach the target."
          ]
        },
        {
          "h": "Why the countdown can slip",
          "body": "<p>A bomber returning to rearm after firing also counts against replacement rate. Regroup slows the drain, but the rate can still change. The example ignores travel, launch delays and bonuses. It estimates when a replacement could be ready, without promising a hit before the opening closes.</p>"
        }
      ],
      "related": [
        {
          "label": "Fighter wings",
          "href": "/fighters/fighter-wings/"
        },
        {
          "label": "Bomber wings",
          "href": "/fighters/bomber-wings/"
        },
        {
          "label": "Carrier doctrine",
          "href": "/fighters/carrier-doctrine/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "references": [
        {
          "label": "Engage, Regroup, escort behavior and replacement rate",
          "url": "https://starsector.wiki.gg/wiki/Fighter"
        },
        {
          "label": "Broadsword range, speed and base replacement",
          "url": "https://starsector.wiki.gg/wiki/Broadsword"
        },
        {
          "label": "Dagger range, speed and base replacement",
          "url": "https://starsector.wiki.gg/wiki/Dagger"
        }
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Starsector 0.98a, player-controlled carrier with default controls and unmodified wings. Check bindings and wing stats in later versions."
    },
    {
      "category": "combat",
      "id": "battle-positioning",
      "title": "Battle Positioning",
      "summary": "Pick the place where your slowest fighting ship can hold and still withdraw. Send faster ships to contest space from there, with a clear route back to support.",
      "stats": [
        "Defend a position",
        "Contest one flank first",
        "Keep a withdrawal lane"
      ],
      "tags": [
        "Defend a position",
        "Contest one flank first",
        "Keep a withdrawal lane",
        "Read the opening geometry",
        "Issue a group of orders",
        "React to a ship backing off"
      ],
      "sections": [
        {
          "h": "Read the opening geometry",
          "body": "<p>On a map with two widely separated objectives, compare the distance from each to your main group. An objective can improve fleet performance and increase the deployment points available to its owner. Trying to capture both can leave fast ships fighting beyond support.</p><p>Use a durable ship as the center. A Venture is one early example. Put the slow ship where you want the engagement to settle, then send a fast frigate toward the nearer objective. Leave the far one alone until you see which way the opposing fleet turns.</p>"
        },
        {
          "h": "Issue a group of orders",
          "body": "<p>Pause and open a command channel. It costs a command point, and you can issue several orders while it stays open. Give the main group a location to defend and send the scout toward the objective. If the opponent commits to that flank, bring the scout back toward the main guns before assigning a pursuit.</p>"
        },
        {
          "h": "React to a ship backing off",
          "body": "<p>Look for a rising flux bar on the ship holding the center. Give it room to back away and use a second ship to cover the gap. A ship actively venting can still move but cannot keep firing to protect itself. If the enemy starts to wrap around both sides, shorten the line before chasing a damaged target.</p>"
        }
      ],
      "related": [
        {
          "label": "Fleet Doctrine Theory",
          "href": "/guides/fleet-doctrine-theory/"
        },
        {
          "label": "Mid Game Fleets",
          "href": "/fleet-building/mid-game-fleets/"
        },
        {
          "label": "Flux Warfare",
          "href": "/guides/flux-warfare/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Combat guide",
          "url": "https://starsector.wiki.gg/wiki/Combat_guide"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        }
      ]
    },
    {
      "category": "economy",
      "id": "trading-guide",
      "title": "Trading Guide",
      "summary": "Compare the total cost of buying your planned shipment with its expected sale proceeds after tariffs. A buyer quoting twice the purchase price can still leave you short.",
      "stats": [
        "F1 price comparison",
        "Batch prices",
        "Open market tariffs",
        "Travel costs"
      ],
      "tags": [
        "F1 price comparison",
        "Batch prices",
        "Open market tariffs",
        "Travel costs",
        "Find a buyer before committing cargo space",
        "Calculate both sides of the deal",
        "When fifty units are not enough",
        "Check the last units in the hold"
      ],
      "sections": [
        {
          "h": "Find a buyer before committing cargo space",
          "body": "<p>In range of a comm relay, hover over a commodity in the trade screen and press F1 to compare high and low prices. Look for a market with demand for that commodity. Then check what the fleet will spend on fuel and supplies to get there. A short detour on your existing route can beat a dedicated voyage.</p>"
        },
        {
          "h": "Calculate both sides of the deal",
          "body": "<p>Suppose both open markets charge 30%. The seller quotes an average 100 credits per unit before tax, so you pay 130. The buyer quotes 200 before tax, so you receive 140. You keep 10 per unit before travel. If the interface already shows a final total, use that amount directly. Applying a tariff twice would understate the margin.</p>"
        },
        {
          "h": "When fifty units are not enough",
          "body": "<p>At those averages, fifty units cost 6,500 credits and bring in 7,000. A dedicated trip consuming 650 credits of fuel and supplies loses 150. If the same shipment fits a route you already intend to fly, recalculate with only the extra cost of the detour.</p>"
        },
        {
          "h": "Check the last units in the hold",
          "body": "<p>Buying a larger lot can raise your price per unit. Selling beyond local demand can push the price down. Compare the full order with a smaller one before purchase and check the buyer again on arrival. An earlier shipment can already have filled part of the shortage.</p>"
        }
      ],
      "related": [
        {
          "label": "Smuggling Guide",
          "href": "/economy/smuggling-guide/"
        },
        {
          "label": "Commissions",
          "href": "/economy/commissions/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector 0.98a. The community wiki has not verified these mechanics for 0.98.5a. Examples use hypothetical average prices before tariffs.",
      "references": [
        {
          "label": "Starsector Wiki — Trade",
          "url": "https://starsector.wiki.gg/wiki/Trade"
        },
        {
          "label": "Starsector Wiki — Market",
          "url": "https://starsector.wiki.gg/wiki/Market"
        }
      ]
    },
    {
      "category": "economy",
      "id": "smuggling-guide",
      "title": "Smuggling Guide",
      "summary": "Before docking, decide whether the tariff savings justify a patrol scan. Check who owns the destination, who runs nearby patrols and what your cargo contains.",
      "stats": [
        "Market suspicion",
        "Patrol origin",
        "Go Dark",
        "Cargo inspections"
      ],
      "tags": [
        "Market suspicion",
        "Patrol origin",
        "Go Dark",
        "Cargo inspections",
        "Put a value on the risk",
        "Choose a docking approach",
        "Read the patrol before going dark",
        "If a scan could cost the cargo"
      ],
      "sections": [
        {
          "h": "Put a value on the risk",
          "body": "<p>At a station with both markets, suppose a legal shipment would sell for 200 credits before tariffs on either one. The normal open market takes 60, leaving 140. The black market charges no tariff, so the most this example saves is 60 credits. Compare the actual totals in your game. Different prices can erase that advantage.</p>"
        },
        {
          "h": "Choose a docking approach",
          "body": "<p>A black market trade with the transponder on can raise suspicion. Hover over the black market button to check it. Legitimate purchases or sales can reduce suspicion. At an ordinary enforced port, docking with the transponder off avoids that trade suspicion but can shut you out of the open and military markets. Patrols searching for or following you can prevent that approach.</p>"
        },
        {
          "h": "Read the patrol before going dark",
          "body": "<p>A Free Port’s own patrols tolerate a silent transponder. A different port in the same system can send patrols that enforce it. Go Dark reduces detection range at the cost of speed. If a patrol has already seen you running silent, switching the transponder back on does not cancel the scan demand.</p>"
        },
        {
          "h": "If a scan could cost the cargo",
          "body": "<p>Shielded cargo holds can improve your chances of passing a scan. An inspection can still find and confiscate illegal goods. If your real problem is unwanted contraband, check whether an accessible military market will buy it. For a small potential saving and a valuable commission, keep the legal shipment on the open market.</p>"
        }
      ],
      "related": [
        {
          "label": "Trading Guide",
          "href": "/economy/trading-guide/"
        },
        {
          "label": "Commissions",
          "href": "/economy/commissions/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector 0.98a. The community wiki has not verified these mechanics for 0.98.5a. In-game fleet and trade mechanics only.",
      "references": [
        {
          "label": "Starsector Wiki — Trade",
          "url": "https://starsector.wiki.gg/wiki/Trade"
        },
        {
          "label": "Starsector Wiki — Market",
          "url": "https://starsector.wiki.gg/wiki/Market"
        },
        {
          "label": "Starsector Wiki — Transponder",
          "url": "https://starsector.wiki.gg/wiki/Transponder"
        },
        {
          "label": "Starsector Wiki — Go Dark",
          "url": "https://starsector.wiki.gg/wiki/Go_Dark"
        }
      ]
    },
    {
      "category": "economy",
      "id": "bounty-guide",
      "title": "Bounty Guide",
      "summary": "Read the objective in Intel before choosing a fight. A system bounty rewards qualifying hulls in its area, a personal bounty names a flagship, and a base bounty calls for the station.",
      "stats": [
        "System boundaries",
        "Flagship identification",
        "Base objectives",
        "Trip margin"
      ],
      "tags": [
        "System boundaries",
        "Flagship identification",
        "Base objectives",
        "Trip margin",
        "Pick a contract that fits the fleet",
        "Price the local fight",
        "Track a named captain",
        "Decide whether to attack the base"
      ],
      "sections": [
        {
          "h": "Pick a contract that fits the fleet",
          "body": "<p>Open the Bounties category in Intel. For a system contract, check the issuer, eligible enemies, location and time remaining. Local hyperspace can count along with the system itself. If your fleet is already nearby, compare that opportunity with the fuel and supplies needed to pursue a remote captain.</p>"
        },
        {
          "h": "Price the local fight",
          "body": "<p>Suppose a posting pays 1,200 credits per frigate. Two eligible frigates, one destroyer and one cruiser count as seven frigate equivalents. That yields 8,400 credits. If the detour and repairs cost 4,800, the margin is 3,600 before loot. A second qualifying issuer or commission may also pay, but leave it out of the budget until you confirm eligibility.</p>"
        },
        {
          "h": "Track a named captain",
          "body": "<p>Match the constellation, system type and orbit clues to the map. Compare the listed flagship and major escorts before engaging. The fleet can leave its orbit to chase other ships, so check nearby space if the first pass is empty. Destroying escorts alone does not meet the flagship objective.</p>"
        },
        {
          "h": "Decide whether to attack the base",
          "body": "<p>Pirate and Luddic Path base bounties identify installations. Check where the base is and whether you can afford the return journey after the fight. If the only affordable targets are nearby patrols, select a system contract that covers them. A station contract still needs its base destroyed.</p>"
        }
      ],
      "related": [
        {
          "label": "Commissions",
          "href": "/economy/commissions/"
        },
        {
          "label": "Hyperspace",
          "href": "/maps-sector/hyperspace/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector 0.98a. The community wiki has not verified these mechanics for 0.98.5a. The sample contract rate and trip costs are hypothetical.",
      "references": [
        {
          "label": "Starsector Wiki — Bounty",
          "url": "https://starsector.wiki.gg/wiki/Bounty"
        },
        {
          "label": "Starsector Wiki — Commission",
          "url": "https://starsector.wiki.gg/wiki/Commission"
        },
        {
          "label": "Starsector Wiki — Trade",
          "url": "https://starsector.wiki.gg/wiki/Trade"
        }
      ]
    },
    {
      "category": "economy",
      "id": "commissions",
      "title": "Commissions",
      "summary": "Take a commission when the sponsor’s enemies match the fleets you already fight. Before signing, check which trade destinations a new war could close.",
      "stats": [
        "Military stock",
        "Standing bounties",
        "Wartime relations",
        "Resignation"
      ],
      "tags": [
        "Military stock",
        "Standing bounties",
        "Wartime relations",
        "Resignation",
        "Choose a sponsor by your next trip",
        "Do you need a commission for that ship?",
        "Estimate the combat income",
        "Plan the exit"
      ],
      "sections": [
        {
          "h": "Choose a sponsor by your next trip",
          "body": "<p>The Hegemony, Tri-Tachyon, Luddic Church, Persean League and Sindrian Diktat offer commissions. Check current hostilities and any deliveries you have agreed to make. If the intended buyer is fighting your prospective sponsor, finish the delivery first. A commission makes the sponsor’s wartime enemies hostile to you.</p>"
        },
        {
          "h": "Do you need a commission for that ship?",
          "body": "<p>A military submarket at a Military Base or High Command normally requires Favorable relations or better. For factions that offer commissions, equipment requiring Welcoming or better also needs a commission. Read the restriction on the actual item. A signature alone cannot make up for weak standing.</p>"
        },
        {
          "h": "Estimate the combat income",
          "body": "<p>The commission adds a monthly stipend and a standing reward for eligible enemy ships. At 500 credits per frigate equivalent, destroying an eligible frigate, destroyer and cruiser yields 500 + 1,000 + 1,500 = 3,000 credits. An applicable system bounty can pay separately. Compare those earnings with what the fight costs to replace.</p>"
        },
        {
          "h": "Plan the exit",
          "body": "<p>A sponsor can cancel if relations fall to Suspicious or worse. If you resign voluntarily, the usual loss with the sponsor is 20 reputation. Resigning in person through a colony’s comm directory cuts that loss to 10. Review other factions again before accepting another contract. Some standings may recover only partially.</p>"
        }
      ],
      "related": [
        {
          "label": "Bounty Guide",
          "href": "/economy/bounty-guide/"
        },
        {
          "label": "Trading Guide",
          "href": "/economy/trading-guide/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector 0.98a. The community wiki has not verified these mechanics for 0.98.5a.",
      "references": [
        {
          "label": "Starsector Wiki — Commission",
          "url": "https://starsector.wiki.gg/wiki/Commission"
        },
        {
          "label": "Starsector Wiki — Market",
          "url": "https://starsector.wiki.gg/wiki/Market"
        },
        {
          "label": "Starsector Wiki — Trade",
          "url": "https://starsector.wiki.gg/wiki/Trade"
        }
      ]
    },
    {
      "category": "mods",
      "id": "nexerelin",
      "title": "Nexerelin",
      "summary": "Decide who should handle diplomacy before accepting a commission. In Nexerelin a sponsor handles alliance business while you serve, which changes what you can negotiate yourself.",
      "stats": [
        "Faction wars",
        "Alliance eligibility",
        "Commission limits",
        "Invasion settings"
      ],
      "tags": [
        "Faction wars",
        "Alliance eligibility",
        "Commission limits",
        "Invasion settings",
        "Start with the campaign settings",
        "Postpone the first land grab",
        "Choose a sponsor or an alliance",
        "Why won’t this alliance admit you?"
      ],
      "sections": [
        {
          "h": "Start with the campaign settings",
          "body": "<p>Nexerelin adds faction diplomacy, wars and planetary conquest. Check LazyLib and MagicLib against the tagged release. For a first run, review whether invasions, diplomacy and alliances are enabled. If you have LunaLib, many settings are available through its in-game menu.</p>"
        },
        {
          "h": "Postpone the first land grab",
          "body": "<p>If you want time to explore before factions start invading, inspect <strong>invasionsOnlyAfterPlayerColony</strong>. Enabling it ties invasions to setup of your own faction, commonly when you establish a colony. Check the separate settings for NPC colony expeditions as well. Delaying an invasion and delaying a colony expedition are different choices.</p>"
        },
        {
          "h": "Choose a sponsor or an alliance",
          "body": "<p>For a personal alliance, stay independent of commissions. Dock at a market and look under special options. To form a new alliance, both parties need at least Friendly relations and at least one shared alignment with a combined score of one or more. If you hold a commission, your sponsor manages alliance decisions.</p>"
        },
        {
          "h": "Why won’t this alliance admit you?",
          "body": "<p>Suppose the leader likes you but another member is hostile. Joining requires no hostile member, at least a Welcoming average across the members and a nonnegative score in the alliance’s alignment. Repair the hostile relationship first. Once admitted, watch for votes on whether to follow another member into war or peace.</p>"
        }
      ],
      "related": [
        {
          "label": "Commissions",
          "href": "/economy/commissions/"
        },
        {
          "label": "Industrial Evolution",
          "href": "/mods/industrial-evolution/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Nexerelin v0.12.3d. The manifest targets Starsector 0.98.5a-RC10. Alliance examples assume the author’s alignment rules are enabled.",
      "references": [
        {
          "label": "Nexerelin — Package manifest",
          "url": "https://raw.githubusercontent.com/Histidine91/Nexerelin/v0.12.3d/mod_info.json"
        },
        {
          "label": "Nexerelin — README.md",
          "url": "https://raw.githubusercontent.com/Histidine91/Nexerelin/v0.12.3d/README.md"
        },
        {
          "label": "Nexerelin — Configuration defaults",
          "url": "https://raw.githubusercontent.com/Histidine91/Nexerelin/v0.12.3d/exerelin_config.json"
        },
        {
          "label": "Nexerelin — FAQ",
          "url": "https://github.com/Histidine91/Nexerelin/wiki/FAQ"
        },
        {
          "label": "Nexerelin — Alliances",
          "url": "https://github.com/Histidine91/Nexerelin/wiki/Alliances"
        }
      ]
    },
    {
      "category": "mods",
      "id": "industrial-evolution",
      "title": "Industrial Evolution",
      "summary": "For recurring colony output, compare the Variable Assembler with its Manufactory upgrade. Use a Commodity Forge only if you can afford to lose the production chip.",
      "stats": [
        "Save compatibility",
        "Variable production",
        "Local storage",
        "Relays"
      ],
      "tags": [
        "Save compatibility",
        "Variable production",
        "Local storage",
        "Relays",
        "Check the save before the buildings",
        "Where did the output go?",
        "When a short production run is worth it",
        "When the bottleneck is local defense"
      ],
      "sections": [
        {
          "h": "Check the save before the buildings",
          "body": "<p>The 5.1.d release supports saves from 5.1 and excludes saves from 4.1. Keep a separate copy of your existing campaign. Check LazyLib, MagicLib, LunaLib, GraphicsLib and PatchLib in your installation. If Orbital Artillery is missing from an older build menu, the author lists a fix in 5.1.d.</p>"
        },
        {
          "h": "Where did the output go?",
          "body": "<p>The Variable Assembler makes a commodity determined by its installed chip. Inspect local storage at the end of the month. For greater recurring production, compare the upgrade to Variable Manufactory. The building list classifies the assembler as a structure and the manufactory as an industry. Check available industry space before planning the upgrade.</p>"
        },
        {
          "h": "When a short production run is worth it",
          "body": "<p>A Commodity Forge produces a large batch whose size depends on the chip and colony. Within days the installed VPC becomes locked in place and after three production cycles the chip is destroyed. If the only copy makes a commodity you need indefinitely, reserve it for the assembler. Consider the forge for an expendable duplicate when immediate output matters more.</p>"
        },
        {
          "h": "When the bottleneck is local defense",
          "body": "<p>Check which colonies in the same star system have Military Relays. Their fleet size benefit depends on the largest fleet size among the linked planets. If the colony lacks a Patrol HQ, a relay can also fill that role. Review the strongest planet in the system before choosing the next site.</p>"
        }
      ],
      "related": [
        {
          "label": "Colony Guide",
          "href": "/guides/colony-guide/"
        },
        {
          "label": "Resource Worlds",
          "href": "/maps-sector/resource-worlds/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Industrial Evolution 5.1.d for the 0.98.5a line. Use the release notes for save compatibility. The tagged source manifest still carries an older mod version.",
      "references": [
        {
          "label": "Industrial Evolution — Release 5.1.d",
          "url": "https://github.com/SirHartley/Industrial.Evolution/releases/tag/5.1.d"
        },
        {
          "label": "Industrial Evolution — Changelog",
          "url": "https://raw.githubusercontent.com/SirHartley/Industrial.Evolution/5.1.d/Changelog"
        },
        {
          "label": "Industrial Evolution — Package manifest",
          "url": "https://raw.githubusercontent.com/SirHartley/Industrial.Evolution/5.1.d/mod_info.json"
        },
        {
          "label": "Industrial Evolution — Industry data",
          "url": "https://raw.githubusercontent.com/SirHartley/Industrial.Evolution/5.1.d/data/campaign/industries.csv"
        }
      ]
    },
    {
      "category": "mods",
      "id": "ship-weapon-pack",
      "title": "Ship/Weapon Pack",
      "summary": "Choose Standard mode if your goal is to recover International Bounty Board ships. Survival trades that guarantee for more credits. Older loadouts also need a fresh ordnance check.",
      "stats": [
        "IBB rewards",
        "Skipped bounties",
        "Hull variants",
        "Missile timing"
      ],
      "tags": [
        "IBB rewards",
        "Skipped bounties",
        "Hull variants",
        "Missile timing",
        "Choose a bounty reward",
        "Before you spend a point to skip",
        "Check the suffix on a refit",
        "Retest your missile timing"
      ],
      "sections": [
        {
          "h": "Choose a bounty reward",
          "body": "<p>Look for International Bounty Board encounters in bars. Standard gives guaranteed IBB ship recovery and a bonus Story Point on each clear. Survival pays more credits, leaves recovery uncertain and awards bonus points at milestones. Over the first three clears that means three bonus points in Standard and two in Survival, on the first and third clears.</p>"
        },
        {
          "h": "Before you spend a point to skip",
          "body": "<p>Skipping an IBB target with a Story Point keeps it out of rotation until you defeat all the unskipped bounties. When it returns you will not get another paid skip prompt for that target. Save the skip for a fight where a different fleet would materially improve your chances.</p>"
        },
        {
          "h": "Check the suffix on a refit",
          "body": "<p>The Champion (LG) gained 20 ordnance points, rising from 150 to 170. The Vulture (LG) now has 125, while the Vulture and Vulture (P) have 135. The LG and pirate Vulture variants also went from 17 to 19 deployment points. If you usually bring one of each, reserve four more deployment points for the pair.</p>"
        },
        {
          "h": "Retest your missile timing",
          "body": "<p>The Ion Torpedo and Trebuchet now share a listed speed of 200, with their maximum ranges unchanged in this update. Both lost handling. Test the old launch distance against a maneuvering target before relying on the same firing window. A target can still be in range when an old timing cue has become unreliable.</p>"
        }
      ],
      "related": [
        {
          "label": "Bounty Guide",
          "href": "/economy/bounty-guide/"
        },
        {
          "label": "Missile Weapons",
          "href": "/weapons/missile-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Ship/Weapon Pack 1.17.0 for Starsector 0.98.5a. Comparisons use the author’s November 29, 2026 changes.",
      "references": [
        {
          "label": "Ship/Weapon Pack — Version file",
          "url": "https://bitbucket.org/DarkRevenant/ship-weapon-pack/downloads/swp.version"
        },
        {
          "label": "Ship/Weapon Pack — Change log",
          "url": "https://bitbucket.org/DarkRevenant/ship-weapon-pack/downloads/change_log.txt"
        }
      ]
    },
    {
      "category": "mods",
      "id": "unknown-skies",
      "title": "Unknown Skies",
      "summary": "Choose your star variants and Artificial world lighting before generating a sector. If you also use Nexerelin, decide how much of the Sakura system to reserve.",
      "stats": [
        "Star variants",
        "Artificial lighting",
        "Sakura colonization"
      ],
      "tags": [
        "Star variants",
        "Artificial lighting",
        "Sakura colonization",
        "Select a star set",
        "Pick the lights before launch",
        "Leave neighboring planets available"
      ],
      "sections": [
        {
          "h": "Select a star set",
          "body": "<p>Check that you have LunaLib and MagicLib. In LunaSettings, find <strong>Star Variants</strong>. Vanilla keeps normal star generation to vanilla stars. Classic includes Tartiflette’s earlier variants. Expanded includes the newer 3.0 stars. Manually generated stars can bypass this choice, so a hand-placed system is a poor test of the setting.</p>"
        },
        {
          "h": "Pick the lights before launch",
          "body": "<p>Enable custom Artificial lights and choose a visible color. The mod author advises against very dark colors. For example, try a pale blue in a test sector if black lights are hard to distinguish. Set the color before creating the campaign. Existing sectors do not take a new color from this setting.</p>"
        },
        {
          "h": "Leave neighboring planets available",
          "body": "<p>In the Nexerelin settings for Sakura colonization, <strong>None</strong> leaves colonization unrestricted by this option. <strong>Planet</strong> stops other factions from settling Sakura but leaves other worlds in its system available. <strong>System</strong> extends the protection across the system. Choose Planet if you want a future home on Sakura while allowing other factions to settle nearby.</p>"
        }
      ],
      "related": [
        {
          "label": "Nexerelin",
          "href": "/mods/nexerelin/"
        },
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unknown Skies 3.0.3. The manifest targets Starsector 0.98a-RC8. The Sakura controls apply to Nexerelin integration.",
      "references": [
        {
          "label": "Unknown Skies — Package manifest",
          "url": "https://raw.githubusercontent.com/JamesTripleQ/Unknown-Skies/v3.0.3/mod_info.json"
        },
        {
          "label": "Unknown Skies — Configuration options",
          "url": "https://raw.githubusercontent.com/JamesTripleQ/Unknown-Skies/v3.0.3/data/config/LunaSettings.csv"
        },
        {
          "label": "Unknown Skies — Release v3.0.3",
          "url": "https://github.com/JamesTripleQ/Unknown-Skies/releases/tag/v3.0.3"
        }
      ]
    },
    {
      "category": "mods",
      "id": "tahlan-shipworks",
      "title": "Tahlan Shipworks",
      "summary": "Choose whether your sector should contain Kassadar and the Legio Infernalis before starting. Tahlan Shipworks locks those two campaign choices when the sector is created.",
      "stats": [
        "Lethia and Kassadar",
        "Legio Infernalis",
        "Daemon controls",
        "Refit changes"
      ],
      "tags": [
        "Lethia and Kassadar",
        "Legio Infernalis",
        "Daemon controls",
        "Refit changes",
        "Set up the campaign you want",
        "Keep Kassadar without the pirate faction",
        "Tune the Legio after launch",
        "Recheck an older loadout"
      ],
      "sections": [
        {
          "h": "Set up the campaign you want",
          "body": "<p>The 1.4 release lists LazyLib and MagicLib as dependencies. Open Tahlan’s settings before creating a sector. If you use LunaLib, its menu values take precedence over the settings file. Enable Lethia for the system containing Kassadar. The Legio Infernalis switch separately adds an elite pirate faction.</p>"
        },
        {
          "h": "Keep Kassadar without the pirate faction",
          "body": "<p>For a campaign focused on looking for ships, try Lethia on and Legio off. For a pirate challenge, keep Legio enabled and then decide whether to include its Daemon droneships. If an existing sector lacks Lethia or Legio, changing either generation switch and reloading cannot add it.</p>"
        },
        {
          "h": "Tune the Legio after launch",
          "body": "<p>Changes to the Daemon toggles can apply on a save reload, with a possible delay. Fast mode brings Daemons into play sooner. Hard mode increases their share of Legio fleets and improves core quality. Adaptive mode can scale their performance with your fleet. Change one option at a time so you can tell which part of the encounter changed.</p>"
        },
        {
          "h": "Recheck an older loadout",
          "body": "<p>Version 1.4 adds the Raven and changes several fitting assumptions. A Skysplitter has 270 ordnance points, down from 300. A build that spent the full old budget needs to shed 30 points. The Imperator gains 200 flux dissipation, from 1,000 to 1,200. Recheck sustained fire before copying your old allocation.</p>"
        }
      ],
      "related": [
        {
          "label": "Nexerelin",
          "href": "/mods/nexerelin/"
        },
        {
          "label": "Ship/Weapon Pack",
          "href": "/mods/ship-weapon-pack/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Tahlan Shipworks 1.4 for Starsector 0.98a. Examples use the author’s tagged settings and change notes.",
      "references": [
        {
          "label": "Tahlan Shipworks — Package manifest",
          "url": "https://raw.githubusercontent.com/niatahl/tahlan-shipworks/1.4/mod_info.json"
        },
        {
          "label": "Tahlan Shipworks — Sector generation settings",
          "url": "https://raw.githubusercontent.com/niatahl/tahlan-shipworks/1.4/tahlan_settings.json"
        },
        {
          "label": "Tahlan Shipworks — Change log",
          "url": "https://raw.githubusercontent.com/niatahl/tahlan-shipworks/1.4/changelog.txt"
        }
      ]
    },
    {
      "category": "mods",
      "id": "starship-legends",
      "title": "Starship Legends",
      "summary": "Check a ship’s traits and its relationship with the assigned captain before moving officers. A ship’s reputation record keeps the traits and captain-specific loyalty separately.",
      "stats": [
        "Ship fame",
        "Captain loyalty",
        "Disabled ships",
        "Famous derelicts"
      ],
      "tags": [
        "Ship fame",
        "Captain loyalty",
        "Disabled ships",
        "Famous derelicts",
        "Read the ship before moving its captain",
        "Why loyalty can lag behind fame",
        "Choose fights the ship can finish",
        "Is the famous wreck worth a diversion?"
      ],
      "sections": [
        {
          "h": "Read the ship before moving its captain",
          "body": "<p>Start with a ship that already has traits. Record those traits and its current captain, then compare the displayed effects with a different officer assigned. The mod evaluates eligible officers’ loyalty when applying trait adjustments. Moving a veteran from one ship to another can therefore change the result even when the hulls match.</p>"
        },
        {
          "h": "Why loyalty can lag behind fame",
          "body": "<p>Fame experience feeds the ship’s trait progression. Officer loyalty has separate requirements, including an existing trait and a qualifying captain. A default commander or an unintegrated AI core does not qualify for that officer progression. Check these conditions before interpreting a quiet battle as a broken setting.</p>"
        },
        {
          "h": "Choose fights the ship can finish",
          "body": "<p>Participation can add a flat amount of loyalty experience. The setting is called <strong>Flat Loyalty XP Per Battle</strong>. A ship being disabled can cost loyalty. For a fragile favorite, try a manageable engagement under its regular officer and compare the result before sending it into another difficult fight.</p>"
        },
        {
          "h": "Is the famous wreck worth a diversion?",
          "body": "<p>Read the reported ship name, traits and location. Check for a rival recovery fleet and its estimated timing before adding a detour. If another fleet has likely recovered the ship, the report can point to a possible interception on its return trip. The v2.7.2 release also fixes a problem with famous derelicts losing D-mods and S-mods before recovery.</p>"
        }
      ],
      "related": [
        {
          "label": "Officer Training",
          "href": "/skills/officer-training/"
        },
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Starship Legends v2.7.2 on the 0.98.5a release line. Loyalty advice assumes the officer loyalty setting is enabled and a regular officer commands the ship.",
      "references": [
        {
          "label": "Starship Legends — Release v2.7.0",
          "url": "https://github.com/NateNBJ/StarshipLegends/releases/tag/v2.7.0"
        },
        {
          "label": "Starship Legends — Release v2.7.2",
          "url": "https://github.com/NateNBJ/StarshipLegends/releases/tag/v2.7.2"
        },
        {
          "label": "Starship Legends — RepRecord.java",
          "url": "https://raw.githubusercontent.com/NateNBJ/StarshipLegends/v2.7.2/src/starship_legends/RepRecord.java"
        },
        {
          "label": "Starship Legends — Reputation.java",
          "url": "https://raw.githubusercontent.com/NateNBJ/StarshipLegends/v2.7.2/src/starship_legends/hullmods/Reputation.java"
        },
        {
          "label": "Starship Legends — FamousDerelictIntel.java",
          "url": "https://raw.githubusercontent.com/NateNBJ/StarshipLegends/v2.7.2/src/starship_legends/events/FamousDerelictIntel.java"
        }
      ]
    },
    {
      "category": "mods",
      "id": "iron-shell",
      "title": "Iron Shell",
      "summary": "Try Iron Shell for its Hegemony commerce faction and XIV fighter variants. Pick the fighter wing by the problem you need it to solve, especially on an existing carrier design.",
      "stats": [
        "Release compatibility",
        "Naraka system",
        "XIV support fighters",
        "Shield pressure"
      ],
      "tags": [
        "Release compatibility",
        "Naraka system",
        "XIV support fighters",
        "Shield pressure",
        "Match the package before starting",
        "Find the faction’s commercial center",
        "Choose between two shield attackers",
        "When the carrier needs protection"
      ],
      "sections": [
        {
          "h": "Match the package before starting",
          "body": "<p>The author labels release 1.1813aj for Starsector 0.97a. The source manifest still names an older game build, so verify the downloaded package against your launcher before loading a campaign. Check LazyLib, MagicLib, Nexerelin and GraphicsLib, the four dependencies listed in that manifest. Test in a separate campaign if your mod list has changed.</p>"
        },
        {
          "h": "Find the faction’s commercial center",
          "body": "<p>Iron Shell’s background links its military division to Hegemony customs and taxation. In a sector with Naraka, look for Lekhani Station. Its description identifies a treasury and naval yard. Use that as a starting point for the faction’s story and check the actual owners and stock before planning purchases.</p>"
        },
        {
          "h": "Choose between two shield attackers",
          "body": "<p>The XIV Gladius trades its infrared pulse laser for a railgun and carries upgraded armor. Consider it when you want an interceptor group to help against shields. The XIV Warthog carries a compact Arbalest in place of mortars. Pick it for longer-range shield pressure and reconsider any plan that relied on close assault.</p>"
        },
        {
          "h": "When the carrier needs protection",
          "body": "<p>If hostile fighters reach your supporting ships while their escorts chase targets, try the XIV Xyphos wing. Its compact Devastator serves point defense and anti-fighter work. Compare how often enemy fighters get through in similar engagements before changing the rest of the air group.</p>"
        }
      ],
      "related": [
        {
          "label": "Carriers",
          "href": "/ships/carriers/"
        },
        {
          "label": "Nexerelin",
          "href": "/mods/nexerelin/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Iron Shell release 1.1813aj, marked for Starsector 0.97a by its author. The tagged source manifest retains older version fields. No newer build is assumed compatible.",
      "references": [
        {
          "label": "Iron Shell — Release 1.1813aj",
          "url": "https://github.com/TechpriestEnginseer/solid-winner4/releases/tag/1.1813aj"
        },
        {
          "label": "Iron Shell — Package manifest",
          "url": "https://raw.githubusercontent.com/TechpriestEnginseer/solid-winner4/1.1813aj/mod_info.json"
        },
        {
          "label": "Iron Shell — In-game descriptions",
          "url": "https://raw.githubusercontent.com/TechpriestEnginseer/solid-winner4/1.1813aj/data/strings/descriptions.csv"
        },
        {
          "label": "Iron Shell — Ship statistics",
          "url": "https://raw.githubusercontent.com/TechpriestEnginseer/solid-winner4/1.1813aj/data/hulls/ship_data.csv"
        }
      ]
    },
    {
      "title": "Best Mods for Starsector",
      "category": "mods",
      "id": "best-mods",
      "summary": "Choose Nexerelin for a campaign built around diplomacy or Unthemed Weapons Collection for a fresh arsenal. Decide what you want to change before combining them.",
      "stats": [
        "Nexerelin",
        "Unthemed Weapons Collection",
        "Dependencies"
      ],
      "tags": [
        "best mods",
        "Nexerelin",
        "Unthemed Weapons Collection",
        "Dependencies"
      ],
      "sections": [
        {
          "h": "Pick a campaign question",
          "body": "<p>If your question is which faction to back and how to make allies, start with Nexerelin. It adds diplomacy and faction warfare, with options such as randomized core worlds. For a first comparison, try a separate campaign so that you can tell which political changes you enjoy.</p><p>Planning a new sector for its scenery instead? Compare the <a href=\"/mods/unknown-skies/\">star and lighting choices in Unknown Skies</a>.</p>"
        },
        {
          "h": "Pick a fitting question",
          "body": "<p>If you like the political map and want different weapons to try on familiar hulls, my pick is Unthemed Weapons Collection. The listed release also adds fortified caches. Skip it if your aim is a strictly unchanged exploration experience.</p><p>For a reason to keep a favorite ship, look at <a href=\"/mods/starship-legends/\">ship traits and captain loyalty in Starship Legends</a>.</p>"
        },
        {
          "h": "Read the dependency lists separately",
          "body": "<p>For Nexerelin 0.12.3d the catalog lists LazyLib and MagicLib as required. For Unthemed Weapons Collection 0.7.6 it lists Particle Engine as optional. Check your actual release notes before treating a missing library as the cause of a failure.</p><p>Both entries list game version 0.98.5a. Matching that number alone cannot establish that a particular pair of mods works together. For an example from an older game version, see the <a href=\"/mods/iron-shell/\">Iron Shell package check</a>.</p>"
        },
        {
          "h": "Keep a rollback path",
          "body": "<p>Back up your save and record your current game, mods and library versions. Test a new campaign with just one candidate and its requirements. Save and reload that test, then try the feature you chose it for.</p><p>If a second addition breaks the test, restore the earlier combination and use the matching backup. Avoid overwriting your original campaign to find out whether a removal is safe.</p>"
        }
      ],
      "related": [
        {
          "label": "Test weapon flux pressure",
          "href": "/combat/flux-management/"
        },
        {
          "label": "Choose a comparison hull",
          "href": "/ships/best-ships/"
        }
      ],
      "sources": [
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Two catalog releases targeting 0.98.5a. No compatibility testing or ranking by popularity.",
      "references": [
        {
          "label": "Nexerelin catalog description, target build and required libraries",
          "url": "https://starmodder.wispborne.com/mods/nexerelin/"
        },
        {
          "label": "Weapon collection catalog description, build and optional dependency",
          "url": "https://starmodder.wispborne.com/mods/unthemed-weapons-collection/"
        }
      ]
    },
    {
      "category": "guides",
      "id": "colony-guide",
      "title": "Colony Guide",
      "summary": "Before committing the settlers, check the world, price the first industry and make sure the fleet can still get home. Keep your survey supplies separate from the stock you need to found the colony.",
      "stats": [
        "Full survey required",
        "Explore any ruins first",
        "Size 3 at founding"
      ],
      "tags": [
        "Full survey required",
        "Explore any ruins first",
        "Size 3 at founding",
        "Clear the founding requirements",
        "Set aside the settlement cargo",
        "Check the first construction queue",
        "If the monthly result disappoints"
      ],
      "sections": [
        {
          "h": "Clear the founding requirements",
          "body": "<p>Choose a planet without an existing faction market. Complete the survey and explore any ruins. A preliminary survey gives costs and hazard information but leaves the actual deposits unknown. Pick a potential industry only after the full results are in.</p>"
        },
        {
          "h": "Set aside the settlement cargo",
          "body": "<p>In normal mode reserve 1,000 crew, 100 heavy machinery and 200 supplies for founding. In Survival the crew figure stays at 1,000, but machinery rises to 200 and supplies to 500. Budget for fleet operation on top of those numbers.</p><p>For example, a normal-mode expedition that requires 350 crew aboard after settlement should have at least 1,350 before founding. Check the return fuel and supply forecast before accepting. A ship below its crew needs can make the return a bigger problem than the outbound trip.</p>"
        },
        {
          "h": "Check the first construction queue",
          "body": "<p>A new colony starts at size 3 with Population & Infrastructure. A free spaceport is already queued. Leave it in place to avoid the accessibility penalty of having no port. Match the first paid project to the resources you found. On a low-hazard world with farmland, compare farming against the upkeep of heavier industry.</p>"
        },
        {
          "h": "If the monthly result disappoints",
          "body": "<p>Inspect stability and access separately. Stability below 5 costs 20% of income per missing point. At 3 that is a 40% penalty. Low accessibility can restrict trade even at healthy stability. High hazard multiplies upkeep, so a good production figure alone cannot establish profitability.</p><p>If abandoning a small colony, retrieve stored items and equipment installed in industries first. The documented abandonment option is limited to size 4 or smaller.</p>"
        }
      ],
      "related": [
        {
          "label": "Resource Worlds",
          "href": "/maps-sector/resource-worlds/"
        },
        {
          "label": "Cryosleepers",
          "href": "/maps-sector/cryosleepers/"
        },
        {
          "label": "Core Worlds",
          "href": "/maps-sector/core-worlds/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded 0.98.5a settlement and survey references. Farmland detail from 0.98a. Check the selected mode before loading cargo.",
      "references": [
        {
          "label": "Starsector Wiki — Colony",
          "url": "https://starsector.wiki.gg/wiki/Colony"
        },
        {
          "label": "Starsector Wiki — Surveying",
          "url": "https://starsector.wiki.gg/wiki/Surveying"
        },
        {
          "label": "Starsector Wiki — Farming",
          "url": "https://starsector.wiki.gg/wiki/Farming"
        }
      ]
    },
    {
      "category": "guides",
      "id": "flux-warfare",
      "title": "Flux Warfare",
      "summary": "The high bar is only half the story. Read the marker between hard and soft flux before deciding whether to keep firing, lower shields or vent.",
      "stats": [
        "Hard flux sits left of the marker",
        "Upkeep adds soft flux",
        "Overload blocks the triggering hit"
      ],
      "tags": [
        "Hard flux sits left of the marker",
        "Upkeep adds soft flux",
        "Overload blocks the triggering hit",
        "Read the opponent’s recovery",
        "Price the next exchange",
        "Choose the recovery window"
      ],
      "sections": [
        {
          "h": "Read the opponent’s recovery",
          "body": "<p>Soft flux drains even with shields up. Hard flux normally needs the shield down and only starts clearing once soft flux is accounted for. Most projectile hits against shields add hard flux. Ordinary beam hits generally add soft flux, so a beam alone can struggle to make lasting progress against strong dissipation. Flux Shunt and elite Field Modulation allow some hard flux recovery through a raised shield.</p>"
        },
        {
          "h": "Price the next exchange",
          "body": "<p>Suppose your ship dissipates 500 flux per second and pays 100 in shield upkeep. A weapon group producing 450 per second leaves a deficit of 50 per second before incoming hits. Ten seconds of uninterrupted fire adds 500 soft flux at that rate, assuming enough capacity.</p><p>If a 200-damage kinetic projectile hits a shield rated at 0.8 flux per damage, the shield takes double the base damage and adds 320 flux. Leaving room for only 200 would expose you to overload. The triggering hit is still blocked. The next one is the danger.</p>"
        },
        {
          "h": "Choose the recovery window",
          "body": "<p>Stop a high-cost weapon group first if the bar is mostly soft flux. If the marker is already far to the right, disengage enough to lower shields. Active venting doubles normal dissipation and continues until the bar clears. You can move during the vent, but you cannot fight. Back behind cover before starting.</p>"
        }
      ],
      "related": [
        {
          "label": "Battle Positioning",
          "href": "/combat/battle-positioning/"
        },
        {
          "label": "Missile Saturation",
          "href": "/combat/missile-saturation/"
        },
        {
          "label": "Ballistic Weapons",
          "href": "/weapons/ballistic-weapons/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        },
        {
          "label": "Starsector Wiki — Shield",
          "url": "https://starsector.wiki.gg/wiki/Shield"
        }
      ]
    },
    {
      "category": "guides",
      "id": "fleet-doctrine-theory",
      "title": "Fleet Doctrine Theory",
      "summary": "Choose how the fleet will force an opening, then choose who can exploit it. A slow formation needs opponents to come into its guns. A fast formation needs somewhere safe to withdraw after the strike.",
      "stats": [
        "Compare combat speed separately from campaign burn.",
        "Give each ship a target and an exit.",
        "Treat carriers and phase ships as different answers to a stalled line."
      ],
      "tags": [
        "Compare combat speed separately from campaign burn.",
        "Give each ship a target and an exit.",
        "Treat carriers and phase ships as different answers to a stalled line.",
        "Low tech and midline approaches",
        "When high tech changes the plan",
        "Choose a carrier or a phase finisher",
        "Diagnose a failed formation"
      ],
      "sections": [
        {
          "h": "Low tech and midline approaches",
          "body": "<p>A low-tech Dominator puts two large ballistic hardpoints behind heavy armor. Its base top speed is only 30. Give it a lane to cover and another ship to watch the flank. A Burn Drive charge that leaves the escorts behind defeats the point of that formation.</p><p>A midline Eagle trades those large mounts for medium ballistics and energy weapons. Use Maneuvering Jets to adjust the angle of the line. When the Dominator and Eagle fight together, let the slower hull set the advance so the Eagle can respond on either side.</p>"
        },
        {
          "h": "When high tech changes the plan",
          "body": "<p>An Aurora can use Plasma Jets to attack or pull away. Try holding it just outside the main exchange until an enemy turns to face the line. Approach from the exposed side and break away while the ship can still defend itself. If the Aurora has to absorb the opening fire every time, you have assigned the flanker the anchor’s job.</p>"
        },
        {
          "h": "Choose a carrier or a phase finisher",
          "body": "<p>A Heron can send bombers toward a high-flux target while staying behind the line. A phase ship must get into position and decloak before firing. Its cloak avoids weapon hits but builds hard flux. Plan the exit as carefully as the approach.</p>"
        },
        {
          "h": "Diagnose a failed formation",
          "body": "<p>If the fleet disperses, try an escort assignment on the hull enemies keep surrounding. If the formation stays together but never lands a finishing hit, change the strike component first. Keep the rest of the line the same for the next comparison.</p>"
        }
      ],
      "related": [
        {
          "label": "Battle Positioning",
          "href": "/combat/battle-positioning/"
        },
        {
          "label": "Phase Fleets",
          "href": "/fleet-building/phase-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded 0.98.5a hull examples and ordinary phase cloaks. Suggested formations for player fleets, not NPC doctrine slider settings.",
      "references": [
        {
          "label": "Starsector Wiki — Dominator",
          "url": "https://starsector.wiki.gg/wiki/Dominator"
        },
        {
          "label": "Starsector Wiki — Eagle",
          "url": "https://starsector.wiki.gg/wiki/Eagle"
        },
        {
          "label": "Starsector Wiki — Aurora",
          "url": "https://starsector.wiki.gg/wiki/Aurora"
        },
        {
          "label": "Starsector Wiki — Heron",
          "url": "https://starsector.wiki.gg/wiki/Heron"
        },
        {
          "label": "Starsector Wiki — Phase Ship",
          "url": "https://starsector.wiki.gg/wiki/Phase_Ship"
        },
        {
          "label": "Starsector Wiki — Combat Screen",
          "url": "https://starsector.wiki.gg/wiki/Combat_Screen"
        }
      ]
    },
    {
      "category": "guides",
      "id": "ai-manipulation",
      "title": "AI Manipulation",
      "summary": "If an AI captain keeps diving into danger, identify when the turn starts. An early rush, a close approach to fire and a pursuit into reinforcements have different causes.",
      "stats": [
        "Check the approach",
        "Compare officer personalities",
        "Test one weapon group"
      ],
      "tags": [
        "Check the approach",
        "Compare officer personalities",
        "Test one weapon group",
        "A frigate rushes ahead of its support",
        "The captain closes after the main guns open up",
        "Missiles leave too early"
      ],
      "sections": [
        {
          "h": "A frigate rushes ahead of its support",
          "body": "<p>Watch the opening before changing any weapons. If the frigate reaches a dangerous enemy while your heavy ships are still approaching, try an Avoid order on that enemy. Give the slower ships time to establish the line, then reconsider the restriction.</p><p>Compare where the frigate first takes fire with its position in the earlier deployment. A safer opening followed by the same close-range problem later suggests that the first order solved only the timing issue.</p>"
        },
        {
          "h": "The captain closes after the main guns open up",
          "body": "<p>Check the shortest weapon ranges on the refit screen. The documented steady preference considers the shortest non-point-defense weapon. An aggressive personality can also try to bring short-range point defense into play. A ship with long guns and one very short defensive mount is a good candidate for comparison.</p><p>Try the same fit with a steady captain before rebuilding it. If the ship now holds a useful distance, keep that pairing. If it still pushes in, check for a short offensive mount you overlooked. An enemy escort arriving during one trial also changes the threat assessment.</p>"
        },
        {
          "h": "Missiles leave too early",
          "body": "<p>A separate problem is a Sabot fired so far away that its target has time to dodge. The combat guide suggests linking the missile with a shorter-range non-beam energy weapon. Compare launch distance on the same approach with each grouping.</p><p>Keep the change only if the ship still launches when you need it. If the closer weapon seldom comes into play, separating the groups again may be worth the longer missile flight. Avoid changing the captain in the same comparison.</p>"
        }
      ],
      "related": [
        {
          "label": "Officer Training",
          "href": "/skills/officer-training/"
        },
        {
          "label": "Battle Positioning",
          "href": "/combat/battle-positioning/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Fleet orders and AI-controlled combat ships in unmodded 0.98a. Treat these behaviors as tendencies. Later patches and modded AI can change the outcome.",
      "references": [
        {
          "label": "Starsector Wiki — Officer",
          "url": "https://starsector.wiki.gg/wiki/Officer"
        },
        {
          "label": "Starsector Wiki — Combat guide",
          "url": "https://starsector.wiki.gg/wiki/Combat_guide"
        }
      ]
    },
    {
      "category": "guides",
      "id": "officer-min-maxing",
      "title": "Min-Maxing Officers",
      "summary": "Before paying for an elite skill, ask which stat is still limiting this exact fit. An officer can already grant the part of the skill you wanted without the elite upgrade.",
      "stats": [
        "Count weapon ordnance points separately.",
        "A standard officer normally has one elite slot.",
        "Retraining at maximum level can reallocate elite choices."
      ],
      "tags": [
        "Count weapon ordnance points separately.",
        "A standard officer normally has one elite slot.",
        "Retraining at maximum level can reallocate elite choices.",
        "Calculate the value on two hulls",
        "Choose which bonus to promote",
        "Avoid paying to fix an assignment"
      ],
      "sections": [
        {
          "h": "Calculate the value on two hulls",
          "body": "<p>Consider Ordnance Expertise on ships spending 40 and 80 ordnance points on weapons. At 1.5 dissipation per weapon point they gain <strong>60 and 120 flux dissipation per second</strong>. The elite effect adds capacity at 20 per weapon point, giving 800 and 1,600 extra capacity respectively. Do not count hullmods in that budget.</p><p>If the larger ship keeps building flux just from firing, it already has the sustained benefit. More capacity buys time, while a lower-flux battery can change the sustained balance.</p>"
        },
        {
          "h": "Choose which bonus to promote",
          "body": "<p>On a missile ship, ordinary Missile Specialization already doubles base ammo capacity. Elite improves damage and firing rate, with faster ammunition regeneration only for weapons that actually replenish. On an armored cruiser that struggles to turn, elite Impact Mitigation improves maneuverability. Compare that with the base skill’s damage reductions before spending.</p>"
        },
        {
          "h": "Avoid paying to fix an assignment",
          "body": "<p>Try swapping two captains before retraining either. A long-range fit may suit a Cautious officer better than a ship that needs every gun in range. Normal officers have one elite slot. Officer Training and Cybernetic Augmentation each add one, for three together. At maximum level, retraining can redistribute elite choices. Do not plan around replacing the entire learned skill list.</p>"
        }
      ],
      "related": [
        {
          "label": "Officer Training",
          "href": "/skills/officer-training/"
        },
        {
          "label": "Best Combat Skills",
          "href": "/skills/best-combat-skills/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector 0.98a. Standard trainable human officers, no exceptional sleeper officers, mercenaries or cores.",
      "references": [
        {
          "label": "Starsector Wiki — Skills",
          "url": "https://starsector.wiki.gg/wiki/Skills"
        },
        {
          "label": "Starsector Wiki — Officer",
          "url": "https://starsector.wiki.gg/wiki/Officer"
        },
        {
          "label": "Starsector Wiki — Flux",
          "url": "https://starsector.wiki.gg/wiki/Flux"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-ship-tier-list",
      "title": "Best Ship Tier List",
      "summary": "For a mixed fleet with 60 deployment points to spend, my top pair is an Onslaught and an Eagle. Move the Paragon to the top if you already have escorts and need one ship to hold a single approach.",
      "stats": [
        "Ranked for a mixed battle line",
        "60 DP example",
        "Standard hulls only"
      ],
      "tags": [
        "Ranked for a mixed battle line",
        "60 DP example",
        "Standard hulls only",
        "S tier for the line • Eagle and Onslaught",
        "A tier for concentrated defense • Paragon",
        "A tier for mobile support • Heron and Hammerhead",
        "B tier without protection • Sunder"
      ],
      "sections": [
        {
          "h": "S tier for the line • Eagle and Onslaught",
          "body": "<p>The 20 DP Eagle is my first pick because three forward ballistic hardpoints and Maneuvering Jets let it correct its position while supporting a heavier hull. The 40 DP Onslaught gives the line two built-in Thermal Pulse Cannons. Use the Eagle to guard the vulnerable side while the Onslaught keeps its bow toward the threat.</p><p>Availability can change that plan. The Onslaught normally requires a commission to buy at Hegemony military markets. Look carefully at damage on any open-market example before counting it as your anchor.</p>"
        },
        {
          "h": "A tier for concentrated defense • Paragon",
          "body": "<p>The Paragon’s all-around shield and four large energy mounts earn it first place for defending one approach. I rank it lower for scattered fights because it costs all 60 DP. If the enemy can bypass it, there is no second ship in this allowance to turn back.</p>"
        },
        {
          "h": "A tier for mobile support • Heron and Hammerhead",
          "body": "<p>A 20 DP Heron supplies three bays and Targeting Feed. Two 10 DP Hammerheads can bring their forward ballistics to separate targets. With an Eagle, that is another 60 DP group. Choose it for a spread-out fight if you have wings worth fielding.</p>"
        },
        {
          "h": "B tier without protection • Sunder",
          "body": "<p>The 11 DP Sunder earns a promotion when an existing screen protects its large energy mount. With only 250 armor I would not ask it to hold the flank alone. To test an AI assignment, use the refit simulator against the same opponent twice. Compare whether an aggressive officer closes too far with a shorter weapon. A range skill such as Gunnery Implants changes the comparison, so keep officer skills constant when comparing hulls.</p>"
        }
      ],
      "related": [
        {
          "label": "Capital Ships",
          "href": "/ships/capital-ships/"
        },
        {
          "label": "Cruisers",
          "href": "/ships/cruisers/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Editorial ranking for standard 0.98.5a hulls. Officer, skill and refit references describe 0.98a. Simulator exercises are suggestions.",
      "references": [
        {
          "label": "Starsector Wiki — Eagle",
          "url": "https://starsector.wiki.gg/wiki/Eagle"
        },
        {
          "label": "Starsector Wiki — Onslaught",
          "url": "https://starsector.wiki.gg/wiki/Onslaught"
        },
        {
          "label": "Starsector Wiki — Paragon",
          "url": "https://starsector.wiki.gg/wiki/Paragon"
        },
        {
          "label": "Starsector Wiki — Heron",
          "url": "https://starsector.wiki.gg/wiki/Heron"
        },
        {
          "label": "Starsector Wiki — Hammerhead",
          "url": "https://starsector.wiki.gg/wiki/Hammerhead"
        },
        {
          "label": "Starsector Wiki — Sunder",
          "url": "https://starsector.wiki.gg/wiki/Sunder"
        },
        {
          "label": "Starsector Wiki — Officers",
          "url": "https://starsector.wiki.gg/wiki/Officers"
        },
        {
          "label": "Starsector Wiki — Gunnery Implants",
          "url": "https://starsector.wiki.gg/wiki/Gunnery_Implants"
        },
        {
          "label": "Starsector Wiki — Refit Screen",
          "url": "https://starsector.wiki.gg/wiki/Refit_Screen"
        }
      ]
    },
    {
      "category": "maps-sector",
      "id": "core-worlds",
      "title": "Core Worlds",
      "summary": "Use the Core Worlds as a set of return points. Mark a place to store cargo, a market where you can resupply and the next story destination separately.",
      "stats": [
        "Corvus offers free storage",
        "Galatia Academy has no market",
        "Empty systems may be claimed"
      ],
      "tags": [
        "Corvus offers free storage",
        "Galatia Academy has no market",
        "Empty systems may be claimed",
        "Build a home circuit",
        "Distinguish a depot from a destination",
        "Before choosing a Core colony"
      ],
      "sections": [
        {
          "h": "Build a home circuit",
          "body": "<p>The Core contains the starting markets and a fixed group of named systems. The fringe is generated around it. For an early expedition, choose a market where you can buy fuel, then unload spare equipment at an abandoned base. In Corvus, look for the Abandoned Terraforming Platform around Asharu.</p>"
        },
        {
          "h": "Distinguish a depot from a destination",
          "body": "<p>The Abandoned Astropolis in Mayasura and the Abandoned Siphon Station in Yma also offer free storage. These bases have already been stripped. Use them to park cargo rather than expecting another salvage haul.</p><p>For Academy work, plan a separate supply stop before arriving at Galatia Academy. The Academy advances a major quest line but has no market. If you need both storage and a gate for a later run, check Corvus first.</p>"
        },
        {
          "h": "Before choosing a Core colony",
          "body": "<p>An uninhabited system can still have an owner. Penelope’s Star is claimed by the Luddic Church. Duzahk is claimed by the Hegemony. Check claims before moving settlement cargo, and compare a less convenient fringe site if you want to avoid that dispute.</p>"
        }
      ],
      "related": [
        {
          "label": "Gates",
          "href": "/maps-sector/gates/"
        },
        {
          "label": "Trading Guide",
          "href": "/economy/trading-guide/"
        },
        {
          "label": "Colony Guide",
          "href": "/guides/colony-guide/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Core Worlds",
          "url": "https://starsector.wiki.gg/wiki/Core_Worlds"
        },
        {
          "label": "Starsector Wiki — Abandoned Base",
          "url": "https://starsector.wiki.gg/wiki/Abandoned_Base"
        },
        {
          "label": "Starsector Wiki — Gates",
          "url": "https://starsector.wiki.gg/wiki/Gates"
        }
      ]
    },
    {
      "category": "maps-sector",
      "id": "hyperspace",
      "title": "Hyperspace",
      "summary": "Pick the jump point closest to the part of the system you need, then check the cost of getting back. A short route on the sector map can still leave a long flight inside the system.",
      "stats": [
        "Hover fuel and press F1",
        "Check inner and fringe exits",
        "Save a return reserve"
      ],
      "tags": [
        "Hover fuel and press F1",
        "Check inner and fringe exits",
        "Save a return reserve",
        "Choose the right arrival",
        "Work out a turnaround point",
        "Recognize a shortcut that costs more",
        "If the tanks run dry"
      ],
      "sections": [
        {
          "h": "Choose the right arrival",
          "body": "<p>Use a jump point to leave normal space. The outbound jump costs as much fuel as one light-year of travel. At the other end, open the system map before entering. An inner jump point can put you close to the star, even inside a giant star’s corona. Try a fringe arrival for a destination near the edge.</p>"
        },
        {
          "h": "Work out a turnaround point",
          "body": "<p>Hover over the fuel display and press F1 for the ship breakdown. Suppose the fleet uses 6 fuel per light-year and you plan to fly 12 light-years each way. The two straight legs cost 144 fuel. Add 12 for the two ordinary outbound jumps, one from each system. With 180 aboard, only 24 remain for course changes and other stops.</p>"
        },
        {
          "h": "Recognize a shortcut that costs more",
          "body": "<p>A slipstream pushes the fleet along its course and cuts fuel use while inside. Steer through its bends, and leave when the exit would carry you away from the destination. For a short detour, compare the extra distance to the fuel saved before committing.</p>"
        },
        {
          "h": "If the tanks run dry",
          "body": "<p>In hyperspace an empty fleet drifts toward a gravity well and drops into normal space. Look for salvage or consider a distress call if there is no market. Neither is a dependable fuel reserve.</p>"
        }
      ],
      "related": [
        {
          "label": "Hyperspace Storms",
          "href": "/exploration/hyperspace-storms/"
        },
        {
          "label": "Gates",
          "href": "/maps-sector/gates/"
        },
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded Starsector. Mechanics follow the 0.98a wiki tables. Check later builds and modded values in game.",
      "references": [
        {
          "label": "Starsector Wiki — Hyperspace",
          "url": "https://starsector.wiki.gg/wiki/Hyperspace"
        }
      ]
    },
    {
      "category": "maps-sector",
      "id": "gates",
      "title": "Gates",
      "summary": "A gate showing up in Intel means you found it. To travel through it, you need the campaign device and a scanned gate at both ends.",
      "stats": [
        "Intel → Gates",
        "Six mission scans",
        "Manual gate travel"
      ],
      "tags": [
        "Intel → Gates",
        "Six mission scans",
        "Manual gate travel",
        "Before the Academy mission",
        "Which scans count?",
        "Plan the trip after the unlock"
      ],
      "sections": [
        {
          "h": "Before the Academy mission",
          "body": "<p>Entering a system with a gate adds it to Intel under Gates. Save those locations for later. On the fringe, look around the ring for derelicts and a possible debris field. Finding a gate early makes a useful salvage stop even while the ring is silent.</p>"
        },
        {
          "h": "Which scans count?",
          "body": "<p>Story spoilers follow. Once At The Gates has started, visit and scan six gates for the mission. Galatia has already been scanned at that stage and adds nothing to the count. Corvus, Askonia, Aztlan, Canaan, Magec and Thule are six possible Core systems. Check local conditions before treating any scan as a quick stop. Interference can interrupt the job.</p>"
        },
        {
          "h": "Plan the trip after the unlock",
          "body": "<p>With the Janus Device, use a scanned origin and select a scanned destination. Check the gate icon in Intel if one is missing. Fly to the ring yourself. Ordinary course plotting will not automatically route through the network.</p><p>The jump is instantaneous and costs half the fuel of the same straight-line trip through hyperspace. A 120-fuel crossing becomes 60 through the gates. Compare the time to reach the ring and then your destination, especially when both are far from the gates.</p>"
        }
      ],
      "related": [
        {
          "label": "Core Worlds",
          "href": "/maps-sector/core-worlds/"
        },
        {
          "label": "Hyperspace",
          "href": "/maps-sector/hyperspace/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded campaign, gate mechanics documented for 0.98a. Includes Galatia Academy plot spoilers.",
      "references": [
        {
          "label": "Starsector Wiki — Gates",
          "url": "https://starsector.wiki.gg/wiki/Gates"
        },
        {
          "label": "Starsector Wiki — At The Gates",
          "url": "https://starsector.wiki.gg/wiki/At_The_Gates"
        }
      ]
    },
    {
      "category": "maps-sector",
      "id": "resource-worlds",
      "title": "Resource Worlds",
      "summary": "Use a free preliminary survey to screen for cost. Pay for the full survey when you need to know what a planet can produce. A low hazard rating alone cannot tell you whether there is farmland or ore.",
      "stats": [
        "Preliminary survey shows hazard",
        "Full survey reveals deposits",
        "One mine works multiple resources"
      ],
      "tags": [
        "Preliminary survey shows hazard",
        "Full survey reveals deposits",
        "One mine works multiple resources",
        "Screen a system before spending supplies",
        "Choose a world for a specific industry",
        "Put upkeep beside the deposit list"
      ],
      "sections": [
        {
          "h": "Screen a system before spending supplies",
          "body": "<p>Approach an uninhabited planet or moon and select Perform a survey. The preliminary view shows hazard conditions and what the full survey would require. If you are low on supplies, compare several preliminary results first. Missing deposit details at this stage tell you nothing about how rich the ground is.</p>"
        },
        {
          "h": "Choose a world for a specific industry",
          "body": "<p>For a food colony, check for farmland. On water worlds look at aquaculture instead and plan for its additional machinery demand. For mining, compare ore, transplutonic ore, volatiles and organics. A single mining industry can work all deposits present on that planet. A world with three listed resources may solve several supply problems at once.</p>"
        },
        {
          "h": "Put upkeep beside the deposit list",
          "body": "<p>Suppose the same structures have a combined base upkeep of 12,000 credits. At 125% hazard that becomes 15,000. At 200% it becomes 24,000. The more hazardous world needs to justify 9,000 extra credits in upkeep for each billing period.</p><p>Before choosing the richer site, check accessibility. If you cannot export enough of the extra production, a lower-cost world may be the better first investment.</p>"
        }
      ],
      "related": [
        {
          "label": "Colony Guide",
          "href": "/guides/colony-guide/"
        },
        {
          "label": "Cryosleepers",
          "href": "/maps-sector/cryosleepers/"
        },
        {
          "label": "Exploration Fleets",
          "href": "/fleet-building/exploration-fleets/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded campaign. Survey and colony rules follow the 0.98.5a references. Industry details use 0.98a documentation.",
      "references": [
        {
          "label": "Starsector Wiki — Surveying",
          "url": "https://starsector.wiki.gg/wiki/Surveying"
        },
        {
          "label": "Starsector Wiki — Mining",
          "url": "https://starsector.wiki.gg/wiki/Mining"
        },
        {
          "label": "Starsector Wiki — Farming",
          "url": "https://starsector.wiki.gg/wiki/Farming"
        },
        {
          "label": "Starsector Wiki — Colony",
          "url": "https://starsector.wiki.gg/wiki/Colony"
        }
      ]
    },
    {
      "category": "maps-sector",
      "id": "cryosleepers",
      "title": "Cryosleepers",
      "summary": "Mark the cryosleeper’s system before choosing a colony. You can build toward the ship, but you cannot tow it toward a settlement you already own.",
      "stats": [
        "Guardian encounter",
        "Explore the vessel after combat",
        "Check the 10 light-year radius"
      ],
      "tags": [
        "Guardian encounter",
        "Explore the vessel after combat",
        "Check the 10 light-year radius",
        "Save a return point",
        "Finish both steps",
        "Price the growth opportunity"
      ],
      "sections": [
        {
          "h": "Save a return point",
          "body": "<p>Interact with the Domain-era cryosleeper and look for its entry under Fleet Log in Intel. The vessel stays in place. If your surveying fleet is unprepared for a Guardian capital ship, record the location and come back with a combat fleet.</p>"
        },
        {
          "h": "Finish both steps",
          "body": "<p>Defeating the Guardian is only the first step. Return to the derelict and explore it. Then check colonies within 10 light-years of its system for the Cryorevival Facility. If the building is missing, check both the distance and whether you actually visited the ship after the battle.</p>"
        },
        {
          "h": "Price the growth opportunity",
          "body": "<p>The facility increases population growth and costs 300,000 credits to build over 60 days. If two colonies qualify, each needs its own construction budget. Building both would commit 600,000 credits before upkeep. I would start with the colony that needs growth most and fund its basic services first.</p><p>For a new settlement, compare hazard and access before choosing the closest world. The growth opportunity does not remove the cost of running the colony.</p>"
        }
      ],
      "related": [
        {
          "label": "Colony Guide",
          "href": "/guides/colony-guide/"
        },
        {
          "label": "Resource Worlds",
          "href": "/maps-sector/resource-worlds/"
        }
      ],
      "sources": [
        "wikiGG",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded 0.98a cryosleeper references. Encounter spoilers. Growth estimates are omitted because the references differ on distance scaling.",
      "references": [
        {
          "label": "Starsector Wiki — Cryosleeper",
          "url": "https://starsector.wiki.gg/wiki/Cryosleeper"
        },
        {
          "label": "Starsector Wiki — Cryorevival Facility",
          "url": "https://starsector.wiki.gg/wiki/Cryorevival_Facility"
        },
        {
          "label": "Starsector Wiki — Colony",
          "url": "https://starsector.wiki.gg/wiki/Colony"
        }
      ]
    },
    {
      "category": "patch-notes",
      "id": "patch-notes",
      "title": "Patch Notes for Starsector 0.98.5a",
      "summary": "Track the Sindrian Diktat release and RC10, and learn what to check if an older campaign stopped loading in RC8.",
      "stats": [
        "0.98.5a",
        "RC8 saves",
        "RC10 hotfix",
        "Survival mode"
      ],
      "tags": [
        "0.98.5a",
        "RC8 saves",
        "RC10 hotfix",
        "Survival mode"
      ],
      "sections": [
        {
          "h": "December 8, 2026 · What RC10 changed",
          "body": "<p>Alexander Mosolov described <a href=\"https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o\">0.98.5a-RC10</a> as a collection of fixes. If you came back for the Sindrian Diktat story, skip to the November release below. If you are comparing two reports of a bug, check the letters and number after the dash.</p><p><strong>Example.</strong> A player on 0.98.5a-RC10 can load a campaign that failed on RC8. Both players might call their version “0.98.5a”. Ask which build wrote the save and which tried to open it before comparing mod lists.</p>"
        },
        {
          "h": "November 23, 2026 · Which saves failed in RC8?",
          "body": "<p>The <a href=\"https://bsky.app/profile/amosolov.bsky.social/post/3n2ytandozc26\">developer’s save fix</a> concerned some saves written by an earlier hotfix that would fail to load in RC8. The announcement prints “0.95a-RC9” in its opening line. That version differs from the November release and December hotfix announcements, so check the exact version in your installation.</p><ul><li><strong>Earlier save fails only in RC8.</strong> Keep the original untouched. Test a copy on a later build supported by your mods, keeping the mod versions the same where possible.</li><li><strong>The game fails before you choose a save.</strong> That falls outside the reported symptom. Start with the <a href=\"/patch-notes/mod-compatibility/\">launch and dependency checks</a>.</li></ul>"
        },
        {
          "h": "November 11, 2026 · Diktat story and Survival mode",
          "body": "<p>The <a href=\"https://bsky.app/profile/amosolov.bsky.social/post/3n22l5odtbc2x\">0.98.5a release announcement</a> introduced the decision about the fate of the Sindrian Diktat and the new Survival mode. That dates both features to November. You can confirm the version without reading a walkthrough or learning the outcome of the story.</p>"
        }
      ],
      "related": [
        {
          "label": "Sindrian Diktat",
          "href": "/factions/sindrian-diktat/"
        },
        {
          "label": "Mod compatibility",
          "href": "/patch-notes/mod-compatibility/"
        }
      ],
      "lastUpdated": "2026-12-21",
      "releaseSources": [
        {
          "label": "Alexander Mosolov · RC10 announcement",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o"
        },
        {
          "label": "Alexander Mosolov · RC8 save issue and fix",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n2ytandozc26"
        },
        {
          "label": "Alexander Mosolov · 0.98.5a release",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n22l5odtbc2x"
        },
        {
          "label": "Fractal Softworks · Full patch notes",
          "url": "https://fractalsoftworks.com/forum/index.php?topic=35147.0"
        }
      ]
    },
    {
      "category": "patch-notes",
      "id": "mod-compatibility",
      "title": "Mod Compatibility Checks for 0.98.5a",
      "summary": "Distinguish an RC8 loading problem from a mod dependency issue and keep a working campaign while you test a hotfix.",
      "stats": [
        "0.98.5a",
        "RC8",
        "RC10",
        "Save recovery"
      ],
      "tags": [
        "0.98.5a",
        "RC8",
        "RC10",
        "Save recovery"
      ],
      "sections": [
        {
          "h": "Keep one working setup",
          "body": "<p>Before changing anything, copy your saves to a separate location and keep the installation that last opened them. Record the full build string, enabled mods and library versions. Check each mod author’s release notes for the target build, required libraries and any instruction to start a new campaign.</p><p>If a mod requires a new game, keep your ongoing run on the old setup. If support is unclear, pause the upgrade. A clean launch alone cannot tell you whether the mod can read your old campaign.</p>"
        },
        {
          "h": "Find the first step that fails",
          "body": "<ol><li><strong>Launch with the proposed mod list.</strong> If the game stops here, record the first error. For a named dependency, compare the installed version with the one the mod author requires. Repeat the launch after changing just that dependency when supported.</li><li><strong>Start a temporary campaign.</strong> If it fails, leave your old save alone. You have a failure you can reproduce without it. Compare your enabled mods and libraries against the working setup.</li><li><strong>Open a copy of the old campaign.</strong> If this alone fails, check the RC8 case below. If it opens, inspect a familiar modded ship or market. Save to a fresh slot and reload it. Keep your backup even if this short test passes.</li></ol>"
        },
        {
          "h": "Does the RC8 save fix apply?",
          "body": "<p>On November 23, 2026, <a href=\"https://bsky.app/profile/amosolov.bsky.social/post/3n2ytandozc26\">Mosolov reported a fix</a> for certain saves from an earlier hotfix that would fail to load in RC8. If that matches your test, try a fresh copy on a supported later build. <a href=\"https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o\">0.98.5a-RC10</a> is one later release. Check the <a href=\"/patch-notes/patch-notes/\">version discrepancy in the announcement</a> before choosing a download.</p>"
        },
        {
          "h": "Example report for a mod author",
          "body": "<p>“My temporary campaign starts, but a copy of my existing campaign fails while loading. I changed only the game build. The same save still opens on the original installation.”</p><p>Replace the example with your actual results. Add the two build strings, mod and library versions, the first error and the last successful step. If you had to update several mods together, list the whole group so nobody mistakes the result for a test of just one mod.</p>"
        }
      ],
      "related": [
        {
          "label": "Patch notes",
          "href": "/patch-notes/patch-notes/"
        },
        {
          "label": "Mod guides",
          "href": "/mods/"
        }
      ],
      "lastUpdated": "2026-12-21",
      "releaseSources": [
        {
          "label": "Alexander Mosolov · RC10 announcement",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n46nqs5fz22o"
        },
        {
          "label": "Alexander Mosolov · RC8 save issue and fix",
          "url": "https://bsky.app/profile/amosolov.bsky.social/post/3n2ytandozc26"
        }
      ]
    }
  ]
};
