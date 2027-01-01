import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AdminUser, AdminUserDocument } from '../database/schemas/admin-user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(AdminUser.name) private readonly userModel: Model<AdminUserDocument>,
  ) {}
  
  findByEmail(email: string) {
    return this.userModel.findOne({ email: email.toLowerCase(), active: true }).exec();
  }
  
  createAdmin(data: { email: string; name: string; passwordHash: string; role: 'SUPER_ADMIN'; active: boolean }) {
    return this.userModel.findOneAndUpdate({ email: data.email.toLowerCase() }, { $set: { ...data, email: data.email.toLowerCase() } }, { upsert: true, new: true }).exec();
  }
  
  findById(id: string) {
    return this.userModel
    .findById(id)
    .select('email name role active lastLoginAt createdAt')
    .lean()
    .exec();
  }
  
  findAll() {
    return this.userModel
    .find()
    .select('email name role active lastLoginAt createdAt')
    .sort({ createdAt: -1 })
    .lean()
    .exec();
  }
  
  updateRefreshTokenHash(id: string, refreshTokenHash: string | null) {
    return this.userModel
    .findByIdAndUpdate(id, { refreshTokenHash: refreshTokenHash ?? undefined })
    .exec();
  }
  
  updateLastLogin(id: string) {
    return this.userModel.findByIdAndUpdate(id, { lastLoginAt: new Date() }).exec();
  }
}
