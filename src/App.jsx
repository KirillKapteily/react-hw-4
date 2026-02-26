import './components/App.module.css'
import Statistics from './components/Statistics'
import data from './data.json'
import FriendList from './components/FriendList'
import friends from './friends.json'

function App() {
  return (
    <>    
          <h2 className="title">Upload stats</h2>
      <Statistics stats={data} />
      <FriendList friends={friends} />
    </>
  )
}

export default App
