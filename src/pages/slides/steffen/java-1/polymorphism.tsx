import Link from '@docusaurus/Link';
import Slides from '../../../../components/Slides';

export default function Polymorphism(): React.JSX.Element {
  return (
    <Slides title="Polymorphie">
      <section>
        <section className="cover">
          <p className="kicker">Grundlagen der Programmierung</p>
          <h1>Polymorphie</h1>
          <p>
            Wie eine Referenzvariable Objekte unterschiedlicher Unterklassen
            referenziert und überschriebene Methoden dynamisch ausführt.
          </p>
        </section>
      </section>

      <section>
        <section>
          <h2>Agenda</h2>
          <ul>
            <li className="fragment">Wiederholung</li>
            <li className="fragment">Polymorphie</li>
            <li className="fragment">Up- und Downcast</li>
            <li className="fragment">instanceof</li>
            <li className="fragment">Zusammenfassung</li>
          </ul>
        </section>
      </section>

      <section data-topic="Wiederholung">
        <section className="divider">
          <p className="kicker">Rückblick</p>
          <h2>Wiederholung</h2>
          <p>Vererbung und Überschreiben aus der letzten Einheit.</p>
        </section>

        <section>
          <h2>Vererbung</h2>
          <ul>
            <li className="fragment">
              Die Unterklasse erbt mit <code>extends</code>.
            </li>
            <li className="fragment">Die Oberklasse sammelt das Gemeinsame.</li>
            <li className="fragment">
              <code>super</code> ruft die Oberklasse auf.
            </li>
          </ul>
        </section>

        <section>
          <h2>Überschreiben und @Override</h2>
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
      </section>

      <section data-topic="Polymorphie">
        <section className="divider">
          <p className="kicker">Grundlagen</p>
          <h2>Polymorphie</h2>
          <p>
            Wie überschriebene Methoden zur Laufzeit die passende
            Implementierung wählen.
          </p>
        </section>

        <section>
          <h2>Was ist Polymorphie?</h2>
          <div className="callout fragment">
            <span className="callout-title">Definition</span>
            <p style={{ fontSize: '0.75em' }}>
              Eine Referenzvariable der Oberklasse kann Objekte
              unterschiedlicher Unterklassen referenzieren. Beim Aufruf einer
              überschriebenen Methode entscheidet der dynamische Typ, welche
              Implementierung ausgeführt wird.
            </p>
          </div>
          <p className="fragment font-medium">
            Entscheidend ist der Typ des Objekts, nicht der Typ der
            Referenzvariablen.
          </p>
        </section>

        <section>
          <h2>Statischer und dynamischer Typ</h2>
          <pre style={{ fontSize: '20px', lineHeight: 1.4 }}>
            <code
              className="language-java"
              dangerouslySetInnerHTML={{
                __html:
                  'Animal animal = new Dog();\n' +
                  '// statischer Typ: Animal\n' +
                  '// dynamischer Typ: Dog',
              }}
            ></code>
          </pre>
          <div className="two-column">
            <div>
              <h3>Statischer Typ</h3>
              <ul>
                <li className="fragment">Typ der Referenzvariablen</li>
                <li className="fragment">
                  bestimmt, welche Methoden aufrufbar sind
                </li>
              </ul>
            </div>
            <div>
              <h3>Dynamischer Typ</h3>
              <ul>
                <li className="fragment">Typ des Objekts zur Laufzeit</li>
                <li className="fragment">
                  bestimmt, welche Implementierung ausgeführt wird
                </li>
              </ul>
            </div>
          </div>
          <p className="fragment font-medium">
            Bei überschriebenen Methoden entscheidet der dynamische Typ.
          </p>
        </section>

        <section>
          <h2>Beispiel: Animal, Dog und Cat</h2>
          <div className="two-column">
            <div>
              <pre style={{ fontSize: '17px', lineHeight: 1.25 }}>
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Animal {\n' +
                      '  public void makeSound() {\n' +
                      '    System.out.println("...");\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
            <div>
              <pre
                className="fragment"
                style={{ fontSize: '17px', lineHeight: 1.25 }}
              >
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'public class Dog extends Animal {\n' +
                      '  @Override\n' +
                      '  public void makeSound() {\n' +
                      '    System.out.println("Wuff!");\n' +
                      '  }\n' +
                      '\n' +
                      '  public void bark() {\n' +
                      '    System.out.println("Wuff!");\n' +
                      '  }\n' +
                      '}\n' +
                      '\n' +
                      'public class Cat extends Animal {\n' +
                      '  @Override\n' +
                      '  public void makeSound() {\n' +
                      '    System.out.println("Miau!");\n' +
                      '  }\n' +
                      '\n' +
                      '  public void meow() {\n' +
                      '    System.out.println("Miau!");\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
          </div>
        </section>

        <section>
          <h2>Beispiel: dynamischer Aufruf</h2>
          <pre style={{ fontSize: '20px', lineHeight: 1.4 }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'public class Example {\n' +
                  '  public static void main(String[] args) {\n' +
                  '    Animal animal = new Dog();\n' +
                  '    animal.makeSound(); // Wuff!\n' +
                  '\n' +
                  '    ArrayList&lt;Animal&gt; animals = new ArrayList&lt;&gt;();\n' +
                  '    animals.add(new Cat());\n' +
                  '    animals.add(new Dog());\n' +
                  '    for (Animal a : animals) {\n' +
                  '      a.makeSound(); // Miau! Wuff!\n' +
                  '    }\n' +
                  '  }\n' +
                  '}',
              }}
            ></code>
          </pre>
        </section>

        <section>
          <h2>Voraussetzungen</h2>
          <ul>
            <li className="fragment">
              Die Unterklasse erbt von der Oberklasse (<code>extends</code>).
            </li>
            <li className="fragment">
              Die Methode wird in der Unterklasse überschrieben (
              <code>@Override</code>).
            </li>
            <li className="fragment">
              Die Methode ist in der Oberklasse sichtbar (<code>public</code>{' '}
              oder <code>protected</code>).
            </li>
          </ul>
          <p className="fragment font-medium">
            Polymorphie gilt nur für Instanzmethoden — nicht für Attribute oder{' '}
            <code>static</code>-Methoden.
          </p>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/polymorphy">
              Demo: Polymorphie
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>Dog</code> und <code>Cat</code> überschreiben{' '}
              <code>makeSound()</code>.
            </li>
            <li className="fragment">
              Über eine <code>Animal</code>-Referenz aufrufen:{' '}
              <code>Wuff!</code> und <code>Miau!</code>.
            </li>
            <li className="fragment">
              <code>ArrayList&lt;Animal&gt;</code> mit beiden füllen und
              durchlaufen.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="Up- und Downcast">
        <section className="divider">
          <p className="kicker">Typumwandlung</p>
          <h2>Up- und Downcast</h2>
          <p>Zwischen Ober- und Unterklasse umwandeln.</p>
        </section>

        <section>
          <h2>Upcast</h2>
          <div className="callout fragment">
            <span className="callout-title">Definition</span>
            <p style={{ fontSize: '0.75em' }}>
              Die Referenzvariable der Oberklasse referenziert ein Objekt einer
              Unterklasse.
            </p>
          </div>
          <pre
            className="fragment"
            style={{ fontSize: '20px', lineHeight: 1.4 }}
          >
            <code
              className="language-java"
              dangerouslySetInnerHTML={{
                __html: 'Animal animal = new Dog();',
              }}
            ></code>
          </pre>
          <ul>
            <li className="fragment">erfolgt implizit</li>
            <li className="fragment">
              ist immer erlaubt: <code>Dog</code> ist ein <code>Animal</code>.
            </li>
          </ul>
        </section>

        <section>
          <h2>Downcast</h2>
          <pre style={{ fontSize: '20px', lineHeight: 1.4 }}>
            <code
              className="language-java"
              data-line-numbers
              dangerouslySetInnerHTML={{
                __html:
                  'Animal animal = new Dog();\n' +
                  'Dog bello = (Dog) animal; // funktioniert\n' +
                  '\n' +
                  'Animal cat = new Cat();\n' +
                  'Dog dog = (Dog) cat; // ClassCastException',
              }}
            ></code>
          </pre>
          <div className="two-column">
            <div>
              <div className="callout fragment">
                <span className="callout-title">Definition</span>
                <p style={{ fontSize: '0.75em' }}>
                  Die Referenzvariable der Oberklasse wird in eine
                  Referenzvariable der Unterklasse umgewandelt.
                </p>
              </div>
            </div>
            <div>
              <div className="callout fragment">
                <span className="callout-title">Nur bei passendem Typ</span>
                <p style={{ fontSize: '0.75em' }}>
                  Der Downcast ist nur erlaubt, wenn das Objekt tatsächlich zur
                  Unterklasse gehört.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2>
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/polymorphy">
              Demo: Downcast
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              <code>Dog</code> als <code>Animal</code> referenzieren.
            </li>
            <li className="fragment">
              Zurück zu <code>Dog</code> casten und <code>bark()</code>{' '}
              aufrufen.
            </li>
            <li className="fragment">
              <code>Cat</code> als <code>Dog</code> casten →{' '}
              <code>ClassCastException</code>.
            </li>
          </ul>
        </section>
      </section>

      <section data-topic="instanceof">
        <section className="divider">
          <p className="kicker">Typprüfung</p>
          <h2>instanceof</h2>
          <p>Den Objekttyp prüfen, bevor umgewandelt wird.</p>
        </section>

        <section>
          <h2>instanceof Operator</h2>
          <div className="callout fragment">
            <span className="callout-title">Definition</span>
            <p style={{ fontSize: '0.75em' }}>
              <code>instanceof</code> prüft zur Laufzeit, ob ein Objekt zu einer
              Klasse gehört.
            </p>
          </div>
          <ul>
            <li className="fragment">
              liefert <code>true</code> oder <code>false</code>
            </li>
            <li className="fragment">
              oft vor einem Downcast: erst prüfen, dann casten
            </li>
          </ul>
        </section>

        <section>
          <h2>Beispiel: instanceof</h2>
          <div className="two-column">
            <div>
              <h3>Klassisch</h3>
              <pre style={{ fontSize: '18px', lineHeight: 1.4 }}>
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'for (Animal animal : animals) {\n' +
                      '  if (animal instanceof Dog) {\n' +
                      '    Dog dog = (Dog) animal;\n' +
                      '    dog.bark();\n' +
                      '  }\n' +
                      '}',
                  }}
                ></code>
              </pre>
            </div>
            <div className="fragment">
              <h3>Pattern Matching</h3>
              <pre style={{ fontSize: '18px', lineHeight: 1.4 }}>
                <code
                  className="language-java"
                  data-line-numbers
                  dangerouslySetInnerHTML={{
                    __html:
                      'for (Animal animal : animals) {\n' +
                      '  if (animal instanceof Dog dog) {\n' +
                      '    dog.bark();\n' +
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
            <Link to="https://github.com/jappuccini/java-demos/tree/steffen/java1/polymorphy">
              Demo: instanceof
            </Link>
          </h2>
          <ul>
            <li className="fragment">
              Im <code>ArrayList</code>-Durchlauf <code>instanceof Dog</code>{' '}
              prüfen.
            </li>
            <li className="fragment">
              Erst prüfen, dann casten und <code>bark()</code> aufrufen.
            </li>
            <li className="fragment">Pattern Matching als Kurzform zeigen.</li>
          </ul>
        </section>
      </section>

      <section data-topic="Zusammenfassung">
        <section className="divider">
          <p className="kicker">Abschluss</p>
          <h2>Zusammenfassung</h2>
          <p>Polymorphie, Upcast, Downcast und instanceof im Rückblick.</p>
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
                <td>Polymorphie</td>
                <td>Überschriebene Methode läuft nach dem Objekttyp</td>
              </tr>
              <tr className="fragment">
                <td>Upcast</td>
                <td>Unterklasse → Oberklasse, implizit</td>
              </tr>
              <tr className="fragment">
                <td>Downcast</td>
                <td>Oberklasse → Unterklasse, explizit</td>
              </tr>
              <tr className="fragment">
                <td>
                  <code>instanceof</code>
                </td>
                <td>Prüft den Objekttyp vor dem Downcast</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="statement">
          <p>
            Der statische Typ bestimmt, was aufrufbar ist; der dynamische Typ,
            was ausgeführt wird.
          </p>
        </section>
      </section>

      <section data-topic="Rest of the Day">
        <section>
          <h2>Rest of the Day</h2>
          <ul>
            <li className="fragment">
              <Link to="/exercises/polymorphism">Polymorphism 03 &amp; 04</Link>
            </li>
          </ul>
        </section>
      </section>
    </Slides>
  );
}
