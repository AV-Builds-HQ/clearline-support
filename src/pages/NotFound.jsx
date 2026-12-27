import oops from '../assets/mascot-oops.svg';

export default function NotFound() {
  return (
    <main id="main" className="page lost">
      <img src={oops} alt="" width="190" height="190" />
      <h1>This way is blocked</h1>
      <p>There is no page at this address. Try the home page or the help page instead.</p>
      <p><a className="button" href={import.meta.env.BASE_URL}>Go to the home page</a></p>
    </main>
  );
}
