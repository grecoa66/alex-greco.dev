import { Pill } from "@/app/components/Pill";
import { Button, LinkButton } from "@/app/components/Button";
import { ExperiencePanel } from "@/app/components/ExperiencePanel";
import { ReactNode } from "react";
import "~/components/Header.css";

const ComponentPanel = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <div className="flex flex-col gap-3 rounded-md bg-[#f4f4f4] p-4 dark:bg-[#242424]">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </div>
  );
};

const ComponentsPage = () => {
  return (
    <div className="flex flex-col gap-4 p-4">
      <h1 className="text-4xl font-bold">Components</h1>

      <ComponentPanel title="Button">
        <h3 className="">Enabled</h3>
        <div className="flex flex-row gap-2">
          <Button text={"Base Button"} />
          <Button text={"Danger Button"} variant="danger" />
          <Button text={"Inverse Button"} variant="inverse" />
        </div>
        <h3 className="">Disabled</h3>
        <div className="flex flex-row gap-2">
          <Button text={"Base Button"} disabled={true} />
          <Button text={"Danger Button"} variant="danger" disabled={true} />
          <Button text={"Inverse Button"} variant="inverse" disabled={true} />
        </div>
        <h3 className="">Links</h3>
        <div className="flex flex-row gap-2">
          <LinkButton
            text={"Link Button"}
            href={"/css-playground/components"}
          />
          <LinkButton
            text={"Link Button"}
            href={"/css-playground/components"}
            variant="danger"
          />
          <LinkButton
            text={"Link Button"}
            href={"/css-playground/components"}
            variant="inverse"
          />
        </div>
      </ComponentPanel>
      <ComponentPanel title="Pill">
        <Pill text={"Pill Component"} />
      </ComponentPanel>
      <ComponentPanel title="Name gradient">
        <h3>Home page</h3>
        <p className="name-gradient text-8xl">Alex Greco</p>
        <h3>Blog title</h3>
        <p className="name-gradient text-4xl font-bold">Ninety-Nine Percent AI</p>
      </ComponentPanel>
      <ComponentPanel title="Experience card">
        <ExperiencePanel
          date="Mar 2025 - Present"
          title="Senior Software Engineer - The Langston Company"
          description="Built full-stack features for a consumer insights platform, including tools for labeling, transforming, and synthesizing research data."
          tech={
            <>
              <Pill text="Next.js" />
              <Pill text="Typescript" />
              <Pill text="PostgreSQL" />
            </>
          }
        />
      </ComponentPanel>
    </div>
  );
};

export default ComponentsPage;
