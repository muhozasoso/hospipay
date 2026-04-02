export const generateDynamicId = () => {
const prefix = 'ID-';
const randomString = Math.random().toString(36).substring(2, 10).toUpperCase();
return prefix + randomString;
}

console.log("dynamic ID:", generateDynamicId());