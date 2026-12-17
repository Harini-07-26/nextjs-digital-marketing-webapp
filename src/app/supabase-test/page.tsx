import { createClient } from '@/lib/supabse/server';

export default async function SupabaseTestPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.from('connection_test').select('*');

  if (error) {
    return <div>Supabase connection failed: {error.message}</div>;
  }

  return (
    <div>
      <h1>Supabase Connection Successful!</h1>

      {data.map((item) => (
        <p key={item.id}>{item.message}</p>
      ))}
    </div>
  );
}
