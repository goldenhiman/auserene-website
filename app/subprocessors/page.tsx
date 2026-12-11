import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import { PolicyShell } from "../policy-shell";
import { SUPPORT_EMAIL } from "../site";

export const metadata: Metadata = pageMetadata({
  path: "/subprocessors",
  title: "Subprocessors — Auserene",
  description:
    "The third-party companies that process data on Auserene's behalf to operate the app, and what each one receives.",
});

export default function Subprocessors() {
  return (
    <PolicyShell>
        <h1>Subprocessors</h1>
        <p className="policy-meta">Last updated: 12 December 2026</p>

        <p>
          This page lists the third-party companies (&ldquo;subprocessors&rdquo;)
          that process data on Auserene&rsquo;s behalf to operate the app. We send
          each one the <strong>minimum data it needs</strong>, and we choose
          providers for our most sensitive data based on their data-handling
          terms. For how this fits into our overall data practices, see our{" "}
          <a href="/privacy-policy">Privacy Policy</a>.
        </p>
        <p>
          A core principle: your{" "}
          <strong>raw journal entries and conversations</strong> are sent only to
          our language-model and embedding providers, which are contractually
          prohibited from training on your content. Our{" "}
          <strong>
            text-to-speech providers receive only the short generated meditation
            script &mdash; never your raw journal text.
          </strong>{" "}
          Our analytics, subscription, and sign-in providers never receive any
          note, voice note, mood entry, or conversation content.
        </p>

        <hr />

        <h2>Language model &amp; embedding providers</h2>
        <p>
          These receive your journal/conversation content (decrypted in our secure
          server environment only to build each request) to generate the
          companion&rsquo;s responses, reflections, and the searchable memory that
          gives the companion continuity. All are contractually prohibited from
          training on your content and delete inputs on short retention schedules
          (approximately 30 days or sooner).
        </p>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data received</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Fireworks AI</strong>
                </td>
                <td>
                  Generates the companion&rsquo;s responses, reflections and
                  meditations, and the embeddings used for memory and recall
                </td>
                <td>
                  Session and journal content and derived context &mdash; under
                  zero-data-retention terms: not stored after the response is
                  generated
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Speech-to-text provider</h2>
        <p>
          This receives the audio of a voice note, returns the transcript, and
          keeps nothing. It processes audio under{" "}
          <strong>zero-data-retention</strong> terms, and we do not store the
          audio either. It never receives your written journal or conversation
          history.
        </p>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data received</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Groq</strong>
                </td>
                <td>Transcribes voice notes</td>
                <td>Voice-note audio, transiently; zero data retention</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Image provider</h2>
        <p>
          For Premium Art of the day, this receives a short scene description
          written from the feeling of your day, with no names, people, private
          places, dates, or words, plus the art style you chose, and returns a
          picture.{" "}
          <strong>
            It never receives your journal, notes, conversations, voice, or
            anything that identifies you.
          </strong>{" "}
          Because nothing personal is sent, it is not used under
          zero-data-retention terms; the description and the image may be kept
          under the provider&rsquo;s own policies. It may not use them for
          training.
        </p>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data received</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Together AI</strong> (running Black Forest Labs&rsquo; FLUX model)
                </td>
                <td>Paints Art of the day (Premium)</td>
                <td>A scene description and the chosen art style; no personal content</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Text-to-speech provider</h2>
        <p>
          This receives only the short, generated meditation script to turn into
          audio.{" "}
          <strong>
            It never receives your raw journal text or conversations.
          </strong>{" "}
          The script can reflect how your day felt and can include your
          name. It is processed under <strong>zero-data-retention</strong>{" "}
          terms: the script is not stored after the audio is made. The finished
          audio waits behind a private, signed link for up to one day so our
          server can collect it, and is then removed. Until 12 December 2026 we
          used Inworld AI directly, without zero-data-retention terms; it may
          still hold scripts and audio from before that date under its own
          policies until they are deleted.
        </p>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data received</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Cloudflare</strong> (running Inworld AI&rsquo;s voice model)
                </td>
                <td>Voices generated meditation scripts and your name</td>
                <td>
                  Short generated script text, your name and its pronunciation;
                  zero data retention for the script, audio kept up to one day
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Analytics, subscriptions &amp; sign-in providers</h2>
        <p>
          These receive an internal user identifier and event or device data.{" "}
          <strong>None of them receives any note, mood, or conversation content.</strong>
        </p>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data received</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>PostHog</strong>
                </td>
                <td>
                  Product analytics &mdash; optional, off via Settings &rarr;
                  Share anonymous usage. Crash and error reports &mdash; on by
                  default, off via Settings &rarr; Send crash reports
                </td>
                <td>
                  Action events only (note saved, session started, meditation
                  completed), internal user id, app version, device type. No
                  advertising identifier, no cross-app tracking. Crash reports:
                  error type, code location, app version, device model and OS,
                  internal user id; no error messages, notes, chats, voice, or
                  screenshots
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Superwall</strong>
                </td>
                <td>Subscription and paywall service</td>
                <td>
                  Internal user id, purchase and subscription events from the App
                  Store, device attributes for paywall display (model, OS and app
                  version, locale, screen size)
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Apple</strong>
                </td>
                <td>App Store, StoreKit, Sign in with Apple, App Attest</td>
                <td>
                  Purchases and subscriptions under Apple&rsquo;s terms; sign-in
                  identifier if you use Sign in with Apple; a device attestation
                  that the app is genuine (no personal data)
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Resend</strong> (Resend, Inc.)
                </td>
                <td>Email delivery</td>
                <td>
                  Your email address and a one-time sign-in code, if you sign in
                  with email
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Google</strong> (Google LLC)
                </td>
                <td>Google Sign-In</td>
                <td>
                  Sign-in identifier and Google account email, if you use Google
                  Sign-In
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Infrastructure &amp; security providers</h2>
        <div className="policy-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data received</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Google Firebase</strong> (Google LLC)
                </td>
                <td>
                  Authentication (email, phone, Apple, Google), App Check, database,
                  file storage, and server functions &mdash; our core hosting
                </td>
                <td>All stored app data (encrypted at rest where sensitive)</td>
              </tr>
              <tr>
                <td>
                  <strong>Google Cloud KMS</strong> (Google LLC)
                </td>
                <td>
                  Holds the master key that protects each user&rsquo;s encryption
                  key
                </td>
                <td>Encryption key material only &mdash; no user content</td>
              </tr>
            </tbody>
          </table>
        </div>

        <hr />

        <h2>Changes to this list</h2>
        <p>
          We may add, remove, or change subprocessors as the app evolves. When we
          do, we update this page and the date above. For material changes,
          we&rsquo;ll also note it in the app where appropriate.
        </p>
        <p>
          Questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>
            <strong>{SUPPORT_EMAIL}</strong>
          </a>
        </p>
    </PolicyShell>
  );
}
