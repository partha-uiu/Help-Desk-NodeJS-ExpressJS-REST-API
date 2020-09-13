FROM node:12.18.3-alpine3.9

ARG RUNCOMMAND
#USER node
WORKDIR /srv

COPY . .

EXPOSE 3000
RUN npm install -g nodemon
RUN npm install

# ENTRYPOINT ["./entrypoint.sh"]

CMD ["npm", "run", "start:watch"]
