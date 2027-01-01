import { Abertura } from "@/components/versoes/Abertura";
import { Montagem } from "@/components/versoes/Montagem";
import { PaginaMontagem } from "@/components/versoes/PaginaMontagem";

export default function Pagina() {
  return (
    <PaginaMontagem
      abertura={<Abertura />}
      camadas={
        <div className="-mx-5 mb-12 max-w-[760px] overflow-hidden md:mx-auto">
          <Montagem />
        </div>
      }
    />
  );
}
