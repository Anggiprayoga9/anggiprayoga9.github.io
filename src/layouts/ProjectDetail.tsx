import { useParams, Navigate } from "react-router-dom";
import { portfolioData } from "../data/PortofolioData";
import { ProjectDetailLayout } from "../layouts/ProjectDetailLayout";

export const PortfolioDetail = () => {
  const { slug } = useParams();

  const project = portfolioData.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return <ProjectDetailLayout projectData={project} />;
};
