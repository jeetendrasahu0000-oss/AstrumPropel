import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { BlogService } from './blog.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  list(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('tag') tag?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.blogService.listPublished({ category, search, tag, page, limit });
  }

  @Get('categories')
  categories() {
    return this.blogService.getCategories();
  }

  @Get('tags')
  tags() {
    return this.blogService.getTags();
  }

  @Get('authors')
  authors() {
    return this.blogService.getAuthors();
  }

  @UseGuards(JwtAuthGuard)
  @Get('admin/all')
  listAdmin() {
    return this.blogService.listAllAdmin();
  }

  @UseGuards(JwtAuthGuard)
  @Get('analytics')
  analytics() {
    return this.blogService.getAnalytics();
  }

  @UseGuards(JwtAuthGuard)
  @Get('comments/admin')
  listCommentsAdmin() {
    return this.blogService.listCommentsAdmin();
  }

  @Get(':slug')
  getBySlug(@Param('slug') slug: string): Promise<{ success: boolean; data: Record<string, unknown> }> {
    return this.blogService.getBySlug(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() payload: Record<string, unknown>) {
    return this.blogService.createPost(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() payload: Record<string, unknown>) {
    return this.blogService.updatePost(id, payload);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.blogService.deletePost(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('categories')
  createCategory(@Body() payload: { name: string; slug: string; description?: string }) {
    return this.blogService.createCategory(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('categories/:id')
  deleteCategory(@Param('id') id: string) {
    return this.blogService.deleteCategory(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('tags')
  createTag(@Body() payload: { name: string; slug: string }) {
    return this.blogService.createTag(payload);
  }

  @Post('comments')
  createComment(@Body() payload: { postId: string; name: string; email: string; content: string }) {
    return this.blogService.createComment(payload);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('comments/:id/approve')
  approveComment(@Param('id') id: string) {
    return this.blogService.approveComment(id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('comments/:id')
  deleteComment(@Param('id') id: string) {
    return this.blogService.deleteComment(id);
  }
}
