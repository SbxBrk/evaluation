
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Date();
FuzzerInjectionPoint(3);
    v4.setFullYear();
FuzzerInjectionPoint(4);
    v4.getMilliseconds();
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0.call();
FuzzerInjectionPoint(8);