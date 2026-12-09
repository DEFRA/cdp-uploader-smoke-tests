import { config } from '#/config'

const uploaderBaseUrl = config.get('uploaderBaseUrl')

async function initiateUpload(request) {
  const response = await fetch(`${uploaderBaseUrl}/initiate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(request)
  })

  return response.json()
}

async function uploadFile(uploadId, request) {
  const url = `${uploaderBaseUrl}/upload-and-scan/${uploadId}`

  const response = await fetch(url, {
    method: 'POST',
    redirect: 'manual',
    body: request
  })

  return response.status
}

async function getStatus(url) {
  const response = await fetch(url, { method: 'GET' })

  return response.json()
}

export { initiateUpload, uploadFile, getStatus }
