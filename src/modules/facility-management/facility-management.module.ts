import { Module } from '@nestjs/common';
import { CustomerManagementModule } from '../customer-management/customer-management.module';
import { UacModule } from '../uac/uac.module';

@Module({
  imports: [CustomerManagementModule, UacModule],
})
export class FacilityManagementModule {}
