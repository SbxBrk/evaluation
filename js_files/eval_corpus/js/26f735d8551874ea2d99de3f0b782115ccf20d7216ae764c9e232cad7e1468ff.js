
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
const v5 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(3);
function f6(a7, a8) {
FuzzerInjectionPoint(4);
    return Date;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v5.register(v1, -256, f6);
FuzzerInjectionPoint(7);
v5.unregister(f6);
FuzzerInjectionPoint(8);