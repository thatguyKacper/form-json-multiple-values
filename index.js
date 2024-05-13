function formValuesToObject(form) {
  const data = new FormData(form)
  const body = {}

  for (const key of data.keys()) {
    const values = data.getAll(key)

    if (values.length === 1) {
      body[key] = values[0]
    } else {
      body[key] = values
    }
  }

  return body
}
