function getCurrentTime() {
  const timeOptions = {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  }
  return new Date().toLocaleString(timeOptions)
}

module.exports = {
  getCurrentTime
}
