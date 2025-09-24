import { ShoeCard, ShoeCardA } from "./assets/components/ShoeCard"

function App() {


  return (
    <>
      <Fejlec />
      <Lablec />

      <ShoeCardA
      model="Air Jordan 1"
      brand="Nike"
      isLimitedEdition={true}
      releaseYear={1985}
      sports={["Kosárlabda", "Divat"]}
      />

      <ShoeCard
      model="Air Jordan 1"
      brand="Nike"
      isLimitedEdition={true}
      releaseYear={1985}
      sports={["Kosárlabda", "Divat"]}
      />


      <ShoeCard
        model="Stan Smith"
        brand="Adidas"
        isLimitedEdition={false}
        releaseYear={1971}
        sports={["tenisz"]}
      />
      <ShoeCard
        model="Chuck Taylor All Star"
        brand="Converse"
        isLimitedEdition={false}
        releaseYear={1917}
        sports={["kosárlabda", "divat"]}
      />
      <ShoeCard
        model="Yeezy Boost 350"
        brand="Adidas"
        isLimitedEdition={true}
        releaseYear={2015}
        sports={["lifestyle"]}
      />
      <ShoeCard
        model="Air Max 1"
        brand="Nike"
        isLimitedEdition={false}
        releaseYear={1987}
        sports={["futás", "streetwear"]}
      />
      <ShoeCard
        model="Puma Suede"
        brand="Puma"
        isLimitedEdition={false}
        releaseYear={1968}
        sports={["breaktánc", "divat"]}
      />
      <ShoeCard
        model="Reebok Pump"
        brand="Reebok"
        isLimitedEdition={true}
        releaseYear={1989}
        sports={["kosárlabda"]}
      />

      
    </>


  )
}

const Fejlec = () => {
  return <>
      <h1 style={{textAlign: 'center'  }}>Ikonikus Cipők</h1>
  </>
}

const Lablec = () => {
  return <>
      <p style={{position: "fixed", bottom: "0", width: "100%", textAlign: "center"}}>Az oldalt készítette: <strong>Gáti Gergely</strong>, készítés dátuma: <strong>2025.09.23.</strong></p>
  </>
}



export default App
