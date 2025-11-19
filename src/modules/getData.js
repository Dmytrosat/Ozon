const getData = (str) => {
    return fetch(
        `https://test-ozon-ad606-default-rtdb.firebaseio.com/goods.json`
    )
        
        .then((response) => {
            return response.json()
        })
}

export default getData;