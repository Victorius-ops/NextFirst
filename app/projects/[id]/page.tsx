import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";


interface ProjectPageProps {
    params: Promise<{
        id: string
    }>;
}

export async function generateMetadata({
  params
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return {
      title: "Проект не найден"
    };
  }

  return {
    title: `${project.title} | DevBoard`,
    description: project.description
  };
}

export default async function ProjectPage({ params }: ProjectPageProps ) {

    const { id } = await params;

    // http://localhost:3000/projects/5
    // app/projects/[id]/page.tsx

    // {
    //     id: "5"
    // }

    const project = projects.find((item) => item.id === Number(id))

    if (!project) {
        notFound();
    }

    return (
        <main>
            <Link href="/projects">Назад к проектам</Link>
            <h1>{project?.title}</h1>
            <p>{project?.description}</p>
            <h3>Технологии:</h3>
            <p>{project?.technologies}</p>
            <p>ID проекта:{project?.id} </p>
        </main>
    )
}