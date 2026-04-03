import XinityAnimation from "./Laptop";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

export default function App() {
  return (
    <div id="root" style={{position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden'}}>
      <div id="wrap" style={{position: 'relative', width: '100%', height: '100%'}}>
        <XinityAnimation />
        <div id="cursor" style={{position: 'absolute', width: '20px', height: '20px', background: 'var(--accent)', borderRadius: '50%', pointerEvents: 'none', opacity: 0, transition: 'opacity 0.3s', zIndex: 100}} />
        <div id="center" style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', gap: '25px', placeContent: 'center', placeItems: 'center', flexGrow: 1, zIndex: 50, opacity: 0}}>
          <h1 id="brand">Xinity</h1>
          <p id="tagline">Redefine the future</p>
        </div>
        <div id="next-steps" style={{position: 'absolute', bottom: 0, left: 0, right: 0, borderTop: '1px solid var(--border)', opacity: 0}}>
          <div id="docs">
            <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
            <h2>Documentation</h2>
            <p>Learn how to get started with Xinity framework.</p>
            <ul>
              <li><a href="/docs" target="_blank"><img class="button-icon" src={viteLogo} alt="Vite" />Vite</a></li>
              <li><a href="/docs" target="_blank"><img class="button-icon" src={reactLogo} alt="React" />React</a></li>
            </ul>
          </div>
          <div>
            <svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 5v14H5V5h14m0-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>
            <h2>Examples</h2>
            <p>Explore interactive examples to build with Xinity.</p>
            <ul>
              <li><a href="/examples" target="_blank"><img class="logo" src={viteLogo} alt="Vite" />Vite</a></li>
              <li><a href="/examples" target="_blank"><img class="logo" src={reactLogo} alt="React" />React</a></li>
            </ul>
          </div>
        </div>
        <div id="spacer"></div>
      </div>
    </div>
  );
}
