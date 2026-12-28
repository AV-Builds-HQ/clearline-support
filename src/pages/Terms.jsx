import { MESSAGE } from '../site.js';

export default function Terms() {
  return (
    <main id="main" className="page">
      <h1>Terms of use</h1>
      <p className="date">Last updated: 27 December 2026</p>
      <p>These terms cover the Clearline: Arrow Puzzle game. In them, "we" means the developer of Clearline.</p>
      <h2>The licence</h2>
      <p>If you downloaded Clearline from the Apple App Store, your use of it is covered by <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple's Standard Licensed Application End User License Agreement</a>. If you downloaded it from another store, that store's standard terms for apps apply. The points below add to those terms and do not replace them.</p>
      <h2>Coins, hints and themes</h2>
      <p>Coins, hints, themes and other rewards in the game are earned by playing or, in versions with ads, by watching an ad. They cannot be bought with real money, have no money value, and cannot be exchanged, sold or moved to another person.</p>
      <h2>Your progress</h2>
      <p>Your progress is saved on your device and, when you are online, on our server. If you play as a guest and delete the game or lose your device, your progress may not be recoverable. Connect Google Play Games or Game Center to protect it.</p>
      <h2>Fair use</h2>
      <p>Please do not copy, change, reverse engineer or resell the game, except where the law allows it.</p>
      <h2>Reminders</h2>
      <p>Reminders are optional and can be turned off at any time in the game's settings or in your device's settings.</p>
      <h2>The game as it is</h2>
      <p>We work hard to make Clearline fun and reliable, but we provide it as it is, without promises that it will always be free of errors or available. As far as the law allows, we are not responsible for any loss that comes from using the game.</p>
      <h2>Changes</h2>
      <p>We may update the game and these terms. If we change these terms, we will update this page and its date.</p>
      <h2>Privacy</h2>
      <p>How we handle information is explained in our <a href="privacy">privacy policy</a>.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={MESSAGE}>send us a message</a>.</p>
    </main>
  );
}
