import pg from 'pg';
const {Pool}=pg;
let pool;
export function getPool(){if(!process.env.DATABASE_URL)throw new Error('Database is not configured. Set DATABASE_URL in server/.env.');if(!pool)pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='true'?{rejectUnauthorized:false}:undefined,max:10,idleTimeoutMillis:30000,connectionTimeoutMillis:5000});return pool}
export async function query(text,params=[]){return getPool().query(text,params)}
export async function checkDatabase(){await query('SELECT 1')}
