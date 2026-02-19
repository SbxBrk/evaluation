
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    let v5 = a3 & a3;
FuzzerInjectionPoint(4);
    v5--;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v8 = f0();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(f0, v8, v8);
FuzzerInjectionPoint(10);