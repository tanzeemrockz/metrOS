# metrOS

a custom full-screen operating system launcher (soon to be OS) for my own game console: Cosmos.
Built in HTML, CSS, JavaScript, & Electron by `tanzeemrockz`

![screenshot](image.png)

## Features so far

* Full screen boot via Electron
* Dynamic App discovery system (using JSON)
* Each app has its own cover image + title + subtitle + custom dimensions
* Animated wavy background
* Snappy navigation using GSAP
* Navigation sounds
* App launching with the `exec` field in `app.json` (the app config file)
* A clock on the top bar

## Stack

We've used the following to develop metrOS:

* HTML
* CSS
* JavaScript
* Electron
* GSAP
* Vanta
* Fonts from Google Fonts
* Sound effects from the internet

## Usage

You can try it out by either cloning the repository:

```ps
git clone https://github.com/tanzeemrockz/metrOS.git
cd metrOS
npm install
npm start
```

or download the latest portable `.exe` from the releases tab. 

## Adding an app

To add an app to the launcher, you need to create `/[YOUR-APP]/app.json` at `/system/user/apps/`. The basic structure of the said `app.json` is as follows:

```json
{
    "title": "Your app",
    "subtitle": "Your subtitle",
    "exec": "/path/to/your/app.exe",
    "cover": "opengraphimage.png",
    "dimensions": { "width": 380, "height": 200 },
    "logo": "logo.jpg"
}
```

The fields are basically self-explanatory as I don't think I'd be needing to explain them.

## Controls

We use the Arrow `<-` `->` keys to navigate and the `Enter` key to launch.

## What's next

We have a LONG way to go for metrOS. Some of the planned features are:

* A settings menu
* A customisable home screen
* Menus
* Custom themes 
* Custom wallpapers
* An app store
* Automatic app config
**+ much more...**

## Conclusion
I don't know why this is here but let it sink! btw this project is cool, but not as cool as you

# :D
