import sliceBackgroundLarge from '~/assets/slice-background-large.jpg';
import sliceBackgroundPlaceholder from '~/assets/slice-background-placeholder.jpg';
import sliceBackground from '~/assets/slice-background.jpg';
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

const title = 'Real-time face emotion detection';
const description =
  'A real-time face emotion detection system built with Python and OpenCV to classify facial expressions through a simple desktop GUI.';
const roles = ['Computer Vision', 'Python Development', 'GUI Development'];

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const FaceEmotionDetection = () => {
  return (
    <Fragment>
      <ProjectContainer>
        <ProjectBackground
          opacity={0.7}
          src={sliceBackground}
          srcSet={`${sliceBackground} 1280w, ${sliceBackgroundLarge} 2560w`}
          placeholder={sliceBackgroundPlaceholder}
        />
        <ProjectHeader title={title} description={description} url="" linkLabel="" roles={roles} />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>The idea</ProjectSectionHeading>
              <ProjectSectionText>
                This project explores how computer vision and machine learning can be
                used to recognise human emotions from facial expressions in real time.
                The goal was to build a working prototype that can detect faces from a
                webcam feed and classify emotions like happy, sad, angry, or neutral.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectSectionHeading>How it works</ProjectSectionHeading>
            <ProjectSectionText>
              <strong>Detection:</strong> OpenCV is used to capture frames from the webcam
              and detect faces using pre-trained Haar cascades or DNN-based detectors.
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>Preprocessing:</strong> Faces are cropped, normalised, and resized
              before being passed to the model. This improves consistency and accuracy.
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>Classification:</strong> A trained emotion recognition model predicts
              the most likely expression for each face in the frame, and the result is
              drawn as a label on top of the video stream.
            </ProjectSectionText>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectSectionHeading>Technical details</ProjectSectionHeading>
            <ProjectSectionText>
              <strong>Languages & libraries:</strong> Python, OpenCV, NumPy, and a deep
              learning framework (TensorFlow / Keras style pipeline) for training the
              emotion classifier.
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>Dataset:</strong> Trained and evaluated on publicly available facial
              expression datasets to recognise multiple emotion classes.
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>Interface:</strong> A simple GUI window shows live video with
              bounding boxes and emotion labels over detected faces.
            </ProjectSectionText>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>What I learned</ProjectSectionHeading>
              <ProjectSectionText>
                This project strengthened my understanding of real-time computer vision
                pipelines, model optimisation for fast inference, and designing user
                interfaces that clearly communicate ML predictions. It also highlighted
                challenges around lighting conditions, occlusions, and dataset bias in
                emotion recognition.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};

