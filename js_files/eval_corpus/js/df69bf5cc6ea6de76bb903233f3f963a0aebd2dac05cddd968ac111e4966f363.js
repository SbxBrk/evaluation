
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    return C3.__proto__;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0();
FuzzerInjectionPoint(7);
f0(v5, v5);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();