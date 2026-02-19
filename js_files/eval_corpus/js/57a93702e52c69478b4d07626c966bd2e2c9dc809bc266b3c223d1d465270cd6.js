
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (1e-15).constructor;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return 268435456n << 268435456n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
v1(v1);
FuzzerInjectionPoint(7);