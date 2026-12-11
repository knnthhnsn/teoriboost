// Den lærendes egen bil, tegnet for enden af fremskridtsbjælkerne.
import {loadGarage,vehicleLayers} from './mybil.js';
export const progressCar=()=>{try{return `<b class="pbar-car" aria-hidden="true">${vehicleLayers(loadGarage())}</b>`}catch{return ''}};
