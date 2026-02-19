
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v3 = 0; v3 < 250; v3++) {
FuzzerInjectionPoint(2);
    Math[-1199707794 + v3] = v3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    Uint8ClampedArray.__proto__ = Math;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const t6 = d8.serializer.serialize;
FuzzerInjectionPoint(8);
t6(Math);
FuzzerInjectionPoint(9);