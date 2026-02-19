
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C15 {

    static get f() {
FuzzerInjectionPoint(3);
    }

    a = "ceil";

    [32011];

    c = -256;

}
FuzzerInjectionPoint(8);
C15.name;
FuzzerInjectionPoint(9);
new C15();
FuzzerInjectionPoint(10);
const v19 = new C15();
FuzzerInjectionPoint(11);
v19.d = v19;
FuzzerInjectionPoint(12);
new C15();
FuzzerInjectionPoint(13);
try { new Set(); } catch (e) {}
FuzzerInjectionPoint(14);
new Set();
FuzzerInjectionPoint(15);
0n >> 0n;
FuzzerInjectionPoint(16);
class C27 {

    #b = 60262n;

    2076;

    d;

    3478;

    static 10 = -256;

    [60262n];

}
FuzzerInjectionPoint(24);
C27[10] = C27;
FuzzerInjectionPoint(25);
C27[2147483649] = C27;
FuzzerInjectionPoint(26);
const v28 = new C27();
FuzzerInjectionPoint(27);
const v29 = v28?.constructor;
FuzzerInjectionPoint(28);
try { new v29(); } catch (e) {}
FuzzerInjectionPoint(29);
const v31 = new C27();
FuzzerInjectionPoint(30);
v31[3478];
FuzzerInjectionPoint(31);
v31[3478];
FuzzerInjectionPoint(32);
v31[60262] = v31;
FuzzerInjectionPoint(33);
1000 >> 1000;
FuzzerInjectionPoint(34);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(35);
    2713 ?? 2713;
FuzzerInjectionPoint(36);
    function F40(a42, a43, a44) {
FuzzerInjectionPoint(37);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
        this?.constructor;
FuzzerInjectionPoint(39);
        a42 ?? a42;
FuzzerInjectionPoint(40);
        a44 ?? a44;
FuzzerInjectionPoint(41);
        a44 ?? a44;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    const v49 = new F40();
FuzzerInjectionPoint(44);
    v49 | v49;
FuzzerInjectionPoint(45);
    function F51() {
FuzzerInjectionPoint(46);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
        for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(48);
            const v55 = this[-11852];
FuzzerInjectionPoint(49);
            v55 ?? v55;
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    try { F51.bind(v19); } catch (e) {}
FuzzerInjectionPoint(53);
    const v58 = new F51();
FuzzerInjectionPoint(54);
    v58.constructor;
FuzzerInjectionPoint(55);
    Array();
FuzzerInjectionPoint(56);
    const t53 = "toString";
FuzzerInjectionPoint(57);
    t53[1] = "toString";
FuzzerInjectionPoint(58);
    1e-15 >>> 1e-15;
FuzzerInjectionPoint(59);
    const v64 = v58.__proto__;
FuzzerInjectionPoint(60);
    for (let i66 = 0;

        (() => {
FuzzerInjectionPoint(62);
            const v68 = i66 < 9;
FuzzerInjectionPoint(63);
            const v69 = v68 && v68;
FuzzerInjectionPoint(64);
            v69 && v69;
FuzzerInjectionPoint(65);
            Object.defineProperty(C27, "f", { writable: true, configurable: true, value: i66 });
FuzzerInjectionPoint(66);
            new F51();
FuzzerInjectionPoint(67);
            return v68;
FuzzerInjectionPoint(68);
        })();

        i66++) {
FuzzerInjectionPoint(70);
        let v76;
FuzzerInjectionPoint(71);
        try { v76 = v64(i66); } catch (e) {}
FuzzerInjectionPoint(72);
        v76 ?? v76;
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    const v78 = new F40();
FuzzerInjectionPoint(75);
    v78.c;
FuzzerInjectionPoint(76);
}