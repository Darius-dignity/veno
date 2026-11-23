import axios from "axios"

const sleep = sec => new Promise(resolve => setTimeout(resolve, sec * 1000))

async function fetcher(url) {
    await sleep(5)
    const response = await axios.get(url)
    return response.data
}

export default fetcher