
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 23; v1++) {
FuzzerInjectionPoint(2);
    Math.tan(v1) > -1n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);