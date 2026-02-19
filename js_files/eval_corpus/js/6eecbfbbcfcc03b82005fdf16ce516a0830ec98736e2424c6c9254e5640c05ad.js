
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    return C3[Symbol.hasInstance].call(a1);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f0();
FuzzerInjectionPoint(7);
const v9 = f0(v8, v8);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v8, v9);