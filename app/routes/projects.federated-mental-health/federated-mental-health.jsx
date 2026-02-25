import backgroundSprLarge from '~/assets/spr-background-large.jpg';
import backgroundSprPlaceholder from '~/assets/spr-background-placeholder.jpg';
import backgroundSpr from '~/assets/spr-background.jpg';
import { Footer } from '~/components/footer';
import { Image } from '~/components/image';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectImage,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { Fragment } from 'react';
import { media } from '~/utils/style';
import { baseMeta } from '~/utils/meta';

const title = 'Federated learning for mental health monitoring';
const description =
  'End-to-end federated learning system for privacy-preserving mental health monitoring using Python, TensorFlow, and secure aggregation.';
const roles = [
  'Machine Learning',
  'Backend Development',
  'Full-Stack Integration',
  'Research & Documentation',
];

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const FederatedMentalHealth = () => {
  return (
    <Fragment>
      <ProjectContainer>
        <ProjectBackground
          opacity={0.6}
          src={backgroundSpr}
          srcSet={`${backgroundSpr} 1080w, ${backgroundSprLarge} 2160w`}
          placeholder={backgroundSprPlaceholder}
        />
        <ProjectHeader
          title={title}
          description={description}
          url=""
          linkLabel=""
          roles={roles}
        />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>The problem</ProjectSectionHeading>
              <ProjectSectionText>
                Mental health data is highly sensitive, but traditional centralised machine
                learning pipelines require raw data to be sent to a single server. The
                goal of this project was to build a system that can train accurate models
                for early mental health risk detection while keeping user data on-device.
              </ProjectSectionText>
              <ProjectSectionText>
                We needed an approach that could support multiple institutions, handle
                heterogeneous data, and still provide strong privacy guarantees without
                degrading model performance.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>Solution overview</ProjectSectionHeading>
              <ProjectSectionText>
                I implemented a federated learning architecture in Python using
                TensorFlow. Instead of sending raw data to the server, each client
                trains a local model on-device and only shares model updates. The
                server performs secure aggregation to update a global model that is
                redistributed to all clients.
              </ProjectSectionText>
              <ProjectSectionText>
                The project includes data preprocessing pipelines, feature engineering,
                and evaluation scripts so we can compare federated performance against a
                centralised baseline. I also worked on configuration and orchestration
                scripts to run multiple training rounds with different hyperparameters.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectSectionHeading>Technical stack</ProjectSectionHeading>
            <ProjectSectionText>
              <strong>Languages & frameworks:</strong> Python, TensorFlow, NumPy, Pandas
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>ML:</strong> Federated averaging, classification models for risk
              prediction, evaluation metrics such as accuracy and F1-score
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>System:</strong> Client-server orchestration, secure aggregation of
              model weights, automated training loops, and experiment tracking.
            </ProjectSectionText>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>Key contributions & outcomes</ProjectSectionHeading>
              <ProjectSectionText>
                I handled the end-to-end implementation, including data pipelines,
                federated training logic, and documentation. The system successfully
                trained models without centralising raw mental health data, showing that
                privacy-preserving monitoring is feasible with minimal accuracy loss.
              </ProjectSectionText>
              <ProjectSectionText>
                The project also produced a reusable codebase and documentation that can
                be extended for other healthcare use cases or integrated with a
                full-stack dashboard in future work.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};

