import { Card } from "@/components/fs-card/card";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-center">Hello World</h1>
      <Card  sourse={"/loopy.jpg"} title={"Streamlining your design process today."} desc={"In today’s fast-paced digital landscape, fostering seamless collaboration among Developers and IT Operations."}/>
    </div>
  );
}
