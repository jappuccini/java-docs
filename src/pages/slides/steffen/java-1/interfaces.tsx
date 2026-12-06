import Link from '@docusaurus/Link';
import Slides from '../../../../components/Slides';
import { NKR } from '../../../../components/Slides/nkr';

export default function Interfaces(): React.JSX.Element {
  return (
    <Slides title="Interfaces">
      <section>
        <section className="cover">
          <p className="kicker">Grundlagen der Programmierung</p>
          <h1>Interfaces</h1>
          <p>
            Wie Schnittstellen festlegen, welche Methoden eine Klasse
            bereitstellen muss.
          </p>
        </section>
      </section>

      <section>
        <section>
          <h2>Agenda</h2>
          <ul>
            <li className="fragment">Wiederholung</li>
            <li className="fragment">Interfaces</li>
            <li className="fragment">Fallbeispiel: Amazend</li>
            <li className="fragment">Komparatoren</li>
            <li className="fragment">Zusammenfassung</li>
          </ul>
        </section>
      </section>

      <section data-topic="Wiederholung">
        <section className="divider">
          <p className="kicker">Rückblick</p>
          <h2>Wiederholung</h2>
          <p>abstract erzwingt, was final verbietet.</p>
        </section>

        <section>
          <h2>Abstrakte Klassen und Methoden</h2>
          <ul>
            <li className="fragment">
              <code>abstract</code>-Klassen lassen sich nicht instanziieren.
            </li>
            <li className="fragment">
              <code>abstract</code>-Methoden haben keinen Rumpf und müssen
              überschrieben werden.
            </li>
            <li className="fragment">
              Implementierte Methoden werden von der Unterklasse geerbt.
            </li>
          </ul>
        </section>

        <section>
          <h2>Finale Klassen und Methoden</h2>
          <ul>
            <li className="fragment">
              <code>final</code>-Klassen lassen sich nicht erweitern.
            </li>
            <li className="fragment">
              <code>final</code>-Methoden lassen sich nicht überschreiben.
            </li>
            <li className="fragment">
              finale Attribute und Variablen erhalten genau eine Zuweisung.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Interfaces">
        <section className="divider">
          <p className="kicker">Grundlagen</p>
          <h2>Interfaces</h2>
          <p>
            Vorschreiben, welche Methoden eine Klasse bereitstellt, ohne die
            Implementierung festzulegen.
          </p>
        </section>

        <section>
          <h2>Wie kann man Dogs und Cats in einer Liste speichern?</h2>
        </section>

        <section>
          <h2>Wie kann man Baby, Child und Adult in einer Liste speichern?</h2>
        </section>

        <section>
          <h2>
            Wie kann man Dogs, Cats, Baby, Child und Adult in einer Liste
            speichern?
          </h2>
        </section>

        <section>
          <h2>Limitierungen von abstrakten Klassen</h2>
          <ul>
            <li className="fragment">komplexe Vererbungshierarchie</li>
            <li className="fragment">keine Mehrfachvererbung</li>
          </ul>
          <p className="fragment">
            Mehrfachvererbung kann zum Diamantenproblem führen: Es ist unklar,
            welche Implementierung geerbt wird.
          </p>
          <NKR />
        </section>

        <section>
          <h2>Interfaces</h2>
          <div className="callout fragment">
            <span className="callout-title">Definition</span>
            <p style={{ fontSize: '0.75em' }}>
              Ein Interface legt fest, welche Methoden eine Klasse bereitstellen
              muss. Es enthält nur Signaturen, keine Implementierung.
            </p>
          </div>
          <ul>
            <li className="fragment">
              Mit <code>implements</code> verpflichtet sich die Klasse, alle
              Methoden zu implementieren.
            </li>
            <li className="fragment">
              Ein Interface ist als Datentyp verwendbar.
            </li>
          </ul>
          <pre
            className="fragment"
            style={{ fontSize: '20px', lineHeight: 1.4 }}
          >
            <code
              className="language-java"
              dangerouslySetInnerHTML={{
                __html: 'Item item = new Dog();',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>Beispiel: Interface und implements</h2>
          <div className="two-column">
            <div>
              <pre style={{ fontSize: '18px', lineHeight: 1.4 }}>
                <code
                  className="language-java"
                  dangerouslySetInnerHTML={{
                    __html:
                      'public interface Item {\n' +
                      '  public String getDescription();\n' +
                      '\n' +
                      '  public double getPrice();\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
            <div className="fragment">
              <pre style={{ fontSize: '17px', lineHeight: 1.35 }}>
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Dog implements Item {\n' +
                      '  @Override\n' +
                      '  public String getDescription() {\n' +
                      '    return "Wuff Wuff. Mit Kulleraugen!";\n' +
                      '  }\n' +
                      '\n' +
                      '  @Override\n' +
                      '  public double getPrice() {\n' +
                      '    return 99999999999999.99;\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
          </div>
        </section>

        <section>
          <h2>Zweck von Interfaces</h2>
          <ul>
            <li className="fragment">unabhängig von Vererbung</li>
            <li className="fragment">Verstecken von Implementierungsdetails</li>
            <li className="fragment">
              Schnittstelle zwischen Ersteller und Verwender
            </li>
          </ul>
        </section>

        <section>
          <h2>weitere Anwendungsgebiete*</h2>
          <ul>
            <li className="fragment">Dependency Injection</li>
            <li className="fragment">Unit Tests</li>
          </ul>
          <NKR />
        </section>
      </section>

      <section data-topic="Fallbeispiel: Amazend">
        <section className="divider">
          <p className="kicker">Fallbeispiel</p>
          <h2>Fallbeispiel: Amazend</h2>
          <p>Ein Warenkorb, der nur die Schnittstelle seiner Artikel kennt.</p>
        </section>

        <section>
          <h2>Amazend</h2>
          <ul>
            <li className="fragment">Online Versandhändler</li>
            <li className="fragment">Warenkorbabteilung</li>
            <li className="fragment">Produktabteilung</li>
          </ul>
        </section>

        <section>
          <h2>Warenkorb</h2>
          <ul>
            <li className="fragment">Liste von Produkten</li>
            <li className="fragment">Einzelpreis von Produkten</li>
            <li className="fragment">Summe aller Produkte</li>
          </ul>
        </section>

        <section>
          <h2>Realisierung des Warenkorbs</h2>
          <ul>
            <li className="fragment">
              Warenkorb-Modul definiert das Interface
            </li>
            <li className="fragment">Artikel implementieren das Interface</li>
            <li className="fragment">
              der Warenkorb kennt die Artikel nur über das Interface
            </li>
          </ul>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/interfaces">
              Demo: Interface
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>Item</code> definiert <code>getDescription()</code> und{' '}
              <code>getPrice()</code>.
            </li>
            <li className="fragment">
              <code>Dog</code> und <code>Cat</code> implementieren{' '}
              <code>Item</code>.
            </li>
            <li className="fragment">
              <code>ShoppingCart</code> rechnet mit einer{' '}
              <code>ArrayList&lt;Item&gt;</code>.
            </li>
            <li className="fragment">
              <code>TodoItem</code> definiert <code>isDone()</code> und{' '}
              <code>getTitle()</code>.
            </li>
            <li className="fragment">
              <code>Dog</code> implementiert zusätzlich <code>TodoItem</code>.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Komparatoren">
        <section className="divider">
          <p className="kicker">Sortieren</p>
          <h2>Komparatoren</h2>
          <p>
            Comparable und Comparator legen fest, wie Objekte sortiert werden.
          </p>
        </section>

        <section>
          <h2>Zweck von Komparatoren</h2>
          <p>Sortieren von Listen</p>
        </section>

        <section>
          <h2>Funktionsweise</h2>
          <ul>
            <li className="fragment">Vergleichen von zwei Objekten</li>
            <li className="fragment">erstes Element davor einordnen: -1</li>
            <li className="fragment">erstes Element dahinter einordnen: 1</li>
            <li className="fragment">erstes Element gleich einordnen: 0</li>
          </ul>
        </section>

        <section>
          <h2>Comparable</h2>
          <ul>
            <li className="fragment">definiert die Standardsortierung</li>
            <li className="fragment">Implementierung in der Datenklasse</li>
            <li className="fragment">
              Bsp. <code>Human</code> nach Name sortieren
            </li>
          </ul>
        </section>

        <section>
          <h2>Comparator</h2>
          <ul>
            <li className="fragment">definiert eine Sortierung</li>
            <li className="fragment">Implementierung in eigener Klasse</li>
            <li className="fragment">
              Bsp. <code>AgeComparator</code>, <code>NameComparator</code>
            </li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: compareTo</h2>
          <pre style={{ fontSize: '18px', lineHeight: 1.4 }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Human implements Comparable&lt;Human&gt; {\n' +
                  '  private String name;\n' +
                  '  private int age;\n' +
                  '  // Konstruktor und Getter ...\n' +
                  '\n' +
                  '  @Override\n' +
                  '  public int compareTo(Human other) {\n' +
                  '    return this.getName().compareTo(other.getName());\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>Beispiel: compare</h2>
          <pre style={{ fontSize: '17px', lineHeight: 1.35 }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class AgeComparator implements Comparator&lt;Human&gt; {\n' +
                  '\n' +
                  '  @Override\n' +
                  '  public int compare(Human o1, Human o2) {\n' +
                  '    if (o1.getAge() &gt; o2.getAge()) {\n' +
                  '      return -1;\n' +
                  '    } else if (o1.getAge() &lt; o2.getAge()) {\n' +
                  '      return 1;\n' +
                  '    } else {\n' +
                  '      return 0;\n' +
                  '    }\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>Wie sortiert man eine Liste?</h2>
          <pre
            className="fragment"
            style={{ fontSize: '20px', lineHeight: 1.4 }}
          >
            <code
              className="language-java"
              data-line-numbers="2|3|4"
              dangerouslySetInnerHTML={{
                __html:
                  '// ...\n' +
                  'ArrayList&lt;Human&gt; humans = new ArrayList&lt;&gt;();\n' +
                  'Collections.sort(humans);\n' +
                  'Collections.sort(humans, new AgeComparator());\n' +
                  '// ...',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/comparator">
              Demo: Komparatoren
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>Human</code> implementiert{' '}
              <code>Comparable&lt;Human&gt;</code> (nach Name).
            </li>
            <li className="fragment">
              <code>AgeComparator</code> implementiert{' '}
              <code>Comparator&lt;Human&gt;</code> (nach Alter).
            </li>
            <li className="fragment">
              <code>Collections.sort(humans)</code> nutzt die
              Standardsortierung.
            </li>
            <li className="fragment">
              <code>Collections.sort(humans, new AgeComparator())</code> nutzt
              den Komparator.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Zusammenfassung">
        <section className="divider">
          <p className="kicker">Abschluss</p>
          <h2>Zusammenfassung</h2>
          <p>Interfaces und Komparatoren im Rückblick.</p>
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
                <td>Interface</td>
                <td>schreibt Methoden vor, ohne sie zu implementieren</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>implements</code>
                </td>
                <td>verpflichtet die Klasse, alle Methoden zu liefern</td>
              </tr>
              <tr className="fragment">
                <td>Comparable</td>
                <td>Standardsortierung in der Datenklasse</td>
              </tr>
              <tr className="fragment">
                <td>Comparator</td>
                <td>eigene Sortierung in einer separaten Klasse</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>Collections.sort</code>
                </td>
                <td>sortiert Listen, optional mit Comparator</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="statement">
          <p>
            Ein Interface ist ein Vertrag: Wer implementiert, liefert die
            Methoden.
          </p>
        </section>
      </section>

      <section data-topic="Rest of the Day">
        <section>
          <h2>Rest of the Day</h2>
          <ul>
            <li className="fragment">
              <Link to="/exercises/interfaces">Interfaces 01</Link>
            </li>
            <li className="fragment">
              <Link to="/exercises/comparators">Comparators 01 - 02</Link>
            </li>
          </ul>
        </section>
      </section>
    </Slides>
  );
}
