
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math[-1199707790] = Math;
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 25; v2++) {
FuzzerInjectionPoint(3);
    const v3 = { ...Math };
FuzzerInjectionPoint(4);
    Math[-1199707794 + v2] = v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);