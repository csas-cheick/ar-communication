import { LivePlayer } from "./live-player";
import { getProgrammes, rtnChannelUrl, rtnLive } from "./rtn";

export async function LiveSection() {
  const programmes = await getProgrammes();

  return (
    <section className="live" id="direct">
      <div className="wrap section">
        <div className="section-head">
          <h2>La télévision nationale en direct</h2>
          <p>
            Choisissez une chaîne de la RTN, l’ex‑ORTN. Le direct s’ouvre dans
            son lecteur officiel.
          </p>
        </div>
        <ul className="channels">
          {rtnLive.map((channel) => (
            <li key={channel.name}>
              <a href={channel.href} target="_blank" rel="noreferrer">
                <strong>{channel.name}</strong>
                <span>{channel.action}</span>
              </a>
            </li>
          ))}
        </ul>
        {programmes.length > 0 && (
          <>
            <h3>Le JT et les grands événements, à suivre ici</h3>
            <p className="live-hint">
              Quand une émission est en cours, elle passe en direct dans ce
              lecteur. Sinon, vous la regardez en différé.
            </p>
            <LivePlayer programmes={programmes} />
          </>
        )}
        <p className="live-source">
          Programmes et droits&nbsp;: RTN.{" "}
          <a href={rtnChannelUrl} target="_blank" rel="noreferrer">
            Voir la chaîne YouTube officielle
          </a>
        </p>
      </div>
    </section>
  );
}
