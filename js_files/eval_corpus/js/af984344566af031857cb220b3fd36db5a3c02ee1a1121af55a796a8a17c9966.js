
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v8 = 0; v8 < 625; v8++) {
FuzzerInjectionPoint(2);
    Math[-1199707794 + v8] = v8;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);