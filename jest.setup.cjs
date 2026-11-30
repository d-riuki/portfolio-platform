require('@testing-library/jest-dom')

const { TextEncoder, TextDecoder } = require('node:util')
const { randomUUID } = require('node:crypto')

global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder

global.crypto.randomUUID = randomUUID

process.env.BASE_URL = '/'