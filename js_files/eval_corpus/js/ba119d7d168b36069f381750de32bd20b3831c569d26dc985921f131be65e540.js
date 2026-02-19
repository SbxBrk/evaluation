
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return Symbol;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, Symbol.toPrimitive, { configurable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    const t6 = a8.constructor;
FuzzerInjectionPoint(8);
    t6(v1);
FuzzerInjectionPoint(9);
    return a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f5(1073741823n, f5, f5); } catch (e) {}
FuzzerInjectionPoint(12);