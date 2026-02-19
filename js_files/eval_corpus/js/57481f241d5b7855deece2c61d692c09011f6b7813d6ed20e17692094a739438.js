
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    gc();
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        delete arguments[v5];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);