
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(BigUint64Array, Symbol.toPrimitive, { writable: true, value: f1 });
FuzzerInjectionPoint(5);
const t4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(6);
const v10 = t4(constructor, f1, BigUint64Array, f1, f1);
FuzzerInjectionPoint(7);
try { v10.formatToParts(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(8);