
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = f0.constructor;
FuzzerInjectionPoint(5);
t3();
FuzzerInjectionPoint(6);
const v8 = new Date();
FuzzerInjectionPoint(7);
v8.getUTCSeconds();
FuzzerInjectionPoint(8);