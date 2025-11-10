export default function Home(){
  return (
    <main>
      <header className="header container">
        <img src="/iso_mark.svg" alt="ISO" className="iso-mark" />
      </header>

      <section className="hero container">
        <h1>Where you always find what you’re looking for.</h1>
        <p>In Search Of is a modern marketplace built around intention — a place where people share what they’re looking for. Designed with simplicity, warmth, and quiet elegance, it reflects a new way to seek out what you’re looking for.</p>
        <button className="cta">Share Request</button>
      </section>

      <footer className="container footer">
        <div>Created with OpenAI • Designed by John House of Taylor</div>
        <div>© 2025 ISO</div>
      </footer>

      <div className="bottom-right">
        <img src="/qr_placeholder.svg" className="qr" alt="QR placeholder" />
        <div style={{fontSize:12,color:'#7b7267',letterSpacing:'0.06em'}}>insearchof.com</div>
      </div>

      <div id="splash" className="splash" aria-hidden>
        <h2>Thank you for being a part of In Search Of.<br/><small style={{opacity:0.8}}>— John House of Taylor</small></h2>
      </div>

      <script dangerouslySetInnerHTML={{
        __html: `(function(){const s=document.getElementById('splash');setTimeout(()=>{s.classList.add('show');},200);setTimeout(()=>{s.classList.remove('show');},6000);})();`
      }} />
    </main>
  )
}