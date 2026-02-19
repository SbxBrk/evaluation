
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1073741825];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    gc();
FuzzerInjectionPoint(4);
    return 1073741825;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1.valueOf = f2;
FuzzerInjectionPoint(7);
v1.splice(1073741825, v1);
FuzzerInjectionPoint(8);