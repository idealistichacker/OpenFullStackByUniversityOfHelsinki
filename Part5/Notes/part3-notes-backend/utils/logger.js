const info = (...params) => {

  if (process.env.NODE_ENV !== 'test') {
    console.log(...params)
  }
  else if (process.env.NODE_ENV === 'test') {
    console.log('TEST:', ...params)
  }
}

const error = (...params) => {

  if (process.env.NODE_ENV !== 'test') {
    console.error(...params)
  }
  else if (process.env.NODE_ENV === 'test') {
    console.error('TEST:', ...params)
  }
}

module.exports = {
  info, error
}