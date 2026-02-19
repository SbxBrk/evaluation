
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
function f7(a8, a9) {
FuzzerInjectionPoint(7);
    a8--;
FuzzerInjectionPoint(8);
    a9--;
FuzzerInjectionPoint(9);
    a8 ?? a8;
FuzzerInjectionPoint(10);
    const v13 = a9 ?? a9;
FuzzerInjectionPoint(11);
    v13 | v13;
FuzzerInjectionPoint(12);
    v13 + v13;
FuzzerInjectionPoint(13);
    const v16 = v13 ?? v13;
FuzzerInjectionPoint(14);
    v16 >>> v16;
FuzzerInjectionPoint(15);
    const v18 = {

        [a8]: a8,

        d: WeakSet,

        [WeakSet]: a9,

        h: a8,

        [a9]: WeakSet,

        b: C5,

    };
FuzzerInjectionPoint(23);
    v18[0] = v18;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
try { f7(f1, -7839n); } catch (e) {}
FuzzerInjectionPoint(26);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(27);
v22.find(f7);