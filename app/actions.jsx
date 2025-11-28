'use server';


export async function addMessage(prev, formData) {
const msg = formData.get('msg');


return [msg, ...prev];
}