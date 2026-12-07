import { Module } from '@nestjs/common';
import { CustomerManagementModule } from './modules/customer-management/customer-management.module';
import { UacModule } from './modules/uac/uac.module';
import { FacilityManagementModule } from './modules/facility-management/facility-management.module';

@Module({
  imports: [CustomerManagementModule, UacModule, FacilityManagementModule],
})
export class AppModule {}
