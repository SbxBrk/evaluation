
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return a5;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
    const t4 = [..."11",f1];
FuzzerInjectionPoint(6);
    t4.length >>= v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);