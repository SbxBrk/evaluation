
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    const v2 = constructor().Intl;
FuzzerInjectionPoint(3);
    const v3 = v2.RelativeTimeFormat;
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v3, "numeric", { configurable: true, enumerable: true, get: f4 });
FuzzerInjectionPoint(8);
    const v5 = v2.RelativeTimeFormat;
FuzzerInjectionPoint(9);
    new v5(v5, v5);
FuzzerInjectionPoint(10);
} catch(e7) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);