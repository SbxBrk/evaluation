
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Array(3, a4);
FuzzerInjectionPoint(3);
    v6[103] = 3;
FuzzerInjectionPoint(4);
    return 3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(3, 3, 3);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);