
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
Math[-1199707712] = C0;
FuzzerInjectionPoint(4);
for (let v4 = 0; v4 < 500; v4++) {
FuzzerInjectionPoint(5);
    Math[-1199707794 + v4] = v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
    Uint8ClampedArray.__proto__ = Math;
FuzzerInjectionPoint(9);
}