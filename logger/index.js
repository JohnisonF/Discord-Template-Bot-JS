const pino = require('pino')
const pretty = require('pino-pretty');
const stream = pretty({
  colorize: true
})
// Você pode mudar essa variável para "false" caso queira apenas informação no terminal.
const isDebug = true;

const logger = pino({
    level: isDebug ? 'debug' : 'info',
    transport: isDebug
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'HH:MM:ss',
          ignore: 'pid,hostname',
        }
    }
    : undefined
}, stream)

module.exports = logger;
