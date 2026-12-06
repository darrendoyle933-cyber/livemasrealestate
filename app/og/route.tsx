import { ImageResponse } from "next/og";
export const contentType = "image/png";
export async function GET() {
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:"76px",background:"#F7F4EE",color:"#0C4072",fontFamily:"sans-serif"}}><div style={{display:"flex",fontSize:26,letterSpacing:7,color:"#D6A431",fontWeight:700}}>LIVEMAS PROPERTIES</div><div style={{display:"flex",flexDirection:"column",fontSize:66,fontWeight:700,lineHeight:1.12,marginTop:28}}>Property. Built<br/>with purpose.</div><div style={{display:"flex",fontSize:26,marginTop:26,color:"#526575"}}>Real estate and construction in Kumasi, Ghana</div><div style={{display:"flex",width:118,height:7,background:"#35B6C9",marginTop:36}}/></div>, {width:1200,height:630});
}
