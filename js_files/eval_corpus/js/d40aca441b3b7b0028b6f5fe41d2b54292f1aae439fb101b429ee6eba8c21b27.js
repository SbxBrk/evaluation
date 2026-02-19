
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const t2 = a3.constructor;
FuzzerInjectionPoint(4);
    t2(v0);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f2(1073741823n); } catch (e) {}
FuzzerInjectionPoint(8);