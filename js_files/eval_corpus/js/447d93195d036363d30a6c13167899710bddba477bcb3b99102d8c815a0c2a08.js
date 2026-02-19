
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
    }

    static #d;

    #c = 536870888;

    static 3287 = -346.68304977726325;

    static #g = NaN;

    #h = -346.68304977726325;

    #a = -346.68304977726325;

}
FuzzerInjectionPoint(11);
const v6 = new C3(C3);
FuzzerInjectionPoint(12);
const v7 = new C3(v6);
FuzzerInjectionPoint(13);
new C3(v7);
FuzzerInjectionPoint(14);
new BigUint64Array();
FuzzerInjectionPoint(15);
new Float64Array(5);
FuzzerInjectionPoint(16);
new Float64Array(71);
FuzzerInjectionPoint(17);
let v17;
FuzzerInjectionPoint(18);
try {
FuzzerInjectionPoint(19);
const t0 = -7;
FuzzerInjectionPoint(20);
v17 = t0();
FuzzerInjectionPoint(21);
} catch (e) {}
FuzzerInjectionPoint(22);
+v17;
FuzzerInjectionPoint(23);
Math.cos();
FuzzerInjectionPoint(24);
const v21 = /a+ba+?F\P{sc=Greek}(m1w7a*b((?:ab)+))?/vgy;
FuzzerInjectionPoint(25);
try { v21.exec(); } catch (e) {}