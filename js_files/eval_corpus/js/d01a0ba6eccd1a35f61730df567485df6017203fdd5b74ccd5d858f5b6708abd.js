
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -37422;
FuzzerInjectionPoint(2);
const v1 = [268435441,268435456];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    while (v0) {
FuzzerInjectionPoint(5);
        v0++;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v1.toString = f2;
FuzzerInjectionPoint(9);
const v4 = { [v1]: v0 };
FuzzerInjectionPoint(10);