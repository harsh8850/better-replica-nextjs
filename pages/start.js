import styles from '../styles/Start.module.css'

export default function Start(){
  return (
    <div className={styles.startWrap}>
      <div className={styles.container}>
        <h1>Start your application</h1>
        <p>Quick form to begin — name, email, phone, property type.</p>
        <form className={styles.form} onSubmit={(e)=>{e.preventDefault(); alert('Form submitted (local only)')}}>
          <label>Name<input name="name" required /></label>
          <label>Email<input type="email" name="email" required /></label>
          <label>Phone<input name="phone" required /></label>
          <label>Property type<select name="propertyType"><option>Primary</option><option>Secondary</option></select></label>
          <button type="submit">Continue</button>
        </form>
      </div>
    </div>
  )
}
