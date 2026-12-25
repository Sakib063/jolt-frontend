const CALL = [
  ['Which job was this?', 'Frontend Developer at Larkfield Studio, in Banani'],
  ['What did they say about pay?', '45,000 BDT a month, two festival bonuses, lunch on us'],
  ['What did they want me to know?', 'React, with some Node.js and MongoDB'],
];

const Why = () => (
  <section className="why" id="why">
    <div>
      <h2>Three weeks later, they call</h2>
      <p>
        You were on a bus when you applied. The post has been taken down, or it&rsquo;s somewhere
        in a feed you&rsquo;ll never scroll back through. You say &ldquo;yes, of course I
        remember&rdquo; and try to work out who you&rsquo;re talking to.
      </p>
      <p>
        Job Tracker exists for that call. It keeps what the post said, so you can open the job and
        read it while you talk.
      </p>
    </div>
    <dl className="call">
      {CALL.map(([question, answer]) => (
        <div key={question}>
          <dt>{question}</dt>
          <dd>{answer}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Why;
