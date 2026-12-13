import Seo from '../components/ui/Seo.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." />
      <section className="section not-found" aria-labelledby="nf-title">
        <div className="container" style={{ paddingTop: 'var(--header-h)' }}>
          <p className="label label--gold">Error 404</p>
          <h1 id="nf-title" className="display h-lg" style={{ margin: 'var(--s-5) 0' }}>
            Off the <em>map.</em>
          </h1>
          <p className="lead" style={{ marginBottom: 'var(--s-7)' }}>
            The page you’re looking for has moved or never existed. Let’s get you back on the road.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-3)' }}>
            <Button to="/">Back to home</Button>
            <Button to="/services" variant="outline">
              View services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
