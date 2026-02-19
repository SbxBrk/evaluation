
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 25; v0++) {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 25; v1++) {
FuzzerInjectionPoint(3);
        const v2 = {};
FuzzerInjectionPoint(4);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
            return v0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f3.call(v0);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);