import { placeOrder } from "./TransientState.js"

const handlePostOrderSubmission = (clickEvent) => {
    if (clickEvent.target.id === "submission-button") {
        console.log("Button clicked!")
        placeOrder()
    }
}

export const SubmissionButton = () => {
    document.addEventListener("click", handlePostOrderSubmission)

    return `<button id='submission-button'>Save Submission</button>`
}