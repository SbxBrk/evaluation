
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a3.f = a3;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(9);
        f1(f1, a8);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C4(f1, C0, C4);
FuzzerInjectionPoint(13);
const v13 = Object.seal(Object);
FuzzerInjectionPoint(14);
const v16 = new Proxy(v13, { defineProperty: Array });
FuzzerInjectionPoint(15);
try { v16.defineProperties(v16, C4); } catch (e) {}