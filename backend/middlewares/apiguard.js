class ApiAccessDeniedError extends Error {
  constructor(reason) {
    super("The API is only available to the Veno web app")
    this.name = "ApiAccessDeniedError"
    this.statusCode = 403
    this.code = "API_ACCESS_DENIED"
    this.details = { reason }
  }
}

// The React app sends this header on every axios request
// (see frontend/src/assets/utils/axios.js)
const APP_HEADER = "x-requested-with"
const APP_HEADER_VALUE = "XMLHttpRequest"

// Stops a person from opening /api/... in the address bar, a link, an <img>,
// an <iframe> or a form on another website. Only fetch/XHR calls made by our
// own pages (axios) get through.
//
// IMPORTANT: this is NOT authentication. A script (curl, Postman) can send the
// same headers. Protecting the admin APIs needs a login (see the notes).
const apiGuard = (req, res, next) => {
  // Sec-Fetch-* headers are set by the browser and cannot be changed by page code.
  // (Browsers send them on https and on localhost; on plain http they may be missing.)
  const mode = req.get("sec-fetch-mode")
  const dest = req.get("sec-fetch-dest")
  const site = req.get("sec-fetch-site")

  // Typed in the address bar, clicked link, form submit
  if (mode === "navigate") {
    return next(new ApiAccessDeniedError("direct navigation"))
  }

  // <img>, <script>, <iframe>... pointing at the API (fetch/XHR use "empty")
  if (dest && dest !== "empty") {
    return next(new ApiAccessDeniedError(`loaded as ${dest}`))
  }

  // A request started by a page on another website
  if (site && site !== "same-origin" && site !== "none") {
    return next(new ApiAccessDeniedError("cross-site request"))
  }

  if (req.get(APP_HEADER) !== APP_HEADER_VALUE) {
    return next(new ApiAccessDeniedError("missing app header"))
  }

  next()
}

export default apiGuard
