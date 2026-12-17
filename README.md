<p align="center"><img src="docs/assets/logo-long.png" alt="WD2MP · Watch Dogs 2 Multiplayer" width="640"></p>

# WD2MP · Watch Dogs 2 Multiplayer

Szeretném, ha a Watch Dogs 2 San Franciscójában egy baráti társaság saját szervert indíthatna, és maga dönthetné el, hogyan játszik. Az egyik szerveren elég lehet közösen bejárni a várost. Egy másikon a közösség saját szabályokat, feladatokat és szerepjátékos rendszereket építhetne.

🌐 **Weboldal (fejlesztési napló, állapot, ütemterv):** https://craigthereal.github.io/WD2MP/

A **WD2MP** egy független, közösségi multiplayer platform terve. Az ötletet a FiveM, az MTA és a SA-MP közösségi szerverei inspirálták.

> [!IMPORTANT]
> **A projekt korai fejlesztési szakaszban van.** A szerver hálózati alapjait szimulált kliensekkel teszteltem. Két valódi Watch Dogs 2 klienssel még nem sikerült igazolni a közös játékot. Jelenleg nincs letölthető, játszható kiadás.

## Az első mérföldkő

Az első próbán két játékos ugyanahhoz a szerverhez csatlakozik, és találkozik a városban. Amikor az egyikük átsétál az utca túloldalára, megáll és visszafordul, a másiknak ugyanezt kell látnia. Ha valaki kilép, a karaktere eltűnik. Visszacsatlakozáskor csak egy példányban jelenik meg.

Akkor tekintem sikeresnek a próbát, ha a mozgás és a fordulás mindkét irányban követhető, a ki- és visszalépés működik, és a két valódi kliens legalább **15 percig** stabilan együtt tud játszani.

## Hol tart a fejlesztés?

| Terület | Jelenlegi állapot |
| --- | --- |
| Dedikált szerver | Önállóan elindul. Beállítható a neve, a portja és a játékoskerete. Konzolról lekérhető a játékoslista. |
| Hálózat | Tesztkliensekkel működik a csatlakozás, az egyedi azonosítók kiosztása, a pozíció és a forgás továbbítása, valamint a kapcsolat megszakadásának észlelése. |
| Játékkliens és indító | Elkészült az első prototípus. A játékbeli pozíció és nézési irány pontos követését még ellenőrizni kell. |
| Közös játéktér | A másik játékos karakterének megjelenítése és mozgatása még megoldásra vár. |

## Merre szeretnék továbbmenni?

- **Folyamatos mozgás.** A szerverről érkező két frissítés között is természetesnek kell látszania a mozgásnak, változó hálózati késés mellett is.
- **Közös járművek.** A beszállástól az utasok helyzetéig minden résztvevő ugyanazt lássa.
- **Saját játékmódok.** A szerverek készítői Lua-szkriptekkel adhassanak hozzá például munkákat, küldetéseket vagy szerepjátékos funkciókat.
- **Több játékos.** A létszámot lépésenként szeretném emelni, közben mérve a késést, a sávszélességet és a szerver terhelését.

## Ötletek és visszajelzések

Milyen játékmódot próbálnál ki először San Franciscóban? [Írd meg az Issues oldalon](https://github.com/CraigTheReal/WD2MP/issues). Sokat segít, ha egy konkrét játékhelyzetet is leírsz, és azt, hogy mit kellene látnia a többi játékosnak.

---

A WD2MP független rajongói projekt, nincs hivatalos kapcsolata az Ubisofttal. A használathoz a Watch Dogs 2 jogszerűen beszerzett példányára lesz szükség. A projekt nem terjeszt játékfájlokat, és nem támogatja a másolásvédelem, a csalás elleni védelem vagy a licencellenőrzés megkerülését.
