
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v3 = 0; v3 < 500; v3++) {
FuzzerInjectionPoint(2);
    let v4 = -1199707794 + v3;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    Math[v4] = v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
    Uint8ClampedArray.__proto__ = Math;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);