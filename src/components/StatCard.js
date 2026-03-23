export default function StatCard({ title, value }) {

  return (

    <div className="card p-4 shadow-sm text-center">

      <h6 className="text-muted">{title}</h6>

      <h3>{value}</h3>

    </div>

  );

}
  