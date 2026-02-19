
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
v0 -= {};
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const t3 = a4.constructor;
FuzzerInjectionPoint(5);
    return t3(v0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f3(1073741823n); } catch (e) {}
FuzzerInjectionPoint(8);