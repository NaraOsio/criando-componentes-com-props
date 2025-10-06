import Avatar from './Avatar'

function Profile({ scientist }) {
  return (
    <div style={{
      border: '1px solid #180e0eff',
      borderRadius: '10px',
      padding: '15px',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      width: '400px',
      
      
      
    }}>
      <Avatar src={scientist.image} alt={scientist.name} />
      <div>
        <h3>{scientist.name}</h3>
        <ul>
          <li><b>Profession:</b> {scientist.profession}</li>
          <li><b>Awards:</b> {scientist.awards}</li>
          <li><b>Discovered:</b> {scientist.discovered}</li>
        </ul>
      </div>
    </div>
  )
}

export default Profile
