import Profile from './Profile'

function Gallery({ title }) {
  const scientists = [
    {
      name: "Maria Skłodowska-Curie",
      image: "https://i.imgur.com/szV5sdG.jpeg",
      profession: "physicist and chemist",
      awards: "4 (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)",
      discovered: "polonium (chemical element)"
    },
    {
      name: "Rosalind Franklin",
      image: "src/components/download.jpeg",
      profession: "physicist and chemist",
      awards: "4 (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)",
      discovered: "polonium (chemical element)"
    },
    {
      name: "Katsuko Saruhashi",
      image: "https://i.imgur.com/szV5sdG.jpeg",
      profession: "geochemist",
      awards: "2 (Miyake Prize for geochemistry, Tanaka Prize)",
      discovered: "a method for measuring carbon dioxide in seawater"
    }
  ]

  return (
    <div>
      <h2>{title}</h2>
      {scientists.map((s, index) => (
        <Profile key={index} scientist={s} />
      ))}
    </div>
  )
}

export default Gallery
