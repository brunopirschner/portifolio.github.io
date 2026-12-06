import Contato from "@/components/Contato";
import Habilidades from "@/components/Habilidades";
import Home from "@/components/Home";
import Projetos from "@/components/Projetos";
import SobreMim from "@/components/SobreMim";

export default function Page() {
  return (
    <>
      <Home />
      <SobreMim />
      <Habilidades />
      <Projetos />
      <Contato />
    </>
  );
}
