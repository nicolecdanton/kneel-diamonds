const transientState = {
    metalId : 0,
    sizeId : 0,
    styleId : 0
}

export const setMetalId = (chosenMetalId) => {
    transientState.metalId = chosenMetalId
}

export const setSizeId = (chosenSizeId) => {
    transientState.sizeId = chosenSizeId
}

export const setStyleId = (chosenStyleId) => {
    transientState.styleId = chosenStyleId
}


export const placeOrder = async () => {
    /*
        Add the required keys to the object below that are
        needed for a POST operation.
    */
    const postOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transientState)
    }

    // Send the transient state to your API
    const response = await fetch("http://localhost:8088/orders", postOptions)

}