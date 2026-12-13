
import './App.css'
import Header from './components/Header.tsx'
import Settings from './components/Settings.tsx'
import blackshoe from '@/assets/blackshoe.jpg'

function App() {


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
                <div class="shoe-1">
                    <img className="blackshoe" src={blackshoe}></img>
                    <div class="bs-info">#</div>
                </div>
                <div class="shoe-2">
                    <img class="whiteshoe" src="assets/whiteshoe.jpg"></img>
                    <div class="ws-info">#</div>
                </div>
                <div class="shoe-3">
                    <img class="redshoe" src="assets/redshoe.jpg"></img>
                    <div class="rs-info">#</div>
                </div>
                <div class="shoe-4">
                    <img class="greenshoe" src="assets/greenshoe.jpg"></img>
                    <div class="bs-info">#</div>
                </div>
                <div class="shoe-5">
                    <img class="grayshoe" src="assets/grayshoe.jpg"></img>
                    <div class="bs-info">#</div>
                </div>
                <div class="shoe-6">
                    <img class="blueshoe" src="assets/blueshoe.jpg"></img>
                    <div class="bs-info">#</div>
                </div>
            </div>
        </div>
    </div>
       

      
    </>
  )
}

export default App
