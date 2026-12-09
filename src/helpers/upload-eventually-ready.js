import { setTimeout } from 'node:timers/promises'

import { config } from '#/config'
import { getStatus } from '#/helpers/uploader-fetch'

const pollInterval = config.get('uploadScanInterval')
const maxAttempts = config.get('uploadMaxAttempts')

async function uploadEventuallyReady(statusUrl) {
  let isUploadReady = false
  let attempts = 0
  do {
    const {
      uploadStatus,
      form: { file }
    } = await getStatus(statusUrl)
    if (uploadStatus === 'ready' && file.fileStatus !== 'pending') {
      isUploadReady = true
    }
    attempts++
    await setTimeout(pollInterval)
  } while (!isUploadReady && attempts < maxAttempts)
  return { isUploadReady, attempts }
}

export { uploadEventuallyReady }
