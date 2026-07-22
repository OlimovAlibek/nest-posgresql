import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { RolesGuard } from './roles/roles.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: 'my-secret-key',
      signOptions: {
        expiresIn: '1h',
      },
    }),
  ],
  providers: [AuthService, RolesGuard],
  exports: [JwtModule, AuthService, RolesGuard],
})
export class AuthModule {}
