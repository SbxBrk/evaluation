
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(5);
v3[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    const t6 = a8.constructor;
FuzzerInjectionPoint(8);
    t6(v3);
FuzzerInjectionPoint(9);
    return Symbol;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f7(1073741823n); } catch (e) {}
FuzzerInjectionPoint(12);