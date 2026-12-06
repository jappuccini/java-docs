import Link from '@docusaurus/Link';
import Slides from '../../../../components/Slides';

export default function ConstructorAndStatic(): React.JSX.Element {
  return (
    <Slides title="Konstruktor und static">
      <section>
        <section className="cover">
          <p className="kicker">Grundlagen der Programmierung</p>
          <h1>Konstruktor und static</h1>
          <p>
            Wie Objekte initialisiert werden und was zur Klasse statt zum Objekt
            gehört.
          </p>
        </section>
      </section>

      <section>
        <section>
          <h2>Agenda</h2>
          <ul>
            <li className="fragment">Wiederholung</li>
            <li className="fragment">Konstruktor</li>
            <li className="fragment">static Modifier</li>
            <li className="fragment">Zusammenfassung</li>
          </ul>
        </section>
      </section>

      <section data-topic="Wiederholung">
        <section className="divider">
          <p className="kicker">Rückblick</p>
          <h2>Wiederholung</h2>
          <p>
            Klasse, Objekt und Modifier aus der letzten Einheit — heute kommt
            der Konstruktor dazu.
          </p>
        </section>

        <section>
          <h2>Klasse und Objekt</h2>
          <div className="two-column">
            <div>
              <h3>Klasse</h3>
              <ul>
                <li className="fragment">Bauplan für Objekte</li>
                <li className="fragment">definiert Attribute und Methoden</li>
              </ul>
            </div>
            <div>
              <h3>Objekt</h3>
              <ul>
                <li className="fragment">Instanz einer Klasse</li>
                <li className="fragment">konkrete Werte für die Attribute</li>
                <li className="fragment">
                  wird über eine Referenzvariable angesprochen
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>Modifier</h2>
          <ul>
            <li className="fragment">
              <code>public</code> und <code>private</code> steuern den Zugriff
            </li>
            <li className="fragment">
              Getter und Setter kontrollieren Attribute
            </li>
            <li className="fragment">
              <code>this</code> unterscheidet Parameter und Attribut
            </li>
            <li className="fragment">
              Überladen (kein Modifier): gleicher Methodenname, andere Parameter
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Konstruktor">
        <section className="divider">
          <p className="kicker">Initialisierung</p>
          <h2>Konstruktor</h2>
          <p>Wie aus einer Klasse ein einsatzbereites Objekt wird.</p>
        </section>

        <section>
          <h2>Zweck des Konstruktors</h2>
          <ul>
            <li className="fragment">
              initialisiert die Attribute eines neuen Objekts
            </li>
            <li className="fragment">sorgt für gültige Startwerte</li>
            <li className="fragment">
              wird bei <code>new</code> automatisch aufgerufen
            </li>
          </ul>
        </section>

        <section>
          <h2>Aufbau eines Konstruktors</h2>
          <pre>
            <code
              className="language-java"
              dangerouslySetInnerHTML={{
                __html:
                  'public Car(String color, char engineType) {\n' +
                  '  this.color = color;\n' +
                  '  this.engineType = engineType;\n' +
                  '}\n',
              }}
            ></code>
          </pre>
          <p className="fragment font-medium">
            Konstruktoren geben nichts zurück — auch nicht <code>void</code>.
          </p>
          <div className="two-column">
            <div>
              <ul>
                <li className="fragment">Access Modifier</li>
                <li className="fragment">Klassenname</li>
              </ul>
            </div>
            <div>
              <ul>
                <li className="fragment">Parameterliste</li>
                <li className="fragment">Methodenrumpf</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>Beispiel: Konstruktor</h2>
          <pre>
            <code
              className="language-java"
              data-line-numbers="5-8"
              dangerouslySetInnerHTML={{
                __html:
                  'public class Car {\n' +
                  '  private String color;\n' +
                  '  private char engineType;\n' +
                  '\n' +
                  '  public Car(String color, char engineType) {\n' +
                  '    this.color = color;\n' +
                  '    this.engineType = engineType;\n' +
                  '  }\n' +
                  '}\n',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>Default-Konstruktor</h2>
          <pre>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Human {\n' +
                  '  public String firstName;\n' +
                  '  public String lastName;\n' +
                  '}\n',
              }}
            ></code>
          </pre>
          <p className="fragment font-medium">
            Ohne eigenen Konstruktor ergänzt der Compiler{' '}
            <code>public Human() &#123;&#125;</code>.
          </p>
          <ul>
            <li className="fragment">
              <code>new Human()</code> funktioniert deshalb auch ohne eigenen
              Konstruktor.
            </li>
            <li className="fragment">
              Ein eigener Konstruktor ersetzt den Default-Konstruktor.
            </li>
          </ul>
        </section>

        <section>
          <h2>Mehrere Konstruktoren</h2>
          <ul>
            <li className="fragment">Konstruktoren können überladen werden</li>
            <li className="fragment">
              Es gelten dieselben Regeln wie beim Überladen von Methoden
            </li>
            <li className="fragment">
              Gleicher Klassenname, unterschiedliche Parameterlisten;{' '}
              <code>new</code> wählt anhand der Argumente
            </li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: mehrere Konstruktoren</h2>
          <pre style={{ fontSize: '20px' }}>
            <code
              className="language-java"
              data-line-numbers="5-13"
              dangerouslySetInnerHTML={{
                __html:
                  'public class Car {\n' +
                  '  private String color;\n' +
                  '  private char engineType;\n' +
                  '\n' +
                  '  public Car(String color) {\n' +
                  '    this.color = color;\n' +
                  "    this.engineType = 'b';\n" +
                  '  }\n' +
                  '\n' +
                  '  public Car(String color, char engineType) {\n' +
                  '    this.color = color;\n' +
                  '    this.engineType = engineType;\n' +
                  '  }\n' +
                  '}\n',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/classes/contructor">
              Demo: Konstruktoren
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              Klasse <code>Human</code> mit zwei Konstruktoren
            </li>
            <li className="fragment">
              <code>Exercise</code> ruft beide auf
            </li>
            <li className="fragment">
              voller Name wird in Vor- und Nachname zerlegt
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="static Modifier">
        <section className="divider">
          <p className="kicker">Statische Attribute und Methoden</p>
          <h2>static Modifier</h2>
          <p>
            static wendet man auf Attribute und Methoden an; sie gehören dann
            zur Klasse statt zum Objekt.
          </p>
        </section>

        <section>
          <h2>Statische Attribute</h2>
          <ul>
            <li className="fragment">
              existieren einmal pro Klasse, nicht pro Objekt — anders als
              Instanzattribute
            </li>
            <li className="fragment">
              Änderungen wirken für alle Objekte der Klasse
            </li>
            <li className="fragment">
              Zugriff über den Klassennamen, z. B. <code>Math.PI</code>
            </li>
          </ul>
        </section>

        <section>
          <h2>Statische Methoden</h2>
          <ul>
            <li className="fragment">können ohne Objekt aufgerufen werden</li>
            <li className="fragment">
              haben keinen Zugriff auf Instanzattribute
            </li>
            <li className="fragment">
              können nicht auf <code>this</code> zugreifen
            </li>
            <li className="fragment">
              Zugriff über den Klassennamen, z. B. <code>Math.abs()</code>
            </li>
          </ul>
        </section>

        <section>
          <h2>Aufgabe: Objekte zählen</h2>
          <pre style={{ fontSize: '20px' }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Car {\n' +
                  '  private String color;\n' +
                  '\n' +
                  '  public Car(String color) {\n' +
                  '    this.color = color;\n' +
                  '  }\n' +
                  '}\n',
              }}
            ></code>
          </pre>
          <div className="callout fragment">
            <span className="callout-title">Gesucht</span>
            <p>Wie viele Autos wurden erzeugt? Ein gemeinsamer Zähler.</p>
          </div>
        </section>

        <section>
          <h2>Lösung: statisches Attribut</h2>
          <pre style={{ fontSize: '20px' }}>
            <code
              className="language-java"
              data-line-numbers="|3|7"
              dangerouslySetInnerHTML={{
                __html:
                  'public class Car {\n' +
                  '  private String color;\n' +
                  '  private static int numberOfCars;\n' +
                  '\n' +
                  '  public Car(String color) {\n' +
                  '    this.color = color;\n' +
                  '    numberOfCars++;\n' +
                  '  }\n' +
                  '\n' +
                  '  public static int getNumberOfCars() {\n' +
                  '    return numberOfCars;\n' +
                  '  }\n' +
                  '}\n',
              }}
            ></code>
          </pre>
          <p className="font-medium" style={{ marginTop: '0.4em' }}>
            Jedes <code>new Car(...)</code> erhöht den gemeinsamen Zähler.
          </p>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/classes/staticmodifier">
              Demo: static
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>Human.humans</code> als statisches Register aller Objekte
            </li>
            <li className="fragment">
              <code>Math.PI</code> und <code>Math.abs()</code> als Beispiele aus
              der Java API
            </li>
          </ul>
        </section>

        <section>
          <h2>public static void main</h2>
          <table>
            <thead>
              <tr>
                <th>Teil</th>
                <th>Bedeutung</th>
              </tr>
            </thead>
            <tbody>
              <tr className="fragment">
                <td>
                  <code>public</code>
                </td>
                <td>von überall aufrufbar</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>static</code>
                </td>
                <td>ohne Objekt aufrufbar</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>void</code>
                </td>
                <td>kein Rückgabewert</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>main</code>
                </td>
                <td>Name des Einstiegspunkts</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>String[] args</code>
                </td>
                <td>Argumente von der Kommandozeile</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="statement">
          <p>
            Jetzt ergibt <code>public static void main</code> Sinn.
          </p>
        </section>
      </section>

      <section data-topic="Zusammenfassung">
        <section className="divider">
          <p className="kicker">Abschluss</p>
          <h2>Zusammenfassung</h2>
          <p>Konstruktor und static im Rückblick.</p>
        </section>

        <section>
          <h2>Konstruktor</h2>
          <ul>
            <li className="fragment">initialisiert neue Objekte</li>
            <li className="fragment">Name = Klassenname, kein Rückgabetyp</li>
            <li className="fragment">
              wird bei <code>new</code> automatisch aufgerufen
            </li>
            <li className="fragment">kann überladen werden</li>
          </ul>
        </section>

        <section>
          <h2>static Modifier</h2>
          <ul>
            <li className="fragment">gehört zur Klasse, nicht zum Objekt</li>
            <li className="fragment">
              existiert einmal pro Klasse, von allen Objekten geteilt
            </li>
            <li className="fragment">Zugriff über den Klassennamen</li>
            <li className="fragment">kein Zugriff auf Instanzattribute</li>
          </ul>
        </section>

        <section className="statement">
          <p>
            Der Konstruktor initialisiert das Objekt; <code>static</code> gehört
            zur Klasse.
          </p>
        </section>
      </section>

      <section data-topic="Rest of the Day">
        <section>
          <h2>Rest of the Day</h2>
          <ul>
            <li className="fragment">
              <Link to="/exercises/oo">Aufgabe Objects 02 - 07</Link>
            </li>
            <li className="fragment">
              <Link to="/exercises/oo#%C3%BCbungsaufgaben-von-tutegode">
                Tutego
              </Link>
            </li>
          </ul>
        </section>
      </section>
    </Slides>
  );
}
