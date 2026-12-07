"use client";

export default function ErrorPage({ retry }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p className="muted">We could not load the data. Check your connection and try again.</p>
      <button className="button" onClick={()=> retry()}>Try again</button>
    </div>
  );
}
