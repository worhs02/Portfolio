import styled from "styled-components";
import Github from "public/github.svg";
import Website from "public/website.svg";
import Download from "public/download.svg";
import { media } from "styles/theme";

const ProjectBox = ({ project, idx }: any) => {
  const isEven = (idx + 1) % 2 === 0;
  return (
    <Container data-aos={isEven ? "flip-right" : "flip-left"}>
      <div
        className={
          isEven ? "container blue-container" : "container green-container"
        }
      >
        <div className="title">{project.title}</div>
        <div className="date">{project.date}</div>
        <div className="skills">
          {project.skills.map((skill: string) => (
            <div className="skills__skill">{skill}</div>
          ))}
        </div>
        <div className="about">{project.about}</div>

        {/* <div>{project?.website}</div>
        <div>{project?.github}</div> */}
        <div style={{ marginTop: "0.5rem" }}>
          {project.contents.map((content: string) => (
            <div className="content">{content}</div>
          ))}
        </div>
        <div className="icons">
          {project?.github && (
            <Github
              className="svg"
              onClick={() => window.open(project.github)}
            />
          )}
          {project?.website && (
            <Website
              className="svg"
              onClick={() => window.open(project.website)}
            />
          )}
          {project?.download && (
            <Download
              className="svg"
              onClick={() => window.open(project.download)}
            />
          )}
        </div>
      </div>
    </Container>
  );
};

const Container = styled.div`
  .container {
    padding: 2rem;
    position: relative;
    border-radius: 2rem;
    background-color: #F5EFE6;
    color: #3E3731;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    ${media.mobile} {
      margin-bottom: 1rem;
    }
    .title {
      font-weight: 800;
      position: absolute;
      padding: 1rem;
      border-radius: 2rem;
      top: -2rem;
      padding: 1rem;
    }
    .date {
      padding: 0.5rem 1.2rem;
      position: absolute;
      background-color: #E8DCC8;
      color: #3E3731;
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: 1rem;
      top: -0.1rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      ${media.mobile} {
        top: -0.2rem;
        font-size: 0.9rem;
        padding: 0.4rem 1rem;
      }
    }
    .skills {
      display: flex;
      margin: 0.5rem 0;
      &__skill {
        background-color: #9B8B7E;
        color: #FAF8F3;
        font-weight: 600;
        padding: 0.4rem 0.8rem;
        border-radius: 0.8rem;
        :not(:first-child) {
          margin-left: 0.5rem;
          ${media.mobile} {
            margin-left: 0;
          }
        }
      }
      ${media.mobile} {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        &__skill {
          margin-right: 0.5rem;
          margin-top: 0.3rem;
          padding: 0.2rem 0.3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
      }
    }
    .about {
      margin: 0.5rem 0;
      font-weight: 800;
      font-size: 1.2rem;
    }
    .content {
      line-height: 1.5rem;
      ${media.mobile} {
        line-height: 2rem;
      }
    }
    .icons {
      display: flex;
      position: absolute;
      bottom: -1rem;
      right: 2rem;
      ${media.mobile} {
        bottom: -2.5rem;
      }
    }
    .svg {
      cursor: pointer;
      :hover {
        fill: white;
      }
      :not(:last-child) {
        margin-right: 0.5rem;
      }
      ${media.mobile} {
        width: 3rem;
      }
    }
  }

  .green-container {
    margin-right: 30rem;
    border: 0.2rem solid #A0826D;
    .title {
      color: #FAF8F3;
      background-color: #A0826D;
      border: 0.2rem solid #A0826D;
      left: -3rem;
      transform: rotate(-10deg);
    }
    .date {
      right: 2rem;
    }
    .about {
      color: #8B7E74;
      font-weight: 800;
    }
    .svg {
      fill: #A0826D;
    }
    ${media.mobile} {
      margin-right: 0;
    }
  }

  .blue-container {
    margin-left: 30rem;
    border: 0.2rem solid #C9A88A;
    .title {
      color: #3E3731;
      background-color: #C9A88A;
      border: 0.2rem solid #C9A88A;
      right: -3rem;
      transform: rotate(10deg);
    }
    .date {
      left: 2rem;
    }
    .about {
      color: #8B7E74;
      font-weight: 800;
    }
    .svg {
      fill: #C9A88A;
    }
    ${media.mobile} {
      margin-left: 0;
    }
  }
`;

export default ProjectBox;
