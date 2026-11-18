import React from 'react';
import { DocPage } from '../shared/DocPage';
import { Callout } from '../shared/Callout';
import { ImagePlaceholder } from '../shared/ImagePlaceholder';

export function ZohoVoiceRecordingDoc() {
  return (
    <DocPage
      title="Turn on the call recording announcement in Zoho Voice"
      subtitle="Tell callers they are being recorded when your team makes or takes calls through Zoho Voice."
      badges={['Pippify', 'Zoho Voice']}
    >
      <h3>Why this matters</h3>
      <p>
        Zoho Voice can record the calls your team makes and takes. In some US
        states, everyone on a recorded call has to know about it (and agree to
        it) before the recording starts. These are often called
        &ldquo;all-party consent&rdquo; states. Rules differ by state and
        country, so check what applies to your business.
      </p>
      <Callout variant="warning" title="Not legal advice">
        This page is general information to help you set things up. It is not
        legal advice. If you are unsure which rules apply to you, ask a lawyer.
      </Callout>

      <h3>What Pippify already does for you</h3>
      <p>
        When a caller reaches your Pippify AI Voice Agent, it starts the call
        with: &ldquo;Hi, this is an AI assistant for your business name. This
        call may be recorded and monitored.&rdquo; This is on by default. You
        can check or change it in{' '}
        <strong>Settings &gt; Privacy &amp; Disclosure</strong>.
      </p>
      <p>
        That announcement covers calls answered by the AI Voice Agent only. It
        does <strong>not</strong> cover calls that you or your team make or
        take through Zoho Voice. Zoho records those calls, so the announcement
        for them is set up in Zoho Voice itself.
      </p>

      <h3>Set it up in Zoho Voice</h3>
      <p>
        In Zoho Voice, the announcement is called the{' '}
        <strong>Recording Message</strong>. It belongs to a{' '}
        <strong>Call Recording Profile</strong>, and you attach that profile to
        each phone number. You do this in two parts: create the profile, then
        attach it to your numbers.
      </p>

      <h4>Part 1: Create a Call Recording Profile</h4>
      <ol className="doc-steps">
        <li>Sign in to Zoho Voice and open <strong>Settings</strong>.</li>
        <li>Choose <strong>Call Recording Profile</strong> in the left menu.</li>
        <li>Click <strong>Add Profile</strong> (top right).</li>
        <li>
          Enter a name in <strong>Audio Profile Name</strong>, for example
          &ldquo;Recording notice&rdquo;.
        </li>
        <li>
          Set <strong>Call Recording</strong> to <strong>Always</strong> if you
          want every call recorded, or <strong>On-Demand</strong> if your team
          starts recordings by hand.
        </li>
        <li>
          In <strong>Recording Message</strong>, type your message on the{' '}
          <strong>Text</strong> tab, or pick an audio file on the{' '}
          <strong>Audio</strong> tab (.mp3 or .wav). This is played to callers
          before recording starts.
        </li>
        <li>Click <strong>Save</strong>.</li>
      </ol>

      <Callout variant="tip" title="Example message">
        &ldquo;This call may be recorded for quality and training
        purposes.&rdquo; Keep it short and plain. If your business is in an
        all-party consent area, ask a lawyer to check the wording.
      </Callout>

      <ImagePlaceholder
        title="Zoho Voice: Add Call Recording Profile"
        filenameSuggestion="zoho-voice_recording-profile.png"
        description="PLACEHOLDER. Screenshot of the Add Call Recording Profile page with the Recording Message field filled in."
        sourceHint="Capture from a Zoho Voice account with a test number. Not captured yet."
      />

      <h4>Part 2: Attach the profile to each phone number</h4>
      <p>
        The announcement only plays on numbers that use the profile. Set it up
        for incoming and outgoing calls separately.
      </p>
      <ol className="doc-steps">
        <li>In Zoho Voice, open <strong>Call Config</strong> in the left menu.</li>
        <li>
          On the <strong>Active</strong> tab, click the{' '}
          <strong>Edit Config</strong> icon next to the number.
        </li>
        <li>
          <strong>For incoming calls:</strong> find the section{' '}
          <strong>Configure Call Recording Profile</strong>. In{' '}
          <strong>Call Recording Profile</strong>, select the profile you
          created, then click <strong>Save</strong>.
        </li>
        <li>
          <strong>For outgoing calls:</strong> open the{' '}
          <strong>Outgoing &amp; SMS</strong> tab. In{' '}
          <strong>Call Recording Profile</strong>, select the same profile,
          then click <strong>Save</strong>.
        </li>
        <li>Repeat for every number your team uses.</li>
      </ol>

      <ImagePlaceholder
        title="Zoho Voice: Call Config, Call Recording Profile"
        filenameSuggestion="zoho-voice_call-config-profile.png"
        description="PLACEHOLDER. Screenshot of Call Config > Edit with the Call Recording Profile field set."
        sourceHint="Capture from a Zoho Voice account with a test number. Not captured yet."
      />

      <Callout variant="info" title="Good to know">
        <ul className="doc-list">
          <li>
            Zoho also lets you add pause and resume notices, and a repeating
            beep or reminder during long calls. These are optional.
          </li>
          <li>
            Zoho may charge a small amount of credit for recording and
            storage, depending on your Zoho Voice plan.
          </li>
          <li>
            If you cannot see these options, ask the person who manages your
            Zoho Voice account to do these steps.
          </li>
          <li>
            Zoho may change its screens. For the latest, see Zoho&rsquo;s{' '}
            <a
              href="https://www.zoho.com/voice/help/call-recording-profile-setup.html"
              target="_blank"
              rel="noreferrer"
            >
              Call Recording Profile guide
            </a>
            .
          </li>
        </ul>
      </Callout>
    </DocPage>
  );
}
