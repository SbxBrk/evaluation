
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
const v2 = new Uint32Array(v0);
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    ({"length":v0,} = v2);
FuzzerInjectionPoint(5);
    Array(v0);
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);