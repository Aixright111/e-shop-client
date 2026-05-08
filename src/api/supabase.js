import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lnviiveexzabxkhrkmyn.supabase.co';
const supabaseAnonKey = 'sb_publishable_hMG-bDsdS8Pa4BAx_bZSAg_lZMQDjns';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * 上传商品图片到 Supabase Storage
 * @param {File} file - 图片文件
 * @returns {Promise<string>} - 返回图片的公开 URL
 */
export async function uploadProductImage(file) {
  // 生成唯一文件名，避免覆盖
  const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}_${file.name}`;

  const { error } = await supabase.storage
    .from('productsImage')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(error.message || '图片上传失败');
  }

  const { data: urlData } = supabase.storage
    .from('productsImage')
    .getPublicUrl(fileName);

  return urlData.publicUrl;
}
