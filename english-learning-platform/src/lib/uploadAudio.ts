import { upload } from '@vercel/blob/client';
export async function uploadAudio(blob: Blob,assignmentId?: string) {
 const mimeType=blob.type.split(';')[0]||'audio/webm';
 const response=await fetch('/api/audio/upload',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mimeType,size:blob.size,assignmentId})});
 const prepared=await response.json();if(!response.ok)throw new Error(prepared.error||'Không chuẩn bị được bản ghi.');
 if(prepared.storage==='inline'){
  const form=new FormData();
  const ext=mimeType==='audio/mp4'?'mp4':mimeType==='audio/ogg'?'ogg':mimeType.includes('wav')?'wav':mimeType==='audio/mpeg'?'mp3':'webm';
  form.append('audio',blob,`speaking.${ext}`);
  if(assignmentId)form.append('assignmentId',assignmentId);
  const uploadRes=await fetch('/api/audio/upload',{method:'POST',body:form});
  const uploaded=await uploadRes.json();
  if(!uploadRes.ok)throw new Error(uploaded.error||'Không lưu được bản ghi âm.');
  return {url:uploaded.url,size:blob.size};
 }
 const stored=await upload(prepared.pathname,blob,{access:'private',handleUploadUrl:'/api/audio/upload-token',contentType:mimeType,multipart:blob.size>4*1024*1024});
 return {url:'/api/audio/play?pathname='+encodeURIComponent(stored.pathname),size:blob.size};
}
