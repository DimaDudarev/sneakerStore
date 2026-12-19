
import './App.css'
import Header from './components/Header.tsx'
import Settings from './components/Settings.tsx'
import {ShoeItem} from './components/ShoeItem.tsx'
import blackshoe from '@/assets/blackshoe.jpg'
import redshoe from '@/assets/redshoe.jpg'
import whiteshoe from '@/assets/whiteshoe.jpg'
import greenshoe from '@/assets/greenshoe.jpg'
import blueshoe from '@/assets/blueshoe.jpg'
import grayshoe from '@/assets/grayshoe.jpg'


function App() {
const textContent = "# Nike Air Max 270 React ENG";
const textContent1 = "# Nike Air Max 271 React ENG";
const textContent2 = "# Nike Air Max 272 React ENG";
const textContent3 = "# Nike Air Max 273 React ENG";
const textContent4 = "# Nike Air Max 274 React ENG";
const textContent5 = "# Nike Air Max 275 React ENG";

  return (
    <>
    <Header/>
    <div class="container">
        <Settings/>
        <div class="items">
            <div class="results">
                <span class="display-results">Showing 6 results</span>
                <button class="sorting">Sort by: Popularity</button>
            </div>
            <div class="shoes">
                <ShoeItem pictureSource={blackshoe} textContent={textContent} />
                <ShoeItem pictureSource={whiteshoe} textContent={textContent1} />
                <ShoeItem pictureSource={redshoe} textContent={textContent2} />
                <ShoeItem pictureSource={greenshoe} textContent={textContent3} />
                <ShoeItem pictureSource={grayshoe} textContent={textContent4} />
                <ShoeItem pictureSource={blueshoe} textContent={textContent5} />
            </div>
        </div>
    </div>
       

      
    </>
  )
}

export default App

