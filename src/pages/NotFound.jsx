import { Button } from '../components/Button';

export function NotFound() {
  return (
    <section className="page-head not-found">
      <div className="container">
        <h1 className="h1">This page does not exist</h1>
        <p className="lede">The link may be old, or the address may have a typing mistake.</p>
        <Button to="/">Go to the home page</Button>
      </div>
    </section>
  );
}
