import { setStyleId } from "./TransientState.js";


const handleStyleChoice = (event) => {
    // Make sure you change this condition if you named your inputs differently
    if (event.target.name === "style") {
        setStyleId(parseInt(event.target.value))
    }
}

export const StyleOptions = async () => {
    const response = await fetch("http://localhost:8088/styles")
    const styles = await response.json();
    
     document.addEventListener("change", handleStyleChoice)
     let styleoptionsHTML = ""

    // Use map() to generate new array of strings
    const divStringArray = styles.map(
        (style) => {
          return `<div>
              <input type='radio' name='style' value='${style.id}' /> ${style.style}
          </div>`
        }
    )

    // This function needs to return a single string, not an array of strings
    styleoptionsHTML += divStringArray.join("")

    return styleoptionsHTML

}