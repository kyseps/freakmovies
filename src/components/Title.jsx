
import { Helmet } from "react-helmet";

export default function Title({ children }) {
  return (
    <Helmet>
      <title>FreakMovies | {children || "Fill Title"}</title>
    </Helmet>
  );
}
