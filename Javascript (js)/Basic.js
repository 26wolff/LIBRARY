export const map = (x, in_min, in_max, out_min, out_max) =>
    (x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min;

export async function getFileData(){
    let data = undefined
    await fetch('scene.txt').then(r => r.text()).then(d => {data = d.split(/\r?\n/)})
    return data
}

export function vec3(x,y,z){
    return {x,y,z}
}