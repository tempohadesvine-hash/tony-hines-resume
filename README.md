# David Hines | Senior Software Developer

[View the interactive résumé](https://david-hines-developer.netlify.app/) · [Download the PDF](https://david-hines-developer.netlify.app/downloads/David-Hines-Resume.pdf)

A filterable work history and an animated Nova Scotia coastline built with HTML, CSS, JavaScript and Canvas. The scene supports reduced motion. GitHub stars and forks load directly from the public repository API.

## Development

Run the build command in netlify.toml from the repository root, then run `python3 -m http.server 8080 --directory public`. Open http://localhost:8080.

To replace the résumé, run `base64 < David-Hines-Resume.pdf > resume.pdf.b64`. The build creates identical preview and download copies. Netlify serves the download as an attachment.