export default function handler(req, res) {
  const uuid = 'd342d11e-d424-4583-b36e-524ab1f0afa4';
  const host = req.headers.host;
  const vless = `vless://${uuid}@${host}:443?encryption=none&security=tls&sni=${host}&fp=randomized&type=ws&host=${host}#Vercel_HighSpeed`;
  
  res.status(200).send(vless);
}
