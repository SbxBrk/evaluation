
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    new SharedArrayBuffer(1024, { maxByteLength: -42061 });
FuzzerInjectionPoint(3);
} catch(e5) {
FuzzerInjectionPoint(4);
} finally {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);