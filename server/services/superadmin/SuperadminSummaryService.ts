import { RbacBootstrapService } from '../rbac/RbacBootstrapService'
import { SuperadminSummaryRepository } from '../../repositories/superadmin/SuperadminSummaryRepository'

export class SuperadminSummaryService {
  private summaryRepository: SuperadminSummaryRepository
  private rbacBootstrapService: RbacBootstrapService

  constructor(
    summaryRepository?: SuperadminSummaryRepository,
    rbacBootstrapService?: RbacBootstrapService
  ) {
    this.summaryRepository = summaryRepository || new SuperadminSummaryRepository()
    this.rbacBootstrapService = rbacBootstrapService || new RbacBootstrapService()
  }

  async getSummary() {
    await this.rbacBootstrapService.ensureDefaults()
    return this.summaryRepository.getCounts()
  }
}
