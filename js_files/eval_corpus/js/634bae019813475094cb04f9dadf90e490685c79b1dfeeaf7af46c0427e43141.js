
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    eval(v2);
FuzzerInjectionPoint(4);
} catch(e6) {
FuzzerInjectionPoint(5);
    e6[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(6);
    e6.name = e6;
FuzzerInjectionPoint(7);
    Date.parse(e6.stack);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);