
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
    const v4 = C1 + v3;
FuzzerInjectionPoint(7);
    v4 == 0.1931407813338042;
FuzzerInjectionPoint(8);
    C2[v4] = v3;
FuzzerInjectionPoint(9);
}