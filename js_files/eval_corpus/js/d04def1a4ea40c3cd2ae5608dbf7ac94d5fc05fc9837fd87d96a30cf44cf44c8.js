
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(190);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    v2.toLocaleString("65536");
FuzzerInjectionPoint(4);
} catch(e5) {
FuzzerInjectionPoint(5);
    e5.stack;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);