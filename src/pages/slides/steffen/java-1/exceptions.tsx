import Link from '@docusaurus/Link';
import Slides from '../../../../components/Slides';
import { NKR } from '@site/src/components/Slides/nkr';

export default function Exceptions(): React.JSX.Element {
  return (
    <Slides title="Exceptions">
      <section>
        <section className="cover">
          <p className="kicker">Grundlagen der Programmierung</p>
          <h1>Exceptions</h1>
          <p>
            Fehler zur Laufzeit auslösen, behandeln und eigene Exceptionklassen
            schreiben.
          </p>
        </section>
      </section>

      <section>
        <section>
          <h2>Agenda</h2>
          <ul>
            <li className="fragment">
              Wiederholung: Interfaces und Komparatoren
            </li>
            <li className="fragment">Grundlagen</li>
            <li className="fragment">Auslösen und Behandeln</li>
            <li className="fragment">Eigene Exceptions</li>
            <li className="fragment">Zusammenfassung</li>
          </ul>
        </section>
      </section>

      <section data-topic="Interfaces und Komparatoren">
        <section className="divider">
          <p className="kicker">Wiederholung</p>
          <h2>Interfaces und Komparatoren</h2>
          <p>
            Schnittstellen definieren und Listen mit einem Comparator sortieren.
          </p>
        </section>

        <section>
          <h2>Interfaces</h2>
          <ul>
            <li className="fragment">
              definieren Methoden unabhängig von der Vererbungshierarchie.
            </li>
            <li className="fragment">
              werden von Klassen mit <code>implements</code> umgesetzt.
            </li>
            <li className="fragment">
              bilden die Schnittstelle zwischen Ersteller und Verwender.
            </li>
          </ul>
        </section>

        <section>
          <h2>Komparatoren</h2>
          <ul>
            <li className="fragment">
              definieren, wie eine Liste sortiert wird.
            </li>
            <li className="fragment">
              vergleichen zwei Objekte: <code>-1</code> davor, <code>1</code>{' '}
              dahinter, <code>0</code> gleich.
            </li>
            <li className="fragment">
              <code>Comparable</code> in der Datenklasse,{' '}
              <code>Comparator</code> in einer eigenen Klasse.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Grundlagen">
        <section className="divider">
          <p className="kicker">Exceptions</p>
          <h2>Grundlagen</h2>
          <p>Was Exceptions sind und wie sie aufgebaut sind.</p>
        </section>

        <section>
          <h2>Was sind Exceptions?</h2>
          <ul>
            <li className="fragment">
              sind Fehler, die zur Laufzeit auftreten.
            </li>
            <li className="fragment">
              dienen der Kommunikation zwischen Methoden.
            </li>
            <li className="fragment">
              werden ausgelöst (<code>throw</code>) und behandelt (
              <code>catch</code>).
            </li>
          </ul>
        </section>

        <section>
          <h2>Exceptions sind Klassen</h2>
          <table>
            <thead>
              <tr>
                <th>Klasse</th>
                <th>Typ</th>
                <th>Bedeutung</th>
              </tr>
            </thead>
            <tbody>
              <tr className="fragment">
                <td>
                  <code>Throwable</code>
                </td>
                <td>–</td>
                <td>Oberklasse aller Exceptions und Errors</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>Error</code>
                </td>
                <td>unchecked</td>
                <td>
                  schwerwiegende Fehler, z. B. <code>OutOfMemoryError</code>
                </td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>Exception</code>
                </td>
                <td>checked</td>
                <td>muss behandelt oder weitergegeben werden</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>RuntimeException</code>
                </td>
                <td>unchecked</td>
                <td>
                  Programmierfehler, z. B. <code>NullPointerException</code>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </section>

      <section data-topic="Auslösen und Behandeln">
        <section className="divider">
          <p className="kicker">Exceptions</p>
          <h2>Auslösen und Behandeln</h2>
          <p>Fehler melden und gezielt darauf reagieren.</p>
        </section>

        <section>
          <h2>Auslösen einer Exception</h2>
          <pre>
            <code
              className="language-java"
              data-line-numbers="1-5|1|3"
              dangerouslySetInnerHTML={{
                __html:
                  'public static void checkAge(int age) throws TooYoungException {\n' +
                  '  if (age &lt; 18) {\n' +
                  '    throw new TooYoungException(18 - age);\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
          <ul>
            <li className="fragment">
              <code>throws</code> kündigt die mögliche Exception in der Signatur
              an.
            </li>
            <li className="fragment">
              <code>throw</code> löst im Rumpf ein konkretes Exception-Objekt
              aus.
            </li>
          </ul>
        </section>

        <section>
          <h2>Behandeln einer Exception</h2>
          <pre>
            <code
              className="language-java"
              data-line-numbers="1-11|2-3|4-7|8-10"
              dangerouslySetInnerHTML={{
                __html:
                  'public static void main(String[] args) {\n' +
                  '  try {\n' +
                  '    checkAge(16);\n' +
                  '  }\n' +
                  '  catch (TooYoungException e) {\n' +
                  '    System.out.println(e.getMessage());\n' +
                  '    System.out.println(e.yearsTillAllowed);\n' +
                  '  } finally {\n' +
                  '    System.out.println("Prüfung abgeschlossen");\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>
      </section>

      <section data-topic="Eigene Exceptions">
        <section className="divider">
          <p className="kicker">Exceptions</p>
          <h2>Eigene Exceptions</h2>
          <p>Eigene Exceptionklassen schreiben und in Demos einsetzen.</p>
        </section>

        <section>
          <h2>Eigene Exceptionklasse</h2>
          <pre>
            <code
              className="language-java"
              data-line-numbers="1-9|1|3|5-6"
              dangerouslySetInnerHTML={{
                __html:
                  'public class TooYoungException extends Exception {\n' +
                  '\n' +
                  '  public final int yearsTillAllowed;\n' +
                  '\n' +
                  '  public TooYoungException(int yearsTillAllowed) {\n' +
                  '    super("Zu jung!");\n' +
                  '    this.yearsTillAllowed = yearsTillAllowed;\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
          <ul>
            <li className="fragment">
              <code>super("Zu jung!")</code> setzt die Nachricht der Exception.
            </li>
            <li className="fragment">
              <code>yearsTillAllowed</code> speichert die fehlenden Jahre.
            </li>
          </ul>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/blob/steffen/java1/exceptions/PasswordTooShortException.java">
              Demo: eigene Exception
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>PasswordTooShortException</code> anlegen.
            </li>
            <li className="fragment">
              <code>super</code>-Aufruf und Zusatzinformation mitgeben.
            </li>
            <li className="fragment">
              <code>PasswordTooShortException</code> in{' '}
              <code>checkPassword</code> werfen.
            </li>
            <li className="fragment">
              <code>PasswordTooShortException</code> in <code>Example</code>{' '}
              fangen.
            </li>
          </ul>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/blob/steffen/java1/exceptions/Example.java">
              Demo: mehrere Exceptions
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>PasswordTooLongException</code> anlegen.
            </li>
            <li className="fragment">
              <code>PasswordTooLongException</code> in{' '}
              <code>checkPassword</code> werfen.
            </li>
            <li className="fragment">
              Zwei <code>catch</code>-Blöcke in <code>Example</code>.
            </li>
            <li className="fragment">
              <code>instanceof</code>-Alternative.
            </li>
          </ul>
        </section>

        <section>
          <h2>Unchecked Exceptions*</h2>
          <ul>
            <li className="fragment">
              erben von <code>RuntimeException</code>.
            </li>
            <li className="fragment">
              werden nicht vom Compiler geprüft; <code>throws</code> ist nicht
              nötig.
            </li>
            <li className="fragment">
              Beispiel: <code>NullPointerException</code>,{' '}
              <code>ClassCastException</code>.
            </li>
          </ul>
          <NKR />
        </section>
      </section>

      <section data-topic="Zusammenfassung">
        <section className="divider">
          <p className="kicker">Abschluss</p>
          <h2>Zusammenfassung</h2>
          <p>Die Schlüsselwörter und der Umgang mit checked Exceptions.</p>
        </section>

        <section>
          <h2>Schlüsselwörter</h2>
          <table>
            <thead>
              <tr>
                <th>Schlüsselwort</th>
                <th>Bedeutung</th>
              </tr>
            </thead>
            <tbody>
              <tr className="fragment">
                <td>
                  <code>throw</code>
                </td>
                <td>löst ein Exception-Objekt aus</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>throws</code>
                </td>
                <td>kündigt eine Exception an</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>try</code>
                </td>
                <td>umschließt Code, der werfen kann</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>catch</code>
                </td>
                <td>behandelt eine konkrete Exception</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>finally</code>
                </td>
                <td>wird immer ausgeführt</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="statement">
          <p>Checked Exceptions werden behandelt oder weitergegeben.</p>
        </section>
      </section>

      <section data-topic="Rest of the Day">
        <section>
          <h2>Rest of the Day</h2>
          <ul>
            <li className="fragment">
              <Link to="/exercises/exceptions/exceptions01">Exceptions 01</Link>
            </li>
            <li className="fragment">
              <Link to="/exercises/exceptions/exceptions02">Exceptions 02</Link>
            </li>
            <li className="fragment">
              <Link to="/exercises/exceptions/exceptions03">Exceptions 03</Link>
            </li>
          </ul>
        </section>
      </section>
    </Slides>
  );
}
