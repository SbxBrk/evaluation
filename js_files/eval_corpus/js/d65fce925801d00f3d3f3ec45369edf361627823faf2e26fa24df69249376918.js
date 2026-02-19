
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 127;
FuzzerInjectionPoint(2);
let v1 = 268435456;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    v0 = { [a5]: v1 };
FuzzerInjectionPoint(5);
    v1 = -1228128665;
FuzzerInjectionPoint(6);
    return -1228128665;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, v0, f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(v1, f2, v0);
FuzzerInjectionPoint(12);