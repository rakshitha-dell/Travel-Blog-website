
import './App.css'

function App() {


  return (
    <div>
      {/*Header*/}
      <div className='header'>
        <h1>Wanderlust Diaries</h1>
        <nav>
          <a href="#home"> Home  </a>
          <a href="#about"> About  </a>
          <a href="#blog">   Blog  </a>
          <a href="#contact"> Contact </a>
        </nav>
      </div>

      {/*About Section*/}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>Hi, I'm Rakshitha! A travel enthusiast who loves exploring hidden gems around the world. 
        Through this blog, I share my adventures, tips, and experiences to inspire others to travel more.</p>
        </section>

        {/*Blog Section*/}
        <section id="blog" className="blog">
          <h2>Latest Blog Posts</h2>

          <div className='posts'>
            <h3>Exploring the streets of paris</h3>
            <p>A journey through the charming alleys, bakeries, and landmarks of the city of love.</p>
          </div>

          <div className='posts'>
            <h3>Hiking the Swiss Alps</h3>
            <p>Tips and experiences from my breathtaking hike in Switzerland's most scenic mountains.</p>
          </div>

          <div className='posts'>
            <h3>Beach Hopping in Thailand</h3>
            <p>Discover the most beautiful beaches and local culture along the Thai coast.</p>
          </div>
        </section>

        {/*Footer*/}
        <footer id="contact" className="footer">
          <p>Created by Rakshitha | Contact: <a href="mailto:rakshi@travelblog.com">rakshi@travelblog.com</a></p>
      </footer>
    </div>
  );
}

export default App;
