import moment from "moment-jalaali"

function formatDate(date) {
    const time = moment(date).utcOffset(210)
    return [
        time.format("jYYYY/jMM/jDD"),
        time.format("HH:mm:ss")
    ]
}

export default formatDate