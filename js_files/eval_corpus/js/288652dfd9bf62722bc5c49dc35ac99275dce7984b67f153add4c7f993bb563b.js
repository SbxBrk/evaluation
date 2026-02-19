
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-10,1];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return -268435456n * ~-268435456n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
constructor().parseInt(v0);
FuzzerInjectionPoint(7);