
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1768572046;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    if (!(NaN !== "bigint")) {
FuzzerInjectionPoint(4);
        v0 = 4275;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);