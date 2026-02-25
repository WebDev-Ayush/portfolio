import backgroundSprLarge from '~/assets/spr-background-large.jpg';
import backgroundSprPlaceholder from '~/assets/spr-background-placeholder.jpg';
import backgroundSpr from '~/assets/spr-background.jpg';
import { Footer } from '~/components/footer';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { Fragment } from 'react';
import { baseMeta } from '~/utils/meta';

const title = 'Chatbot for student assistance';
const description =
  'AI-based chatbot to assist students with real-time query resolution using Python and NLP techniques.';
const roles = ['Python Development', 'NLP', 'Backend Integration'];

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const StudentChatbot = () => {
  return (
    <Fragment>
      <ProjectContainer>
        <ProjectBackground
          opacity={0.6}
          src={backgroundSpr}
          srcSet={`${backgroundSpr} 1080w, ${backgroundSprLarge} 2160w`}
          placeholder={backgroundSprPlaceholder}
        />
        <ProjectHeader title={title} description={description} url="" linkLabel="" roles={roles} />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>The problem</ProjectSectionHeading>
              <ProjectSectionText>
                Students often have repetitive questions about courses, schedules, and
                processes, but human support teams can’t be available 24/7. The goal was
                to design a chatbot that can answer common queries consistently and
                quickly, while remaining simple to extend and maintain.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>Solution overview</ProjectSectionHeading>
              <ProjectSectionText>
                I built an AI-based chatbot in Python using NLP techniques for intent
                recognition and entity extraction. The system maps user messages to
                predefined intents, then routes them to appropriate handlers which return
                responses or trigger backend calls.
              </ProjectSectionText>
              <ProjectSectionText>
                The architecture separates training data, intent definitions, and
                response logic so new question types can be added without rewriting the
                core engine. Logging is used to capture unmatched queries for continuous
                improvement.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectSectionHeading>Technical stack</ProjectSectionHeading>
            <ProjectSectionText>
              <strong>Languages & libraries:</strong> Python, NLP libraries (e.g. NLTK /
              spaCy style tokenization and intent classification), JSON for training data.
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>Backend:</strong> Modular intent handlers for FAQs, course info,
              deadlines, and support, with hooks to connect to REST APIs or databases.
            </ProjectSectionText>
            <ProjectSectionText>
              <strong>Features:</strong> Intent recognition, context-aware follow-up
              questions, and graceful fallback responses when confidence is low.
            </ProjectSectionText>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="l">
              <ProjectSectionHeading>Impact</ProjectSectionHeading>
              <ProjectSectionText>
                The chatbot demonstrates how common student queries can be automated with
                a Python-based NLP pipeline. It reduces manual load on support teams and
                provides a foundation that can be deployed behind a web UI or messaging
                platform like WhatsApp or Telegram.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};

