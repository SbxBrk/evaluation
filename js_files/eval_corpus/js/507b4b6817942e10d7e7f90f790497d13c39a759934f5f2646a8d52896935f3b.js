
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
do {
FuzzerInjectionPoint(3);
    const v1 = v0++;
FuzzerInjectionPoint(4);
    v1 >>> v1;
FuzzerInjectionPoint(5);
} while ((() => {
FuzzerInjectionPoint(6);
        const v4 = v0 < 23683;
FuzzerInjectionPoint(7);
        !v4;
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    })())
FuzzerInjectionPoint(10);