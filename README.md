## nickstew.GitHub.io [![Build Status](https://travis-ci.org/nickstew/nickstew.GitHub.io.svg?branch=development)](https://travis-ci.org/nickstew/nickstew.GitHub.io)

**Demo:** http://nickstew.GitHub.io/

Professional website using React, JSON Resume and the wonderful responsive template project
[Developer-Theme](https://GitHub.com/xriley/Developer-Theme) by [Xiaoying Riley](https://GitHub.com/xriley).

## Development Dependencies

- [node.js](https://nodejs.org/)

## Development

Make sure you're working off of the development branch if you're setting this up like I have for my GitHub profile.
GitHub Pages is set up so that if this repo is named `<your_username>.github.io` it will use whatever is on your 
`master` branch as the content for that domain.  Which is why I never manually commit to the `master` branch.
I either use Travis CI to deploy to do it manually with `npm run deploy`.

### Install Dependencies

`npm install`

### Run Locally

`npm run start`

### Deploying to GitHub Pages (Option 1: Manual)

`npm run deploy`

*If this doesn't work, and you get an authentication error from GitHub then you have 2 possible solutions:

    1. Install a Git Credential Store and attempt to push a change `git commit -m "testing" && git push"
        - If there is a popup window where you need to authenticate, then it will save some key to your machine to allow all further commands to work.
    2. 
        - Setup SSH Key for your machine -> [GitHub Docs](https://help.GitHub.com/articles/connecting-to-GitHub-with-ssh/)
        - Change remote origin url in this file `.git/config` to be in this format `git@GitHub.com:<username>/<username>.GitHub.io` or the ssh url for your repo
 
 ### Deploying to GitHub Pages (Option 2: Travis CI)
 
 In an effort to make this project more accessible to everyone I added the config for Travis CI to this project, but 
 Travis CI requires you to do a small bit of work.
 
 You need to go add a <b>PRIVATE</b> Environment Variable for Travis CI to do the same manual deploy (above) for you.
 Follow these [directions](https://help.GitHub.com/articles/creating-a-personal-access-token-for-the-command-line/) to
 generate the token. Then add a <b>PRIVATE</b> Variable in Travis for that repo called `GitHub_TOKEN` with the token as
 the value.
 Every time you push changes, Travis will take care of the deployment.  Thanks, Travis!
 
#### Notes

If you run into anything strange and have done at least a Google search on it, <b>please</b> let me know.

I built this project to showcase my skills and want it to help others do the same. :heart:

Happy Coding!
 
## Credits

I couldn't have built this project without the help of this awesome open source community, I've grown up in.

I love you all.

You give me hope, when mine's all used up.

- [Bootstrap](http://getbootstrap.com/)
- [FontAwesome](http://fortawesome.GitHub.io/Font-Awesome/)
- [jQuery](http://jquery.com/)
- [GitHub Activity Stream](http://caseyscarborough.com/projects/GitHub-activity/)
- [GitHub Calendar Plugin](https://GitHub.com/IonicaBizau/GitHub-calendar)
- [React](https://facebook.GitHub.io/react/)
- [Vite](https://vitejs.dev/)
- [JSON Resume](https://jsonresume.org)
- [Developer-Theme](https://GitHub.com/xriley/Developer-Theme)

Old Dependencies:

- [Create React App](https://GitHub.com/facebookincubator/create-react-app)
