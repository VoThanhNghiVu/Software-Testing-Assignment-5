import { describe, it, expect, vi } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import * as dogService from '../services/dogService'

describe('DogController - Positive', () => {

  it('should return success true and image data', async () => {

    const mockedServiceData = {
      imageUrl: 'https://mocked-dog.jpg',
      status: 'success'
    }

    vi.spyOn(dogService, 'getRandomDogImage')
      .mockResolvedValue(mockedServiceData)

    const req: any = {}

    const res: any = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    }

    await getDogImage(req, res)

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: mockedServiceData
    })
  })
})
