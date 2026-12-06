import Link from '@docusaurus/Link';
import GeneralizationExample from '@site/static/img/generalization-example.svg';
import InheritanceExample from '@site/static/img/inheritance-example.svg';
import Slides from '../../../../components/Slides';
import { NKR } from '../../../../components/Slides/nkr';

function Diagram({
  source: Source,
  caption,
  captionFragment = false,
}: {
  source: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  caption: string;
  captionFragment?: boolean;
}): React.JSX.Element {
  return (
    <div>
      <Source style={{ display: 'block', width: '100%', height: 'auto' }} />
      <p className={`label${captionFragment ? ' fragment' : ''}`}>{caption}</p>
    </div>
  );
}

export default function Inheritance(): React.JSX.Element {
  return (
    <Slides title="Vererbung">
      <section>
        <section className="cover">
          <p className="kicker">Grundlagen der Programmierung</p>
          <h1>Vererbung</h1>
          <p>
            Wie Unterklassen Attribute und Methoden ihrer Oberklasse übernehmen
            und erweitern.
          </p>
        </section>
      </section>

      <section>
        <section>
          <h2>Agenda</h2>
          <ul>
            <li className="fragment">Wiederholung</li>
            <li className="fragment">Vererbung</li>
            <li className="fragment">super und protected</li>
            <li className="fragment">Konstruktoren im Detail</li>
            <li className="fragment">Zusammenfassung</li>
          </ul>
        </section>
      </section>

      <section data-topic="Wiederholung">
        <section className="divider">
          <p className="kicker">Rückblick</p>
          <h2>Wiederholung</h2>
          <p>Java API, final, Enumeration und UML aus der letzten Einheit.</p>
        </section>

        <section>
          <h2>Java API</h2>
          <ul>
            <li className="fragment">
              Standardbibliothek mit fertigen Klassen und Methoden
            </li>
            <li className="fragment">
              Wrapper-Klassen verpacken primitive Werte
            </li>
            <li className="fragment">
              <code>LocalDateTime</code> liefert Datum und Zeit
            </li>
            <li className="fragment">
              <code>File</code> und <code>Scanner</code> lesen Dateien
            </li>
          </ul>
        </section>

        <section>
          <h2>final</h2>
          <ul>
            <li className="fragment">
              Attribute und Variablen nur einmal zuweisbar
            </li>
            <li className="fragment">
              Attribute werden bei der Deklaration oder im Konstruktor
              initialisiert
            </li>
            <li className="fragment">
              Klassen und Methoden folgen in der Einheit zu abstrakten und
              finalen Klassen
            </li>
          </ul>
        </section>

        <section>
          <h2>Enumeration</h2>
          <ul>
            <li className="fragment">feste Menge benannter Konstanten</li>
            <li className="fragment">
              <code>switch</code> wählt anhand der Konstante
            </li>
            <li className="fragment">
              <code>values()</code> und <code>ordinal()</code> liefern alle
              Konstanten und ihre Position
            </li>
          </ul>
        </section>

        <section>
          <h2>Klassendiagramm</h2>
          <ul>
            <li className="fragment">Klassen mit Attributen und Methoden</li>
            <li className="fragment">
              <code>+ - # ~</code> stehen für die Access Modifier
            </li>
            <li className="fragment">
              <code>static</code> unterstrichen, <code>final</code> als{' '}
              <code>&#123;final&#125;</code>
            </li>
            <li className="fragment">
              der geschlossene Vererbungspfeil zeigt auf die Oberklasse
            </li>
          </ul>
          <p className="fragment font-medium">
            <code>#</code> steht für <code>protected</code> — der Zugriff, den
            Unterklassen brauchen.
          </p>
        </section>
      </section>

      <section data-topic="Vererbung">
        <section className="divider">
          <p className="kicker">Grundlagen</p>
          <h2>Vererbung</h2>
          <p>
            Gemeinsamkeiten in eine Oberklasse extrahieren und an Unterklassen
            vererben.
          </p>
        </section>

        <section>
          <h2>Gemeinsamkeiten unterschiedlicher Klassen</h2>
          <ul>
            <li className="fragment">Auto &amp; Truck</li>
            <li className="fragment">Baby, Kind &amp; Erwachsener</li>
            <li className="fragment">Samsung Galaxy S1, S2, … S21</li>
          </ul>
        </section>

        <section>
          <h2>Generalisierung</h2>
          <div className="callout fragment">
            <span className="callout-title">Definition</span>
            <p style={{ fontSize: '0.75em' }}>
              Gemeinsame Attribute und Methoden mehrerer Klassen in eine
              Oberklasse extrahieren.
            </p>
          </div>
          <Diagram
            source={GeneralizationExample}
            caption="Vorher doppelt, nachher gemeinsam in Animal."
            captionFragment
          />
        </section>

        <section>
          <h2>Spezialisierung</h2>
          <div className="callout">
            <span className="callout-title">Definition</span>
            <p style={{ fontSize: '0.75em' }}>
              Eine Unterklasse ergänzt oder verfeinert Attribute und Methoden
              ihrer Oberklasse.
            </p>
          </div>
          <ul>
            <li className="fragment">
              <code>Dog</code> ergänzt <code>bark()</code>.
            </li>
            <li className="fragment">
              <code>Cat</code> ergänzt <code>meow()</code>.
            </li>
            <li className="fragment">
              Generalisierung und Spezialisierung sind Gegenrichtungen.
            </li>
          </ul>
        </section>

        <section>
          <h2>Vererbung</h2>
          <div className="two-column">
            <div>
              <ul>
                <li className="fragment">
                  Die Unterklasse erbt Attribute und Methoden.
                </li>
                <li className="fragment">
                  Realisiert mit <code>extends</code>.
                </li>
              </ul>
            </div>
            <div>
              <ul>
                <li className="fragment">
                  <code>private</code>: kein Zugriff.
                </li>
                <li className="fragment">
                  Die Unterklasse ergänzt und überschreibt.
                </li>
              </ul>
            </div>
          </div>
          <Diagram
            source={InheritanceExample}
            caption="Dog und Cat erben von Animal."
            captionFragment
          />
        </section>

        <section>
          <h2>Beispiel: extends</h2>
          <div className="two-column">
            <div>
              <pre
                className="fragment"
                style={{ fontSize: '20px', lineHeight: 1.4 }}
              >
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Animal {\n' +
                      '  private String name;\n' +
                      '  private int age;\n' +
                      '\n' +
                      '  public String getName() {\n' +
                      '    return name;\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
            <div>
              <pre
                className="fragment"
                style={{ fontSize: '20px', lineHeight: 1.4 }}
              >
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Cat extends Animal {\n' +
                      '  public void meow() {\n' +
                      '    System.out.println("Miau!");\n' +
                      '  }\n' +
                      '}\n' +
                      '\n' +
                      'public class Dog extends Animal {\n' +
                      '  public void bark() {\n' +
                      '    System.out.println("Wuff!");\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
          </div>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/inheritance">
              Demo: Vererbung
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>Cat</code> und <code>Dog</code> von <code>Animal</code>{' '}
              ableiten.
            </li>
            <li className="fragment">
              gemeinsame Mitglieder in <code>Animal</code> verschieben.
            </li>
            <li className="fragment">
              <code>getName()</code> auf beiden aufrufen.
            </li>
          </ul>
        </section>

        <section>
          <h2>Methoden überschreiben</h2>
          <ul>
            <li className="fragment">
              gleicher Name, gleiche Parameterliste, gleicher Rückgabetyp
            </li>
            <li className="fragment">
              die neue Implementierung ersetzt die geerbte
            </li>
            <li className="fragment">
              <code>@Override</code> lässt den Compiler die Signatur prüfen
            </li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: @Override</h2>
          <pre style={{ fontSize: '20px', lineHeight: 1.4 }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Animal {\n' +
                  '  // name, age, getName() ...\n' +
                  '  public void makeSound() {\n' +
                  '    System.out.println("...");\n' +
                  '  }\n' +
                  '}\n' +
                  '\n' +
                  'public class Dog extends Animal {\n' +
                  '  @Override\n' +
                  '  public void makeSound() {\n' +
                  '    System.out.println("Wuff!");\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>
      </section>

      <section data-topic="super und protected">
        <section className="divider">
          <p className="kicker">Oberklasse</p>
          <h2>super und protected</h2>
          <p>
            Die Oberklasse aufrufen und ihren Mitgliedern kontrollierten Zugriff
            geben.
          </p>
        </section>

        <section>
          <h2>Das Schlüsselwort super</h2>
          <ul>
            <li className="fragment">
              ruft den Konstruktor der Oberklasse auf
            </li>
            <li className="fragment">
              muss als erste Anweisung im Konstruktor stehen
            </li>
            <li className="fragment">ruft eine Methode der Oberklasse auf</li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: super im Konstruktor</h2>
          <div className="two-column">
            <div>
              <pre
                className="fragment"
                style={{ fontSize: '20px', lineHeight: 1.4 }}
              >
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Animal {\n' +
                      '  private String name;\n' +
                      '\n' +
                      '  public Animal(String name) {\n' +
                      '    this.name = name;\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
            <div>
              <pre
                className="fragment"
                style={{ fontSize: '20px', lineHeight: 1.4 }}
              >
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Dog extends Animal {\n' +
                      '  public Dog(String name) {\n' +
                      '    super(name);\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
          </div>
        </section>

        <section>
          <h2>Beispiel: super im Methodenaufruf</h2>
          <pre style={{ fontSize: '20px', lineHeight: 1.4 }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Dog extends Animal {\n' +
                  '  @Override\n' +
                  '  public void makeSound() {\n' +
                  '    // ruft Animal.makeSound() auf\n' +
                  '    super.makeSound();\n' +
                  '    System.out.println("Wuff!");\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>
            Der implizite <code>super()</code>-Aufruf
          </h2>
          <ul>
            <li className="fragment">
              jeder Unterklassen-Konstruktor ruft einen Oberklassen-Konstruktor
              auf
            </li>
            <li className="fragment">
              ohne <code>super(...)</code> setzt der Compiler{' '}
              <code>super()</code> ein
            </li>
            <li className="fragment">
              existiert kein parameterloser Konstruktor, muss{' '}
              <code>super(...)</code> explizit aufgerufen werden
            </li>
            <li className="fragment">sonst Compilerfehler</li>
          </ul>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/inheritance">
              Demo: super und Default-Konstruktor
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>age</code> in <code>Animal</code> ergänzen.
            </li>
            <li className="fragment">
              <code>Dog</code> ohne <code>super(...)</code> kompilieren lassen →
              Compilerfehler.
            </li>
            <li className="fragment">
              <code>super(name, age)</code> ergänzen.
            </li>
          </ul>
        </section>

        <section>
          <h2>protected</h2>
          <ul>
            <li className="fragment">
              weiterer Access Modifier wie <code>public</code> und{' '}
              <code>private</code>
            </li>
            <li className="fragment">
              anwendbar auf Attribute, Methoden und Konstruktoren
            </li>
            <li className="fragment">
              gedacht für Mitglieder, die Unterklassen brauchen
            </li>
          </ul>
        </section>

        <section>
          <h2>Zugriffstabelle</h2>
          <table>
            <thead>
              <tr>
                <th>Zugriff aus</th>
                <th>private</th>
                <th>protected</th>
                <th>public</th>
              </tr>
            </thead>
            <tbody>
              <tr className="fragment">
                <td>eigene Klasse</td>
                <td>ja</td>
                <td>ja</td>
                <td>ja</td>
              </tr>
              <tr className="fragment">
                <td>Unterklasse</td>
                <td>nein</td>
                <td>ja</td>
                <td>ja</td>
              </tr>
              <tr className="fragment">
                <td>gleiches Package*</td>
                <td>nein</td>
                <td>ja</td>
                <td>ja</td>
              </tr>
              <tr className="fragment">
                <td>beliebige Klasse</td>
                <td>nein</td>
                <td>nein</td>
                <td>ja</td>
              </tr>
            </tbody>
          </table>
          <div className="fragment">
            <NKR />
          </div>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/inheritance">
              Demo: protected
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>name</code> in <code>Animal</code> auf{' '}
              <code>protected</code> setzen.
            </li>
            <li className="fragment">
              in <code>Dog</code> direkt darauf zugreifen.
            </li>
            <li className="fragment">
              auf <code>private</code> ändern → Compilerfehler.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Konstruktoren im Detail">
        <section className="divider">
          <p className="kicker">Initialisierung</p>
          <h2>Konstruktoren im Detail</h2>
          <p>
            Spezifische und unspezifische Konstruktoren sowie{' '}
            <code>this(...)</code>.
          </p>
        </section>

        <section>
          <h2>Spezifische Konstruktoren</h2>
          <ul>
            <li className="fragment">initialisieren alle Attribute</li>
            <li className="fragment">(fast) alle Attribute als Parameter</li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: spezifischer Konstruktor</h2>
          <pre>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Car {\n' +
                  '  private int hp;\n' +
                  '  private char engineType;\n' +
                  '\n' +
                  '  public Car(int hp, char engineType) {\n' +
                  '    this.hp = hp;\n' +
                  '    this.engineType = engineType;\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>Unspezifische Konstruktoren</h2>
          <ul>
            <li className="fragment">
              initialisieren nicht alle Attribute direkt
            </li>
            <li className="fragment">
              rufen den spezifischen Konstruktor mit <code>this(...)</code> auf
            </li>
            <li className="fragment">
              <code>this(...)</code> steht als erste Anweisung
            </li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: unspezifischer Konstruktor</h2>
          <div className="callout fragment">
            <p style={{ fontSize: '0.6em' }}>
              <code>this(...)</code> ruft einen Konstruktor derselben Klasse
              auf; <code>super(...)</code> den der Oberklasse.
            </p>
          </div>
          <pre
            style={{ fontSize: '20px', lineHeight: 1.4, marginTop: '0.4em' }}
          >
            <code
              className="language-java"
              data-line-numbers="5-7"
              dangerouslySetInnerHTML={{
                __html:
                  'public class Car {\n' +
                  '  private int hp;\n' +
                  '  private char engineType;\n' +
                  '\n' +
                  '  public Car(int hp) {\n' +
                  "    this(hp, 'b');\n" +
                  '  }\n' +
                  '\n' +
                  '  public Car(int hp, char engineType) {\n' +
                  '    this.hp = hp;\n' +
                  '    this.engineType = engineType;\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>
      </section>

      <section data-topic="Zusammenfassung">
        <section className="divider">
          <p className="kicker">Abschluss</p>
          <h2>Zusammenfassung</h2>
          <p>
            Vererbung, Überschreiben, super, protected und Konstruktoren im
            Rückblick.
          </p>
        </section>

        <section>
          <h2>Konzepte im Überblick</h2>
          <table style={{ fontSize: '0.85em' }}>
            <thead>
              <tr>
                <th>Konzept</th>
                <th>Bedeutung</th>
              </tr>
            </thead>
            <tbody>
              <tr className="fragment">
                <td>Generalisierung</td>
                <td>Gemeinsames in die Oberklasse</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>extends</code>
                </td>
                <td>Unterklasse erbt Attribute und Methoden</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>@Override</code>
                </td>
                <td>Unterklasse ersetzt eine Methode</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>super</code>
                </td>
                <td>Oberklasse aufrufen</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>protected</code>
                </td>
                <td>Zugriff für Unterklassen</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>this(...)</code>
                </td>
                <td>Konstruktor wiederverwenden</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="statement">
          <p>
            Die Oberklasse sammelt das Gemeinsame, die Unterklasse ergänzt das
            Besondere.
          </p>
        </section>
      </section>

      <section data-topic="Rest of the Day">
        <section>
          <h2>Rest of the Day</h2>
          <ul>
            <li className="fragment">
              <Link to="/exercises/polymorphism">Polymorphism 01 &amp; 02</Link>
            </li>
          </ul>
        </section>
      </section>
    </Slides>
  );
}
