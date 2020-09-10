# Innomato Helpdesk

Innomato helpdesk is a helpdesk solution for companies to provide support to their customers. This repository is backend REST API.

# Technologies & Core packages

Project uses nodejs environment with ExpressJS. SequlizeJS is ORM used to interface with mysql.

1. NodeJS
2. [ExpressJS](https://expressjs.com)
3. [SequelizeJS](https://sequelize.org/) & [Sequelize Cli](https://github.com/sequelize/cli#documentation)
4. Docker & Docker compose

## How to Get up & Running?

1. Clone this git repository into your machine. Make sure you have Docker & Docker compose install. With command line navigate to the your project directory. 

2. Create a `.env` file and copy paste its content.

3. Run `npm install`

4. Then run `docker-compose up -d`. This will run containers in detached mode.

5. Now you can visit `http://localhost:7000` for app & `http://localhost:7001` for phpmyadmin. Database login information can be found inside `.env` file.

## Running Commands Into Containers

Project uses docker container to isoloate environment. Name of docker services can be found in `docker-compose.yml` file in project root. For installing nodejs packages direct `npm` commands can be run (ie. `npm install axios`).

For running commands that uses database connection needs to be done in docker service. For example all sequelize-cli commands should be run in `helpdesk` service. This is the main app container of this project.

### Example of Running Migration into `helpdesk` container

`docker-compose run helpdesk npx sequelize-cli db:migrate`

So you should always add `docker-compose run helpdesk` before the sequelize command.

## Docker Services

1. `helpdesk`: Main app service
2. `helpdesk-mysql`: MySQL service.
3. `helpdesk-phpmyadmin`: PHPMyadmin service

