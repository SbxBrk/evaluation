
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math[-1199707485] = 9;
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 500; v4++) {
FuzzerInjectionPoint(3);
    Math[-1199707794 + v4] = v4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
    Uint8ClampedArray.__proto__ = Math;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);