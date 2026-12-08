import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { getCurrentUser } from '@/lib/auth';
import { audioStorageReady, authorizeAudioUpload, validateAudio, newAudioPath, audioPlaybackUrl, MAX_INLINE_AUDIO_SIZE } from '@/lib/audioStorage';
export async function POST(request: Request) {try {
 const user=await getCurrentUser();if(!user)return NextResponse.json({error:'Chưa đăng nhập'},{status:401});
 const useVercelBlob=audioStorageReady();
 if(request.headers.get('content-type')?.includes('application/json')) {
 const body=await request.json();const size=Number(body.size);const mime=validateAudio(String(body.mimeType||''),size);const assignmentId=body.assignmentId||null;
 await authorizeAudioUpload(user,assignmentId);
 if(!useVercelBlob){
  if(size>MAX_INLINE_AUDIO_SIZE)return NextResponse.json({error:'Bản ghi vượt quá 3 MB khi lưu trực tiếp (chưa cấu hình kho Blob).'},{status:413});
  return NextResponse.json({storage:'inline',maxBytes:MAX_INLINE_AUDIO_SIZE});
 }
 return NextResponse.json({storage:'vercel_blob',pathname:newAudioPath(user.id,mime,assignmentId)});
 }
 if(Number(request.headers.get('content-length'))>4*1024*1024)return NextResponse.json({error:'Tệp lớn cần tải trực tiếp vào kho.'},{status:413});
 const form=await request.formData();const file=form.get('audio');
 if(!file||typeof file==='string')return NextResponse.json({error:'Thiếu bản ghi.'},{status:400});
 const mime=validateAudio(file.type,file.size);if(file.size>MAX_INLINE_AUDIO_SIZE)return NextResponse.json({error:'Tệp lớn cần tải trực tiếp vào kho.'},{status:413});
 const assignmentId=String(form.get('assignmentId')||'')||null;await authorizeAudioUpload(user,assignmentId);
 if(!useVercelBlob){
  const b64=Buffer.from(await file.arrayBuffer()).toString('base64');
  return NextResponse.json({success:true,url:`data:${mime};base64,${b64}`,size:file.size,mimeType:mime,storage:'inline'});
 }
 const blob=await put(newAudioPath(user.id,mime,assignmentId),file,{access:'private',contentType:mime,addRandomSuffix:false,allowOverwrite:false});
 return NextResponse.json({success:true,url:audioPlaybackUrl(blob.pathname),size:file.size,mimeType:mime});
 }catch(error:any){return NextResponse.json({error:error.message||'Tải ghi âm thất bại.'},{status:error.status||500});}}
