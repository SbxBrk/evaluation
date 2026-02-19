
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const t2 = (-3.2854647699740696).constructor;
FuzzerInjectionPoint(4);
    t2(a8);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3(-2147483648n, undefined, F3, -2147483648n);
FuzzerInjectionPoint(7);