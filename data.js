/* The Game Awards 2026 nominees and Joyverso event configuration. */
const base = "https://assets.thegameawards.com/2026/11/";
const images = {
  firstLight:"b9d57394-007_first_light.jpg", control:"21d32aee-control_resonant.jpg", gta:"5671c9cc-gta6.jpg",
  phantom:"61063a23-phantom_blade_zero.jpg", reRequiem:"f9d5ddf9-resident_evil_requiem.jpg", zelda:"c0793816-zelda_ocarinaoftime.jpg",
  pragmata:"d3b60446-pragamata.jpg", dawnwalker:"3fa54af1-the_blood_of_dawnwalker.jpg", mouse:"517f8a9e-mouse_pi_for_hire.jpg",
  ace:"f4ba04c5-ace_combat_8.png", mixtape:"6afc58a8-mixtape.jpg", racer:"e0c45790-star_wars_galactic_racer.jpg",
  bigWalk:"f9695ebf-bigwalk.jpg", cairn:"72219057-cairn.jpg", forever:"43d541f6-forever_ago.jpg", life:"98c8afb7-life_is_strange.jpg", lily:"495c092b-lilys_world.jpg",
  ac:"478a1c08-assassins_creed.jpg", forza:"655549a4-forza_horizon-6.jpg", gears:"df3ed8b4-gears_eday.jpg", wolverine:"614174ec-marvel_wolverine.jpg", rhythm:"6a7488c1-rhythm_heaven_groove.jpg",
  arc:"b936636d-arc_raiders.png", ff14:"a70d1b69-final_fantasy_14.jpg", fortnite:"c743d422-fortnite.jpg", noMans:"ad38ce96-no_mans_sky.jpg", witcher3:"2521a33b-the_witcher_3.jpg",
  crimson:"7d8ba7b5-crimson_desert.jpg", helldivers:"806cfdfc-helldivers_2.jpg", warframe:"d6c261e8-warframe.jpg", denshattack:"0c2884ea-deshattack.jpg", mewgenics:"fbc5181a-mewgenics.jpg", mina:"bee57cc4-mina_the_hollower.jpg",
  dressmaker:"97eb4625-dressmaker.jpg", esoteric:"619e4643-esoteric_ebb.jpg", orbitals:"0f39b672-orbitals.jpg", replaced:"de54c2d1-replaced.jpg", silverPines:"4fbc698d-silver_pines.jpg",
  arknights:"9b0023fc-arknights_endfield.jpg", mhOutlanders:"c9b2debe-mho-tga-voting.png", neverness:"a173b7c8-netherness_to_everness.jpg", pokemonChampions:"9a6245db-pokemon_champions.jpg", whereWinds:"f7db1878-where_winds_meet.jpg",
  forefront:"afe27419-forefront.jpg", radius:"c2239f00-into_the_radius.jpg", littleVR:"406090d9-little_nightmares_vr.jpg", tmnt:"95f87839-tmnt_empirecity.jpg", thiefVR:"62089551-thiefvr.jpg",
  onimusha:"bcc5f70d-onimusha.jpg", saros:"0f863916-saros.jpg", ffResonance:"cd30664a-final_fantasy_resonance.jpg", fireEmblem:"b5281b24-fire_emblem_fortunes_weave.jpg", mhStories:"a1cd3b39-monster_hunter_stories_3.jpg", trails:"05e269eb-trails_in_the_sky_2nd_chapter.jpg",
  x2ko:"4c7e6286-2xko.jpg", avatar:"3926746c-avatar_legends.jpg", invincible:"442a275c-invincible_vs.jpg", tokon:"be63a0db-marvel_tokon.jpg", myHero:"f87fa82b-my_hero_academia.jpg",
  lego:"f2fd6413-lego_batman.jpg", sports:"48b9b463-nintendo_switch_sports.jpg", pokopia:"67045a9f-pokemon_pokoipa.jpg", yoshi:"edd23760-yoshi_mysterious.jpg", zoo:"2b3402d7-planet_zoo_2.jpg", slay:"e0314365-slay_the_spire_2.jpg", zero:"7a0b949d-star_wars_zero_company.jpg",
  fc27:"de75cf09-easports_fc27.jpg", screamer:"3768e42e-screamer.jpg", cod:"943356a3-call_of_duty_mw4.jpg", marathon:"b9079289-marathon.jpg", chameleon:"46e509f9-mecha_chamellion.jpg",
  cyberpunk:"5eece593-cyberpunk_edgerunners.jpg", fallout:"0b5653da-fallout_season2.jpg", mk2:"fc1d0ca0-mortal_kombat_2.jpg", reMovie:"b3549f46-resident_evil_movie.jpg", marioMovie:"488b3aa3-super_mario_galaxy_movie.jpg",
  dream:"bca39743-tga_usercreation_dreamofsilence.jpg", aeronautics:"cf34ae55-create_aeronautics_official_art_downscaled.png", nopixel:"2aab8013-tga_usercreation_nopixelv.jpg", droid:"9c849259-tga_usercreation_droid_tycoon.jpg", ttk:"c273cc87-tga_usercreation_ttk.jpg",
  cs2:"0982c164-counter_strike_2.jpg", dota2:"90d5656c-dota2.jpg", league:"4daa61c0-league_of_legends.jpg", mlbb:"341516ec-mobile_legends_bang_bang.jpg", valorant:"143d5357-valorant.jpg",
  fable:"acbb45ad-fable.jpg", ff7:"adbe9fcc-final_fantasy_vii.jpg", godWar:"bd0064d0-godofwar_laufey.jpg", reVeronica:"665bd946-resident_evil_veronica.jpg", witcher4:"de7e6a44-the_witcher_4.jpg"
};
const art = key => key ? base + images[key] : "";
const n = (name, key) => ({ name, image: art(key) });
const c = (id, name, nominees) => ({ id, name, nominees });
const raw = [
 ["game-of-the-year","Game of the Year",[["007 First Light","firstLight"],["Control Resonant","control"],["Grand Theft Auto VI","gta"],["Phantom Blade Zero","phantom"],["Resident Evil Requiem","reRequiem"],["The Legend of Zelda: Ocarina of Time","zelda"]]],
 ["best-game-direction","Best Game Direction",[["Control Resonant","control"],["Grand Theft Auto VI","gta"],["Phantom Blade Zero","phantom"],["Pragmata","pragmata"],["Resident Evil Requiem","reRequiem"]]],
 ["best-narrative","Best Narrative",[["007 First Light","firstLight"],["Control Resonant","control"],["Grand Theft Auto VI","gta"],["Resident Evil Requiem","reRequiem"],["The Blood of Dawnwalker","dawnwalker"]]],
 ["best-art-direction","Best Art Direction",[["Control Resonant","control"],["Grand Theft Auto VI","gta"],["Mouse: P.I. For Hire","mouse"],["Phantom Blade Zero","phantom"],["The Legend of Zelda: Ocarina of Time","zelda"]]],
 ["best-score-and-music","Best Score and Music",[["Ace Combat 8: Wings of Theve","ace"],["Grand Theft Auto VI","gta"],["Mixtape","mixtape"],["Phantom Blade Zero","phantom"],["The Legend of Zelda: Ocarina of Time","zelda"]]],
 ["best-audio-design","Best Audio Design",[["Ace Combat 8: Wings of Theve","ace"],["Control Resonant","control"],["Grand Theft Auto VI","gta"],["Resident Evil Requiem","reRequiem"],["Star Wars: Galactic Racer","racer"]]],
 ["best-performance","Best Performance",[["Angela Santâ€™Albano â€” Resident Evil Requiem","reRequiem"],["Liam McIntyre â€” Marvelâ€™s Wolverine","wolverine"],["Manni L. Perez â€” Grand Theft Auto VI","gta"],["Patrick Gibson â€” 007 First Light","firstLight"],["Rahul Kohli â€” Saros","saros"]]],
 ["games-for-impact","Games for Impact",[["Big Walk","bigWalk"],["Cairn","cairn"],["Forever Ago","forever"],["Life is Strange: Reunion","life"],["Lilyâ€™s World XD","lily"],["Mixtape","mixtape"]]],
 ["innovation-in-accessibility","Innovation in Accessibility",[["Assassinâ€™s Creed Black Flag Resynced","ac"],["Forza Horizon 6","forza"],["Gears of War: E-Day","gears"],["Marvelâ€™s Wolverine","wolverine"],["Rhythm Heaven Groove","rhythm"]]],
 ["best-ongoing-game","Best Ongoing",[["Arc Raiders","arc"],["Final Fantasy XIV","ff14"],["Fortnite","fortnite"],["No Manâ€™s Sky","noMans"],["The Witcher 3: Wild Hunt","witcher3"]]],
 ["best-community-support","Best Community Support",[["Crimson Desert","crimson"],["Helldivers 2","helldivers"],["No Manâ€™s Sky","noMans"],["The Witcher 3: Wild Hunt","witcher3"],["Warframe","warframe"]]],
 ["best-independent-game","Best Independent Game",[["Big Walk","bigWalk"],["Cairn","cairn"],["Denshattack!","denshattack"],["Mewgenics","mewgenics"],["Mina the Hollower","mina"]]],
 ["best-debut-indie-game","Best Debut Indie Game",[["Dressmaker","dressmaker"],["Esoteric Ebb","esoteric"],["Orbitals","orbitals"],["Replaced","replaced"],["Silver Pines","silverPines"]]],
 ["best-mobile-game","Best Mobile Game",[["Arknights: Endfield","arknights"],["Monster Hunter Outlanders","mhOutlanders"],["Neverness to Everness","neverness"],["PokÃ©mon Champions","pokemonChampions"],["Where Winds Meet","whereWinds"]]],
 ["best-vr-ar","Best VR / AR",[["Forefront","forefront"],["Into the Radius 2","radius"],["Little Nightmares VR: Altered Echoes","littleVR"],["Teenage Mutant Ninja Turtles: Empire City","tmnt"],["Thief VR: Legacy of Shadow","thiefVR"]]],
 ["best-action-game","Best Action Game",[["Ace Combat 8: Wings of Theve","ace"],["Gears of War: E-Day","gears"],["Onimusha: Way of the Sword","onimusha"],["Phantom Blade Zero","phantom"],["Saros","saros"]]],
 ["best-action-adventure","Best Action / Adventure",[["007 First Light","firstLight"],["Control Resonant","control"],["Grand Theft Auto VI","gta"],["Pragmata","pragmata"],["Resident Evil Requiem","reRequiem"],["The Legend of Zelda: Ocarina of Time","zelda"]]],
 ["best-role-playing","Best Role Playing",[["Final Fantasy Resonance","ffResonance"],["Fire Emblem: Fortuneâ€™s Weave","fireEmblem"],["Monster Hunter Stories 3: Twisted Reflection","mhStories"],["The Blood of Dawnwalker","dawnwalker"],["Trails in the Sky 2nd Chapter","trails"]]],
 ["best-fighting-game","Best Fighting",[["2XKO","x2ko"],["Avatar Legends: The Fighting Game","avatar"],["Invincible VS","invincible"],["Marvel TÅkon: Fighting Souls","tokon"],["My Hero Academia: Allâ€™s Justice","myHero"]]],
 ["best-family-game","Best Family",[["Big Walk","bigWalk"],["LEGO Batman: Legacy of the Dark Knight","lego"],["Nintendo Switch Sports Resort","sports"],["PokÃ©mon Pokopia","pokopia"],["Yoshi and the Mysterious Book","yoshi"]]],
 ["best-sim-strategy","Best Sim / Strategy",[["Mewgenics","mewgenics"],["Planet Zoo 2","zoo"],["PokÃ©mon Pokopia","pokopia"],["Slay the Spire II","slay"],["Star Wars Zero Company","zero"]]],
 ["best-sports-racing","Best Sports / Racing",[["EA Sports FC 27","fc27"],["Forza Horizon 6","forza"],["Nintendo Switch Sports Resort","sports"],["Screamer","screamer"],["Star Wars: Galactic Racer","racer"]]],
 ["best-multiplayer-game","Best Multiplayer",[["Big Walk","bigWalk"],["Call of Duty: Modern Warfare 4","cod"],["Gears of War: E-Day","gears"],["Marathon","marathon"],["Meccha Chameleon","chameleon"],["Orbitals","orbitals"]]],
 ["best-adaptation","Best Adaptation",[["Cyberpunk: Edgerunners 2","cyberpunk"],["Fallout (Season 2)","fallout"],["Mortal Kombat II","mk2"],["Resident Evil","reMovie"],["The Super Mario Galaxy Movie","marioMovie"]]],
 ["best-user-creation","Best User Creation",[["A Dream of Silence: Revamped (Baldurâ€™s Gate 3)","dream"],["Create Aeronautics (Minecraft)","aeronautics"],["Nopixel V (GTA Online)","nopixel"],["Star Wars Droid Tycoon (Fortnite)","droid"],["TTK (Roblox)","ttk"]]],
 ["content-creator-of-the-year","Content Creator of the Year",[["CDawg"],["Cellbit"],["IShowSpeed"],["lilsimsie"],["ohnePixel"]]],
 ["best-esports-athlete","Best Esports Athlete",[["Chovy"],["donk"],["erde"],["Yatoro"],["ZywOo"]]],
 ["best-esports-game","Best Esports Game",[["Counter-Strike 2","cs2"],["Dota 2","dota2"],["League of Legends","league"],["Mobile Legends: Bang Bang","mlbb"],["Valorant","valorant"]]],
 ["best-esports-team","Best Esports Team",[["Gen.G â€” League of Legends","league"],["LOUD â€” Valorant","valorant"],["Team Falcons â€” Counter-Strike 2","cs2"],["Team Falcons â€” Rocket League","racer"],["Team Spirit â€” Dota 2","dota2"],["Team Vitality â€” Counter-Strike 2","cs2"]]],
 ["most-anticipated-game","Most Anticipated Game",[["Fable","fable"],["Final Fantasy VII Revelation","ff7"],["God of War: Laufey","godWar"],["Resident Evil Veronica","reVeronica"],["The Witcher 4","witcher4"]]]
];
window.GAME_AWARDS_CONFIG = {
  editionLabel:"JOYVERSO Â· TGA 2026",
  event:{title:"BolÃ£o do Joyverso",location:"Discord do Joyverso",date:"Quinta-feira, 10 de dezembro Â· 21h30 em ponto"},
  visual:{
    enidImage:"https://dnm.nflximg.net/api/v6/a01MIaQTUgSJoLaS_OCn68Eg3hU/AAAAQbyWBf6yzDn5heNbU0soO3-PYSBGA58949C275E-6-DWWhEsxxtpYhiirkW-ElfZ_NuHaP1R_0GQcXrqX2VKlCDJCTfPiNL7ILmpPN6JaGzvqQQtsC5WlIo8fkGC5k6p-x-U6nX3IakIW8G4voek6LT3bnc.jpg?r=ca5",
    aceCombatImage:art("ace"), gtaImage:art("gta")
  },
  scoring:{category:1,extra:2,extraLimit:3},
  categories:raw.map(([id,name,list])=>c(id,name,list.map(([title,key])=>n(title,key)))),
  extraBets:["Kojima no palco apresentando algum jogo","Trailer de Intergalactic da Naughty Dog","Final Fantasy XVII anunciado","Gameplay de The Witcher 4","Elden Ring 2","Jogo novo Souls da FromSoftware anunciado","Jogo novo surpresa da Capcom anunciado","Trailer com gameplay de Persona 6","Trailer com gameplay de Knights of the Old Republic Remake","Injustice 3 anunciado"],
  submission:{endpointUrl:"https://script.google.com/macros/s/AKfycbz7OVvZDAEDfaU56ZPKCzxSJgUEc7KQExG7V-BHdGCAn2Dei0eX5G7D8esfE-BK-kmX7w/exec",successField:"ok"}
};

