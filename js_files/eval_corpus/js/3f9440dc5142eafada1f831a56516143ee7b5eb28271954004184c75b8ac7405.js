
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
Math[-1199707783] = C0;
FuzzerInjectionPoint(4);
Math[-1199707790] = Math;
FuzzerInjectionPoint(5);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
    const v4 = { ...Math };
FuzzerInjectionPoint(7);
    Math[-1199707794 / v3] = v3;
FuzzerInjectionPoint(8);
}