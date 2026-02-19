
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v5 = ++C4;
FuzzerInjectionPoint(5);
    const v7 = !(!v5);
FuzzerInjectionPoint(6);
    (-2444n).toLocaleString(f0, v7).substring(v7);
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
const v12 = f0(f0, v11, v11);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0, v12, v12);