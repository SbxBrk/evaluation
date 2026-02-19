
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [129,129,129,129,129];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return 129;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, Symbol.toPrimitive, { writable: true, configurable: true, value: f2 });
FuzzerInjectionPoint(6);
Uint8Array.numberingSystem = v1;
FuzzerInjectionPoint(7);
const t6 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(8);
const v13 = t6(constructor, Uint8Array);
FuzzerInjectionPoint(9);
v13[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(10);
v13.formatRange(v13, 5);
FuzzerInjectionPoint(11);