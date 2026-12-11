import axios from "axios"

const sleep = sec => new Promise(resolve => setTimeout(resolve, sec * 1000))

async function fetcher(url) {
    // Artificial delay to see the skeletons while developing.
    // import.meta.env.DEV is false in "npm run build", so production is never slowed down.
    if (import.meta.env.DEV) await sleep(10)

    const response = await axios.get(url)
    return response.data
}

export default fetcher
