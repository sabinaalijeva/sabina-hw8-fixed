import { BaseContract } from '../../src/bank/BaseContract'

describe('tests for base contract', () => {
  let contract: BaseContract

  beforeEach(async () => {
    contract = new BaseContract('111', 'test user')
    contract.activate()
  })

  afterEach(async () => {
    contract.deactivate()
    console.log(
      `Contract ${contract.contractId} has been deactivated after test`,
    )
  })

  test('contract activated', async () => {
    expect(contract.isActive).toBe(true)
  })

  test('contract deactivated', async () => {
    contract.deactivate()
    expect(contract.isActive).toBe(false)
  })

  test('contract fields saved correctly', async () => {
    expect(contract.contractId).toEqual('111')
    expect(contract.clientName).toEqual('test user')
    expect(contract.isActive).toBe(true)
  })
})
