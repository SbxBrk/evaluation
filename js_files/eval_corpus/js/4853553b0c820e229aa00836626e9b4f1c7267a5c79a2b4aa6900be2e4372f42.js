
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
new BigInt64Array(2453);
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
} finally {
FuzzerInjectionPoint(5);
    function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);