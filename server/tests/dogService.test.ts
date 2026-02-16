import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getRandomDogImage } from '../services/dogService'

global.fetch = vi.fn()

describe('DogService - Positive', () => {

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return imageUrl and success status', async () => {

    const mockedData = {
      message: 'https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg',
      status: 'success'
    }

    ;(fetch as any).mockResolvedValue({
      ok: true,
      json: async () => mockedData
    })

    const result = await getRandomDogImage()

    expect(result.imageUrl).toBe(mockedData.message)
    expect(result.status).toBe('success')
    expect(fetch).toHaveBeenCalledOnce()
  })
})

it('should throw error when API fails', async () => {

  ;(fetch as any).mockResolvedValue({
    ok: false,
    status: 500
  })

  await expect(getRandomDogImage())
    .rejects
    .toThrow('Failed to fetch dog image')
})
