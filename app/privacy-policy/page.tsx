import type { Metadata } from "next";
import { pageMetadata } from "../seo";
import { PolicyShell } from "../policy-shell";
import { SUPPORT_EMAIL } from "../site";

export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy — Auserene",
  description:
    "How Auserene collects, uses, and protects your information — and the choices and rights you have.",
});

const Mail = () => <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function PrivacyPolicy() {
  return (
    <PolicyShell>
        <h1>Privacy Policy</h1>
        <p className="policy-meta">
          Last updated: 12 December 2026 &middot; Effective: 12 December 2026
        </p>

        <h2>Who we are</h2>
        <p>
          Auserene is a journaling and AI companion app for iOS. Auserene is
          operated by <strong>Himanshu Pathak</strong>, an individual developer
          based in India (&ldquo;Auserene,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;). This Privacy Policy explains
          what we collect, how we use it, who processes it on our behalf, and the
          choices and rights you have.
        </p>
        <p>
          This app is intended for users{" "}
          <strong>16 years of age or older</strong>. We do not knowingly collect
          information from anyone under 16.
        </p>
        <p>
          If you have questions or want to exercise any privacy right, contact us
          at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>
            <strong>{SUPPORT_EMAIL}</strong>
          </a>
          . Our <a href="/support">support page</a> explains what to expect.
        </p>

        <hr />

        <h2>The short version</h2>
        <ul>
          <li>
            Auserene is a private space to reflect. The journaling you do, your
            mood entries, and the conversations you have with the companion are
            the most personal things in the app, and we treat them that way.
          </li>
          <li>
            We <strong>encrypt your sensitive content at rest</strong> using
            per-user encryption keys.
          </li>
          <li>
            We <strong>do not use advertising or ad networks</strong>, we
            don&rsquo;t track you across apps or websites, and we don&rsquo;t
            collect advertising identifiers. We use one product-analytics tool
            that receives <strong>action events only</strong> (for example
            &ldquo;a note was saved&rdquo;), never what you wrote. It is off
            until you say yes, and you can change your mind in Settings.
          </li>
          <li>
            To generate, transcribe, and voice your sessions, we send the{" "}
            <strong>minimum necessary</strong> data to a small set of AI
            providers whose terms{" "}
            <strong>do not allow training on your content</strong>, with one
            narrow exception for our voice provider, described below.{" "}
            Your raw journal entries reach only our language and embedding
            providers &mdash; never our voice or image providers.
          </li>
          <li>
            Your content is <strong>never sold</strong> and{" "}
            <strong>never used for advertising or marketing</strong>.
          </li>
          <li>
            You can{" "}
            <strong>
              delete your account and all of your data from inside the app,
            </strong>{" "}
            permanently, at any time.
          </li>
        </ul>
        <p>The rest of this policy is the detail behind those statements.</p>

        <hr />

        <h2>What we collect</h2>

        <h3>Information you give us directly</h3>
        <ul>
          <li>
            <strong>Account information:</strong> depending on how you sign in,
            your email address and a password (handled by our authentication
            provider), your phone number (for phone sign-in, verified by a
            one-time code), or the identifier that Apple or Google returns to us
            when you use Sign in with Apple or Google Sign-In. A display name if
            you provide one.
          </li>
          <li>
            <strong>Date of birth:</strong> asked once during setup, because
            Auserene is only for people 16 and older. Kept with your profile and
            used for nothing else.
          </li>
          <li>
            <strong>Your agreement:</strong> the date and time you accepted the
            Terms of Service and this Privacy Policy and confirmed you are 16 or
            older.
          </li>
          <li>
            <strong>Your consent to processing health information:</strong> when
            you gave it, which version of the consent text you saw (and a
            fingerprint of that exact text), your device language, and the app
            version, and, if you withdraw it, when. See{" "}
            <em>Your consent to processing health information</em> below.
          </li>
          <li>
            <strong>Onboarding responses:</strong> your stated preferences for
            pace, directness, how you&rsquo;d like to be addressed, and your
            free-text answer to what&rsquo;s on your mind. These shape how the
            companion is present with you.
          </li>
          <li>
            <strong>Your journaling and conversations:</strong> the text of your
            sessions, conversations with the companion, and any journal entries,
            moods, reflections, or notes you record.
          </li>
          <li>
            <strong>Voice recordings:</strong> if you record a voice note, the
            audio is sent to a speech-to-text provider and converted to text. The
            audio is transient: it is used only for transcription and is not
            stored by us or by the provider afterwards (see{" "}
            <em>How long we keep your data</em>). The resulting text is treated
            like any other note.
          </li>
          <li>
            <strong>Preferences and settings:</strong> session length, preferred
            time, pronouns, and similar in-app choices.
          </li>
          <li>
            <strong>Optional uploads:</strong> a profile avatar image, if you add
            one.
          </li>
          <li>
            <strong>Photos you add to notes, chats, and people:</strong> the app
            keeps a small copy on your phone for everyday use. So they come back
            on a new phone or after reinstalling, each photo is{" "}
            <strong>encrypted on your phone with your personal key</strong>{" "}
            before it is backed up to our storage. We store only that encrypted
            copy and cannot see the photo. Deleting the note, the chat, the
            person&rsquo;s photo, the person, or your account deletes its backup;
            signing out removes the copies on that phone.
          </li>
          <li>
            <strong>Photos that stay on your phone:</strong> photos you choose as
            the background of a saved quote are kept only on your phone and never
            uploaded. Deleting the quote or signing out removes them.
          </li>
        </ul>

        <h3>Information created by the app as you use it</h3>
        <p>
          To make the companion feel like it remembers you, the app derives a
          private, evolving understanding of <em>how to be present with you</em>{" "}
          and <em>the world as you&rsquo;ve described it</em> &mdash; for example,
          themes you return to, what tends to help you feel settled, and goals
          you&rsquo;ve named. This is descriptive only.{" "}
          <strong>
            We do not create, store, or infer any medical, psychiatric, or
            clinical assessment, diagnosis, or condition label about you,
            anywhere.
          </strong>{" "}
          This derived understanding is visible to you inside the app, and you can
          edit, correct, or remove any part of it.
        </p>
        <p>
          This memory, including the numeric representations (embeddings) the app
          uses to find related entries, is stored encrypted on our servers. It is
          sent to our language-model provider only while a reply is being
          written, under the same zero-data-retention terms described below.
        </p>
        <h3>Art of the day</h3>
        <p>
          When Auserene writes your journal entry, it also writes a short scene
          description for that day&rsquo;s picture: a landscape, a still life, a
          sky, chosen to echo how the day felt. It is a symbol, not a record. It
          never contains names, people you mentioned, private places, dates, or
          any words to show in the picture, and we check every description for
          these before it is used. The description is stored encrypted with your
          other content. With Premium, it is turned into an image in the art
          style you pick; the image is stored with your account and deleted with
          it. You can choose a pattern drawn on your phone instead, or no art at
          all, in <em>Settings &rarr; Art of the day</em>.
        </p>

        <h3>Apple Health</h3>
        <p>
          If you turn it on in <em>Settings &rarr; Save to Apple Health</em>, Auserene
          saves two things to Apple Health on your iPhone: the minutes of
          meditations and breathing sessions you finish (as Mindful Minutes),
          and the moods you log (as State of Mind &mdash; how pleasant it felt,
          plus any feelings and areas of life that match Apple&rsquo;s list).
          Your note text is never saved there. Auserene{" "}
          <strong>does not read any data from Apple Health</strong>, and nothing
          it saves there is sent to us or to anyone else. You can turn it off in
          Settings, and remove the data or the permission in the Health app at
          any time.
        </p>

        <h3>Your town (optional)</h3>
        <p>
          If you allow it, Auserene uses your iPhone&rsquo;s location to find
          the town or city you are in, and sends that name (for example
          &ldquo;Pune, Maharashtra, India&rdquo;) with the first message of each
          chat, so the companion understands your day and the places you
          mention. The town is worked out on your iPhone using Apple&rsquo;s
          location service; your exact location (coordinates) never leaves your
          phone and is never sent to us. The town name is stored, encrypted,
          with that message as part of the conversation and is deleted with it.
          It is only used to generate replies. Auserene only asks for location
          while you are using the app, never in the background. You can say no
          when asked, and turn it off any time in{" "}
          <em>Settings &rarr; Use my location in chats</em>; with it off, only
          the time is sent with your messages.
        </p>

        <h3>Siri, Shortcuts and the share sheet</h3>
        <p>
          You can save a note or log a mood by asking Siri, from the Shortcuts
          app, or by sharing text or a link to Auserene from another app.
          Siri&rsquo;s speech recognition is provided by Apple under
          Apple&rsquo;s privacy terms. What you save waits on your iPhone, in
          storage only Auserene can open, until you next open the app; then it
          becomes a note like any other and is handled as described above.
        </p>

        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>A user identifier</strong> assigned at account creation, used
            to associate your data with your account and, in the services below,
            to tell your account apart from others without using your name or
            email.
          </li>
          <li>
            <strong>Basic operational data</strong> such as usage counts and
            timestamps, your device timezone and local time (so sessions,
            reminders and replies match your time of day; the time a message
            was sent is stored with it), and aggregate token/cost counters we use to
            run and budget the service. These do not contain the content of your
            journals or conversations.
          </li>
          <li>
            <strong>Subscription status and purchase history</strong> reported by
            the App Store: which plan you are on, when it started, when it renews
            or ends, and whether you are in a trial. We never see your payment
            card or Apple ID password.
          </li>
          <li>
            <strong>Product-analytics events:</strong> the fact that an action
            happened (a note was saved, a session started, a meditation was
            completed), with a timestamp and the app version. Never the content
            of a note or conversation. Off unless you agree to it during setup or
            in Settings; see <em>Your choices</em>.
          </li>
          <li>
            <strong>Device attributes for paywall display:</strong> device model,
            OS version, app version, locale, and screen size, used by our
            subscription service to show the right paywall in the right language
            and currency.
          </li>
          <li>
            We <strong>do not</strong> collect advertising identifiers (IDFA) or
            precise location (only the optional town name described above), we do <strong>not</strong> use Apple&rsquo;s App
            Tracking Transparency tracking, and we do <strong>not</strong> track
            you across other companies&rsquo; apps or websites.
          </li>
        </ul>

        <hr />

        <h2>How we use your information</h2>
        <ul>
          <li>
            To provide the core experience: your sessions, the companion&rsquo;s
            responses, generated reflections, transcribed voice notes, and voiced
            meditations.
          </li>
          <li>
            To maintain continuity &mdash; so the companion can be present in a
            way that reflects what you&rsquo;ve shared over time.
          </li>
          <li>
            To manage your subscription and unlock the features you have paid
            for.
          </li>
          <li>
            To understand, in aggregate, which parts of the app are used and
            where people get stuck, so we can improve it.
          </li>
          <li>To operate, secure, debug, and budget the service.</li>
          <li>
            To communicate with you about your account or material changes to the
            service.
          </li>
        </ul>
        <p>
          We do <strong>not</strong> sell your personal information. We do{" "}
          <strong>not</strong> share it for cross-context behavioral advertising.
          We do <strong>not</strong> use your content to train our own models, and
          our AI providers&rsquo; terms do not allow training on it, with one
          narrow exception for our voice provider (see below).
        </p>

        <h3>Our legal bases</h3>
        <p>
          Where data protection law asks us to name a legal basis (for example
          the UK and EU GDPR), we rely on:
        </p>
        <ul>
          <li>
            <strong>Your explicit consent</strong> for your mood entries, journal
            text, voice notes, and conversations, because they can reveal
            information about your mental health (health data, a special
            category under GDPR Article 9(2)(a)). We ask for it in the app before
            any of it is kept, and you can withdraw it at any time.
          </li>
          <li>
            <strong>Our contract with you</strong> for your account, your
            subscription, and providing the features you use.
          </li>
          <li>
            <strong>Your consent</strong> for product analytics, which are off
            until you turn them on.
          </li>
          <li>
            <strong>Our legitimate interests</strong> in keeping the service
            secure and working: preventing abuse, and the crash and error reports
            described below, which carry no journal or conversation content and
            which you can switch off.
          </li>
          <li>
            <strong>Legal obligations</strong>, where the law requires us to keep
            or disclose information.
          </li>
        </ul>

        <hr />

        <h2>Your sensitive personal content</h2>
        <p>
          Your mood entries, journal text, voice notes, and conversations with the
          companion can reveal things about your emotional and mental well-being.
          We treat all of it as <strong>sensitive personal content</strong>. That
          means, plainly:
        </p>
        <ul>
          <li>
            It is <strong>encrypted at rest with a key unique to you</strong>.
          </li>
          <li>
            It is used <strong>only to provide the app to you</strong> &mdash; to
            generate your sessions and to give the companion continuity.
          </li>
          <li>
            It is <strong>never used for advertising or marketing</strong>, never
            used to build profiles for anyone else, and{" "}
            <strong>never sold, rented, or shared</strong> with data brokers,
            advertisers, insurers, employers, or anyone else.
          </li>
          <li>
            It is <strong>never sent to our analytics or subscription providers</strong>.
            They see only that an action happened, not what you wrote or said.
          </li>
          <li>
            It reaches only the AI providers named below, only to the extent
            needed to generate a response, and under the training and retention
            terms described there.
          </li>
        </ul>

        <h3>Your consent to processing health information</h3>
        <p>
          Before Auserene keeps or reads any mood entry, note, conversation, or
          voice note, it asks for your <strong>explicit consent</strong> on a
          screen of its own, separate from accepting the Terms. The app
          can&rsquo;t work without this information, so it can&rsquo;t continue
          without your consent; if you don&rsquo;t want to give it, you can
          delete your account from the same screen.
        </p>
        <p>
          We keep a record of your consent: when you gave it, which version of the
          consent text you saw, a fingerprint of that exact text, your device
          language, and the app version. Only our servers can write this record,
          so it can&rsquo;t be changed from a device. If we change the consent
          text in a way that matters, the app asks you again.
        </p>
        <p>
          <strong>Withdrawing your consent.</strong> You can withdraw it at any
          time in <em>Settings &rarr; Withdraw health consent</em>, or by emailing{" "}
          <Mail />. Once you withdraw, Auserene stops reading and processing your
          health information and sends nothing new to our AI providers, and the
          app pauses until you agree again or delete your account. What is
          already saved stays encrypted with your key until you delete it or your
          account. Withdrawing does not affect processing that happened before
          you withdrew.
        </p>

        <h3>When you report a reply</h3>
        <p>
          Under each reply from the companion you can give a thumbs up or down. A
          rating and the reason you pick stay with your account, and we see them
          only as counts, never next to what you wrote.
        </p>
        <p>
          With a thumbs down you can also choose to{" "}
          <strong>let our team read that conversation</strong>. This is the one
          exception to &ldquo;no one reads your conversations&rdquo;, and it
          happens only if you tick that box for that report. If you do, we keep the
          conversation up to the reply you reported, plus any note you add,
          encrypted with your key. A small team reads it only to understand what
          went wrong and to improve the companion&rsquo;s replies. It is never used
          to train an AI model, and we delete it once we have reviewed it, or after
          90 days at most. Deleting your account deletes it too.
        </p>

        <hr />

        <h2>AI providers: how your sessions are generated</h2>
        <p>
          Auserene uses third-party AI processors to generate, transcribe, and
          voice your sessions. We send each provider the{" "}
          <strong>minimum data it needs</strong>, and we choose providers for our
          most sensitive data based on their data-handling terms. All transmissions
          occur over encrypted connections; content is decrypted in our secure
          server environment only to build each request (and, to show it to you,
          on your own device &mdash; see <em>How we protect your information</em>).
        </p>
        <ul>
          <li>
            <strong>Language-model and embedding provider &mdash; Fireworks
            AI.</strong> It receives your journal entries
            and conversations to generate the companion&rsquo;s responses,
            reflections, meditations, and the searchable memory that gives it
            continuity. It is contractually prohibited from training on your
            content, and processes it under{" "}
            <strong>zero-data-retention</strong> terms: it is used to generate the
            response and is not stored afterwards.
          </li>
          <li>
            <strong>Speech-to-text provider &mdash; Groq.</strong>{" "}
            When you record a voice note, the audio is sent to Groq for
            transcription and the text comes back. It processes it under{" "}
            <strong>zero-data-retention</strong> terms: the audio is not stored
            by Groq after the transcript is returned, and we do not store the
            audio either. It never receives your written journal or conversation
            history.
          </li>
          <li>
            <strong>Image provider &mdash; Together AI.</strong> For Premium Art
            of the day, it receives only the day&rsquo;s{" "}
            <strong>scene description and the art style you chose</strong> (see{" "}
            <em>Art of the day</em> above), and returns the picture. It runs the
            image model from Black Forest Labs.{" "}
            <strong>
              It never receives your journal, notes, conversations, voice, or
              anything that identifies you.
            </strong>{" "}
            Because the description carries nothing personal, this provider is
            not used under zero-data-retention terms: Together AI and Black
            Forest Labs may keep the description and the image under their own
            policies. Our settings with Together AI do not allow it to be used
            for training.
          </li>
          <li>
            <strong>Text-to-speech provider &mdash; Cloudflare</strong>{" "}
            (running Inworld AI&rsquo;s voice model). It receives only the{" "}
            <strong>short, generated meditation script</strong> to turn into
            audio.{" "}
            <strong>
              It never receives your raw journal text or conversations.
            </strong>{" "}
            The script is written by our language model and can reflect how your
            day felt. It can include your name, in a greeting or a
            closing line, and it also voices your name when you choose how
            it is pronounced. We don&rsquo;t send your email address or account
            ID. It processes the script under{" "}
            <strong>zero-data-retention</strong> terms: neither Cloudflare nor
            Inworld AI stores the script after the audio is made. The finished
            audio waits at Cloudflare behind a private, signed link for up to
            one day so our server can collect it, and is then removed. Until 12
            December 2026 we sent these scripts to Inworld AI directly, without
            zero-data-retention terms, so Inworld may still hold scripts and
            audio from before that date under its own policies until they are
            deleted.
          </li>
        </ul>
        <p>
          A full, current list of our subprocessors, including what each one
          receives, is available at{" "}
          <a href="/subprocessors">www.auserene.com/subprocessors</a>.
        </p>

        <hr />

        <h2>Other third parties that receive data</h2>
        <p>
          Besides the AI providers above, these companies process some of your
          data to run the app. None of them receives your journal entries, voice
          notes, mood entries, or conversations.
        </p>
        <ul>
          <li>
            <strong>PostHog</strong> (product analytics). Receives action events
            &mdash; that a note was saved, a session started, a meditation was
            completed &mdash; tied to your internal user identifier, plus app
            version and device type. Never note or chat content. No advertising
            identifier and no cross-app tracking. Only if you opt in; you can
            switch it off any time in <em>Settings &rarr; Share usage data</em>.
          </li>
          <li>
            <strong>PostHog</strong> also receives <strong>crash and error
            reports</strong>. When the app crashes or hits an error, it sends a
            technical report: the type of error and where in our code it
            happened, app version, device model and OS version, tied to your
            internal user identifier. Reports are stripped before they leave
            your phone: no notes, chats, voice, or screenshots, and no error
            messages, since a message can contain words you wrote. These are separate from usage analytics and on
            by default so we can fix crashes; switch them off any time in{" "}
            <em>Settings &rarr; Send crash reports</em>.
          </li>
          <li>
            <strong>Superwall</strong> (subscription and paywall service).
            Receives your internal user identifier, purchase and subscription
            events reported by the App Store (plan, start, renewal, expiry,
            trial), and device attributes used to display the paywall (device
            model, OS and app version, locale, screen size). Handles no notes or
            conversation content.
          </li>
          <li>
            <strong>Resend</strong> (email delivery). If you sign in with your
            email address, Resend sends you the one-time sign-in code. It receives
            your email address and that code, and nothing else.
          </li>
          <li>
            <strong>Apple</strong> (App Store, StoreKit, and Sign in with Apple).
            Processes your purchases and subscriptions under Apple&rsquo;s own
            terms and, if you choose Sign in with Apple, your sign-in. Apple sends
            us your subscription status; we never receive your payment details.
          </li>
          <li>
            <strong>Google</strong> (Google Sign-In). If you choose Google
            Sign-In, Google authenticates you and returns a sign-in identifier and
            the email address on your Google account.
          </li>
          <li>
            <strong>Google Firebase</strong> (a Google service) provides our
            authentication (including email, phone, Apple, and Google sign-in),
            database, file storage, and server functions. Your data is stored on
            Google&rsquo;s infrastructure.
          </li>
          <li>
            <strong>Google Cloud KMS</strong> holds the master key used to protect
            your per-user encryption key.
          </li>
        </ul>
        <p>
          These providers process data on our behalf under their respective terms.
        </p>

        <hr />

        <h2>How we protect your information</h2>
        <ul>
          <li>
            <strong>Encryption at rest.</strong> Your sensitive content &mdash;
            including your journals, mood entries, conversations, derived
            understanding, your own quoted words, and onboarding free-text &mdash;
            is encrypted at rest with AES-256 (AES-256-GCM), using a unique
            encryption key generated for each user. Each user&rsquo;s key is itself protected by a master key held in
            a managed key service.
          </li>
          <li>
            <strong>Your key on your device.</strong> So the app can open your
            journal quickly and work offline, it decrypts your content on your
            phone. After you sign in, the genuine app receives a copy of your
            personal encryption key over an encrypted connection and keeps it in
            your device&rsquo;s secure Keychain, usable only on that device. The
            copy is removed when you sign out, and from your other devices when
            you use <em>Sign out of all other devices</em> in Settings or delete
            your account. Our servers keep their own protected copy for the parts
            of Auserene that run there, such as writing your reflections.
          </li>
          <li>
            <strong>Encryption on your device.</strong> The copy of your data the
            app keeps on your phone (so it opens instantly and works offline) is
            encrypted with a key held in your device&rsquo;s secure Keychain,
            which never leaves the device.
          </li>
          <li>
            <strong>Encryption in transit.</strong> Data moves between the app, our
            servers, and our providers over encrypted (TLS) connections.
          </li>
          <li>
            <strong>Only the genuine app, only verified accounts.</strong> Our
            servers accept requests only from the genuine Auserene app, checked
            with Apple&rsquo;s App Attest (which confirms the request comes from
            an unmodified copy of the app on a real device, without identifying
            you), and only from accounts whose email, phone number, or Apple or
            Google sign-in has been verified.
          </li>
          <li>
            <strong>Important limit &mdash; this is not end-to-end encryption.</strong>{" "}
            To generate your sessions, our servers and our AI providers must
            process your content in unencrypted form in memory at the moment of
            generation. Encryption protects your data <em>as stored</em>; it does
            not hide your content from our servers or from the AI providers listed
            above during processing.
          </li>
          <li>
            <strong>No advertising, attribution, or session-replay
            SDKs.</strong> The only third-party analytics and diagnostics in the
            app are the event tracking and crash reports described
            above, both with PostHog. Neither receives your content, and you can turn
            off both.
          </li>
        </ul>
        <p>
          No method of storage or transmission is perfectly secure, and we cannot
          guarantee absolute security.
        </p>

        <hr />

        <h2>How long we keep your data</h2>
        <ul>
          <li>
            <strong>Your account and content</strong> are kept for as long as your
            account is active. You can delete them at any time (see below).
          </li>
          <li>
            <strong>Unverified sign-ups</strong> &mdash; an email account whose
            address was never verified &mdash; are deleted automatically, with
            anything attached to them, 48 hours after they were created.
          </li>
          <li>
            <strong>A conversation you shared with a report</strong> is deleted
            once we have reviewed it, or after 90 days at most.
          </li>
          <li>
            <strong>Voice audio</strong> is not stored. It exists only while it is
            being transcribed; once the text comes back, the audio is discarded by
            us and by the transcription provider.
          </li>
          <li>
            <strong>Account deletion is immediate and irreversible.</strong> When
            you delete your account, we first destroy your per-user encryption key
            (so every encrypted record becomes permanently unreadable), sign out
            every device signed in to your account (which removes the copy of the
            key each one held), then purge your account, journals, conversations,
            derived understanding, and stored files from our active systems. We
            cannot restore a deleted account.
          </li>
          <li>
            <strong>Backups.</strong> Encrypted copies of your data may remain in
            our routine database backups for up to 30 days after deletion before
            they are overwritten in the normal rotation. Because your encryption
            key has already been destroyed, that content cannot be read or
            restored, by us or anyone else.
          </li>
          <li>
            <strong>Operational records</strong> that do not identify you, such as
            aggregate usage statistics, may be retained after deletion. Purchase
            records held by Apple are governed by Apple&rsquo;s terms.
          </li>
          <li>
            <strong>AI providers</strong> delete the content we send them on their
            own schedules: immediately, for the zero-data-retention providers named
            above; within a day for the finished meditation audio at Cloudflare;
            and under their own policies for Together AI (the art scene), and for
            Inworld AI for anything sent to it before 12 December 2026.
          </li>
        </ul>

        <hr />

        <h2>Your choices and rights</h2>
        <p>
          <strong>
            Delete everything, yourself, from inside the app.
          </strong>{" "}
          Settings includes a <em>Delete my account</em> option. After a
          confirmation step, this permanently and irreversibly deletes your
          account, your journals and conversations, your derived understanding,
          your encryption key, and your stored files, as described above. You may
          also email <Mail /> to request deletion.
        </p>
        <p>
          <strong>Sign out of all other devices.</strong> If you lose a phone or
          signed in somewhere you no longer use, Settings lets you sign out every
          other device at once. Each one is signed out within minutes, the next
          time it connects, and forgets your data and your key.
        </p>
        <p>
          <strong>Analytics are opt-in.</strong> Product-analytics events are off
          until you say yes, on a screen during setup that explains what is and
          isn&rsquo;t collected. You can turn them on or off any time in{" "}
          <em>Settings &rarr; Share usage data</em>. Nothing in the app
          depends on it.
        </p>
        <p>
          <strong>Permissions are optional.</strong> Notifications are only used
          for reminders you choose. The microphone is only used while you record a
          voice note. Location is only used, while the app is open, to find the
          town you are in for chats. Declining any of them does not limit any
          paid feature; you can
          type instead of speaking, and you can use every part of Premium without
          notifications.
        </p>
        <p>
          <strong>See and correct your derived understanding.</strong> The app
          shows you the understanding it has formed, in your own words, and lets
          you edit it, mark items as wrong, tell the companion not to bring
          something up, or delete it.
        </p>
        <p>
          <strong>Withdraw your consent.</strong> Settings includes{" "}
          <em>Withdraw health consent</em>. The app then pauses until you agree
          again or delete your account, as described in{" "}
          <em>Your consent to processing health information</em>.
        </p>
        <p>
          <strong>Access, correction, and portability.</strong> You may request a
          copy of your personal information or ask us to correct it by emailing{" "}
          <Mail />. The consent screen and the withdrawal screen in the app also
          link to this.
        </p>
        <p>
          <strong>Manage your subscription.</strong> Subscriptions are managed
          through your Apple ID in the App Store settings on your device, not by
          us. Cancelling there stops future renewals; deleting your account does
          not by itself cancel a subscription, so cancel first if you don&rsquo;t
          want to be charged again.
        </p>
        <p>
          <strong>For United States users (including California):</strong>{" "}
          Depending on your state, you may have the right to know what personal
          information we collect, to access or delete it, to correct it, and to not
          be discriminated against for exercising these rights. California
          residents (under the CCPA/CPRA) have these rights.{" "}
          <strong>
            We do not sell or share your personal information for cross-context
            behavioral advertising
          </strong>
          , and we do not process sensitive personal information for purposes other
          than providing the service you requested. To exercise any right, contact{" "}
          <Mail />; we will not deny you service for doing so.
        </p>
        <p>
          <strong>For users in the EU, EEA, and UK:</strong> You have the right to
          access, correct, delete, and receive a copy of your personal information,
          to ask us to restrict or stop certain processing, and to withdraw any
          consent you have given. You can withdraw your consent and delete your
          account in the app&rsquo;s Settings; for anything else, including a
          copy of your data, email <Mail />. You also have the right to lodge a
          complaint with your local data protection authority.
        </p>
        <p>
          <strong>For users in India:</strong> Under India&rsquo;s Digital Personal
          Data Protection Act, 2023, you have the right to access and correct your
          personal data, to have it erased, to withdraw your consent as easily as
          you gave it, and to grievance redressal. You can withdraw your consent
          and delete your account in the app&rsquo;s Settings, or email{" "}
          <Mail />, which is also our contact for any grievance.
        </p>
        <p>We honor these requests regardless of where you live.</p>

        <hr />

        <h2>Children</h2>
        <p>
          Auserene is for users <strong>16 and older</strong>. We do not knowingly
          collect personal information from anyone under 16. If you believe a minor
          has provided us information, contact <Mail /> and we will delete it.
        </p>

        <hr />

        <h2>International users and data location</h2>
        <p>
          Auserene is operated from India and is available to users in multiple
          countries. Your data is stored and processed on infrastructure operated
          by our providers, which may be located in the United States, India, and
          elsewhere. Wherever you use Auserene from, your information may be
          transferred to and processed in these locations. By using Auserene, you
          understand and agree to this processing.
        </p>

        <hr />

        <h2>Not a medical or crisis service</h2>
        <p>
          Auserene is a journaling and reflection app. It is <strong>not</strong> a
          medical device, not therapy, and not a substitute for professional care,
          and it does <strong>not</strong> provide medical or mental-health
          diagnosis or treatment. If you are in crisis or may be in danger,{" "}
          <strong>call your local emergency number</strong> or a crisis line
          immediately. Our <a href="/crisis-resources">crisis resources page</a>{" "}
          lists free helplines by country.
        </p>

        <hr />

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy. If we make a material change, we&rsquo;ll
          update the date above and, where appropriate, notify you in the app.
          Continued use after an update means you accept the revised policy.
        </p>

        <hr />

        <h2>Contact</h2>
        <p>
          <strong>Himanshu Pathak</strong>, operating as Auserene
          <br />
          <Mail />
          <br />
          <a href="/support">www.auserene.com/support</a>
        </p>
    </PolicyShell>
  );
}
