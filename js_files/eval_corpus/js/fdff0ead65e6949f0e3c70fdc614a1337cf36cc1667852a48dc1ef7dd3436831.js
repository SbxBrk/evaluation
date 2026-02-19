
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = (13n).constructor;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return 5.0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v3, Symbol.toPrimitive, { configurable: true, value: f4 });
FuzzerInjectionPoint(6);
v3.asIntN(v3, 10n);
FuzzerInjectionPoint(7);