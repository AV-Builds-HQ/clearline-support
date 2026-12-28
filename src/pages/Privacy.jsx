import { MESSAGE } from '../site.js';

export default function Privacy() {
  return (
    <main id="main" className="page">
      <h1>Privacy policy</h1>
      <p className="date">Last updated: 27 December 2026</p>
      <p><strong>Clearline keeps your progress on our server under a random player number, not your name or email.</strong> Some versions of the game show ads from Google, explained below. We never give Google your progress or player number, and we do not sell anything about you. You can still play without an internet connection.</p>
      <p>This policy covers the Clearline: Arrow Puzzle game. In it, "we" means the developer of Clearline.</p>
      <h2>What we keep on our server</h2>
      <p>When you play with an internet connection, the game makes a guest account for you by itself. We keep:</p>
      <ul>
        <li>a random player number, when it was made and the days you played</li>
        <li>whether you play on Android or iPhone, the version of the game and the country you connect from</li>
        <li>your progress: level, stars, coins, hints, themes, quests, daily goal, streak and daily gifts</li>
        <li>your daily challenge games: when you started and finished, your taps on the board, mistakes and time</li>
        <li>the player name we made up for you, such as "Brave Kite 482"</li>
        <li>in versions with ads: which ads you saw in the game, when, and what each one earned us</li>
        <li>if you connect Google Play Games or Game Center, the player ID that service uses for you in this game</li>
      </ul>
      <p>We use this to save your progress, bring it to another phone, show the rankings and stop cheating, and to see how many people play and where the game needs work. We do not ask for your name, email, contacts, photos or your phone's location.</p>
      <p>Like every online service, our server sees your IP address when the game connects. We use it to block abuse, and our hosting company works out your country from it. We do not save the address with your account, but it can appear in technical error records that we use to fix problems.</p>
      <h2>What other players see</h2>
      <p>If you finish a ranked daily challenge, other players can see your made-up player name, your place, mistakes, time and the number of days you played that week. You can ask for another name on the rankings screen. We never show your Google or Apple name.</p>
      <h2>Google Play Games and Game Center</h2>
      <p>These are optional. If you are signed in to one, your phone sends us proof from Google or Apple that the player is you, and we check it with them. We keep only the player ID. Google and Apple handle your account with them under their own privacy policies.</p>
      <h2>Ads</h2>
      <p>Some versions of the game show ads from Google AdMob. Then Google receives information from your phone: its advertising ID if your phone allows it, your IP address (which shows roughly where you are), the kind of phone, and how you use the ads. Google uses it to choose and measure ads and to stop fraud. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses this information</a>.</p>
      <p>Where the law asks for it, such as in Europe and the UK, the game asks for your choice before it loads any ad. To change it later, tap the gear, then "Ad choices". On any phone you can also delete or limit the advertising ID in the phone's settings. On iPhone the game does not ask to track you, so Google does not get the advertising ID there. We only ask for ads that suit all ages.</p>
      <h2>What stays on your device</h2>
      <ul>
        <li>a level you have not finished yet</li>
        <li>your choices for sound, music, vibration and reminders</li>
        <li>the hour you usually play, used only to pick a good time for a reminder</li>
      </ul>
      <p>Your phone also has its own copy of your progress. If you back up your phone, for example with iCloud, these may be part of that backup, which is handled by the backup service and not by us.</p>
      <h2>Reminders</h2>
      <p>Reminders are optional. If you allow them, your phone creates them itself and nothing is sent to us. You can turn them off in the game's settings or in your phone's settings.</p>
      <h2>Sharing and where it is kept</h2>
      <p>We do not sell your data. In versions with ads, Google receives the information listed under "Ads" directly from your phone. These companies store or carry it for us: Vercel (the server, in Singapore) and Neon (the database and its backups, in Singapore). We would share data beyond that only if the law requires it.</p>
      <h2>App stores</h2>
      <p>The store you download from handles your download under its own privacy policy. If you have chosen in your phone's settings to share information with app developers, the store may give us crash reports and combined usage numbers. These do not tell us who you are.</p>
      <h2>This website and email</h2>
      <p>This website is hosted by Vercel, which may record technical details such as your IP address when you visit. See <a href="https://vercel.com/legal/privacy-policy">Vercel's privacy policy</a>. If you send us a message, it is posted on GitHub where others can read it, so please don't include personal details. We use it only to reply and help you, and you can delete it at any time.</p>
      <p>If you pick a colour theme on this website, your browser remembers it. Nothing about it is sent to us.</p>
      <h2>Children</h2>
      <p>Clearline has no chat and nothing to type that others can see, and we only ask for ads that suit all ages. We do not ask anyone for their name, age or contact details, including children. A parent can delete a child's data in the game, as described below.</p>
      <h2>Deleting your data</h2>
      <p>In the game, tap the gear, then "Your account", then "Delete my data". Your account and everything saved with it are deleted from our server and your phone right away. Copies in our backups are gone within 30 days.</p>
      <p><strong>Deleting the game does not delete your account.</strong> Use "Delete my data" first. If the game is already gone and you had connected Google Play Games or Game Center, install it again and sign in, and your account comes back so you can delete it. If you had not connected one, we cannot tell which account was yours, because it has nothing in it that points to you.</p>
      <p>If you do not delete it yourself, we delete a guest account after two years without play. An account connected to Google Play Games or Game Center is kept until you delete it, so your progress is there when you come back.</p>
      <h2>Your rights</h2>
      <p>Depending on where you live, you may have the right to see, correct or delete your data, or to complain to your data protection authority. You can delete it yourself at any time. For anything else, contact us.</p>
      <h2>Changes</h2>
      <p>If a future version works differently, for example if it uses new kinds of data, we will update this page and its date before that version is released.</p>
      <h2>Contact</h2>
      <p>Questions about privacy: <a href={MESSAGE}>send us a message</a>.</p>
    </main>
  );
}
