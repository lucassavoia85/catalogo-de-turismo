import Title from "./components/Title";
import Grid from "./components/Grid";
import  locais  from "@/lib/locais";

export default function Home() {
  return (
    <>
    <Title title="Lugares de destaque" />
  <Grid lugares={locais} />
    </>
  );
}
