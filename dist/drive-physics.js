/* Lille, deterministisk køretøjs- og vejgeometri til kørselsøvelsen.
 * X peger til højre/øst, Z falder langs den oprindelige rute; heading 0 vender mod
 * -Z, og positive headings drejer til højre. Meter og sekunder hele vejen. */
export const DRIVE_GEOMETRY = Object.freeze({halfRoad:3.25,halfWidth:.9,halfLength:2.1,wheelbase:2.6,maxSteeringAngle:.58,junctions:[-110,-240],roadZ:[-475,45],sideX:170,cornerChamfer:2.2});
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const headingNorm=angle=>Math.atan2(Math.sin(angle),Math.cos(angle));
export function carPoint(pose,along=0,across=0){const s=Math.sin(pose.heading||0),c=Math.cos(pose.heading||0);return {x:pose.x+s*along+c*across,z:pose.z-c*along+s*across};}
export function pointOnRoad(x,z,g=DRIVE_GEOMETRY){return (Math.abs(x)<=g.halfRoad&&z>=g.roadZ[0]&&z<=g.roadZ[1])||
  (Math.abs(x)<=g.sideX&&g.junctions.some(j=>Math.abs(z-j)<=g.halfRoad))||
  // Hjørnet af hvert kryds er skåret af i en vinkel, så et almindeligt sving ikke rammer kantstenen.
  (g.cornerChamfer>0&&z>=g.roadZ[0]&&z<=g.roadZ[1]&&g.junctions.some(j=>{const dx=Math.abs(x)-g.halfRoad,dz=Math.abs(z-j)-g.halfRoad;return dx>=0&&dz>=0&&dx+dz<=g.cornerChamfer;}));}
/** Prøv forhjørnerne, siderne, baghjulene og midten af bagkofangeren. Bagerste hjørner rager lidt ud over kantstenen,
 * når en bil skærer ind, ligesom en rigtig bils gør, så baghjulene tjekkes i stedet. */
const ROAD_SAMPLES=g=>[[g.halfLength,-g.halfWidth],[g.halfLength,0],[g.halfLength,g.halfWidth],[0,-g.halfWidth],[0,0],[0,g.halfWidth],[-g.wheelbase/2,-g.halfWidth+.1],[-g.wheelbase/2,g.halfWidth-.1],[-g.halfLength,0]];
export function poseOnRoad(pose,g=DRIVE_GEOMETRY){for(const [along,across] of ROAD_SAMPLES(g)){
  const p=carPoint(pose,along,across);if(!pointOnRoad(p.x,p.z,g))return false;}return true;}
export function advanceVehicle(pose,speed,steering,dt,direction=1,g=DRIVE_GEOMETRY){
  if(![pose.x,pose.z,pose.heading,speed,steering,dt,direction].every(Number.isFinite)||dt<0)throw new TypeError('Invalid vehicle state');
  const distance=Math.max(0,speed)*dt*(direction<0?-1:1),angle=clamp(steering,-1,1)*g.maxSteeringAngle;
  const yaw=distance*Math.tan(angle)/g.wheelbase,mid=pose.heading+yaw/2;
  const next={x:pose.x+Math.sin(mid)*distance,z:pose.z-Math.cos(mid)*distance,heading:headingNorm(pose.heading+yaw)};
  return poseOnRoad(next,g)?{...next,blocked:false}:{x:pose.x,z:pose.z,heading:pose.heading,blocked:true};
}
/** Overlap af orienterede rektangler, for spillerens bil og en krydsende bil. */
export function carsOverlap(a,b,g=DRIVE_GEOMETRY){
  const vectors=p=>[{x:Math.sin(p.heading),z:-Math.cos(p.heading)},{x:Math.cos(p.heading),z:Math.sin(p.heading)}],av=vectors(a),bv=vectors(b);
  const d={x:b.x-a.x,z:b.z-a.z},dot=(u,v)=>u.x*v.x+u.z*v.z;
  return [...av,...bv].every(axis=>Math.abs(dot(d,axis))<=g.halfLength*Math.abs(dot(av[0],axis))+g.halfWidth*Math.abs(dot(av[1],axis))+
    g.halfLength*Math.abs(dot(bv[0],axis))+g.halfWidth*Math.abs(dot(bv[1],axis)));
}
/** Rutekreditten reserveres til en bil, der kører ad den oprindelige højre vognbane. */
export function onRoute(pose,g=DRIVE_GEOMETRY){return pose.x>=g.halfWidth-.2&&pose.x<=g.halfRoad-g.halfWidth+.2&&Math.cos(pose.heading)>.85;}
