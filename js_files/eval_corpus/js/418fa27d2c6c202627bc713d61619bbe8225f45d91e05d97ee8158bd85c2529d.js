
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(v2, "flavor", { configurable: true, enumerable: true, get: BigInt64Array, set: f3 });
FuzzerInjectionPoint(7);
    gc(v2);
FuzzerInjectionPoint(8);
} catch(e6) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);