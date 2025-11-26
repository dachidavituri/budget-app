import { fetchData } from "../helpers";
import { useLoaderData } from "react-router-dom";

export const dashboardLoader = () => {
  const userName = fetchData("userName");
  console.log(`username`, userName);
  return { userName };
};

const Dashboard: React.FC = () => {
  const { userName } = useLoaderData();

  return (
    <div>
      <h1>{userName}</h1>Dashboard
    </div>
  );
};
export default Dashboard;
