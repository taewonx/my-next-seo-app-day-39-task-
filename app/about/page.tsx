import Image from "next/image";

export const metadata = {
  title: "소개 페이지",
  description: "이 사이트는 Next.js와 TS를 사용합니다.",
}

export default function About() {
  return (
    <>
    <p>이 사이트는 Next.js와 TS를 사용합니다.</p>
    <Image
     src="/next.svg"
     alt="Next.js Logo"
     width={100}
     height={100} 
     priority/>
    </>
  );
}
  