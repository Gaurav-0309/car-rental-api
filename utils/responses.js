export const ok = (res, data, message = 'Operation successful') =>
  res.json({ success: true, data, message });

export const created = (res, data, message = 'Created successfully') =>
  res.status(201).json({ success: true, data, message });

export const badRequest = (res, message = 'Bad Request') =>
  res.status(400).json({ success: false, data: null, message });

export const notFound = (res, message = 'Not Found') =>
  res.status(404).json({ success: false, data: null, message });
