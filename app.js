// cPanel/Passenger compatibility entrypoint.
// Some Node.js applications created by cPanel keep app.js as their startup
// file even after the project startup setting is changed.
import "./loader.cjs"
