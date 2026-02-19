
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return 38813n << 38813n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Uint8Array, "valueOf", { writable: true, configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(5);
const t4 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(6);
t4().formatToParts(Uint8Array);
FuzzerInjectionPoint(7);