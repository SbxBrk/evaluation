
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
do {
FuzzerInjectionPoint(3);
    v0++;
FuzzerInjectionPoint(4);
} while ((() => {
FuzzerInjectionPoint(5);
        let v3 = v0 < 23683;
FuzzerInjectionPoint(6);
        v3 += v3;
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    })())
FuzzerInjectionPoint(9);