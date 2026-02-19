
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    const t4 = a4.constructor;
FuzzerInjectionPoint(6);
    t4();
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f0, f0, f1);
FuzzerInjectionPoint(10);