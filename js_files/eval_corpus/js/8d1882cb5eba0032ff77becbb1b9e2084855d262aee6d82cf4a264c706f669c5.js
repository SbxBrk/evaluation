
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Int32Array(a2, a1);
FuzzerInjectionPoint(3);
    const v7 = v5.entries().next();
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v7.toString = f8;
FuzzerInjectionPoint(7);
    v7.toString();
FuzzerInjectionPoint(8);
    return f8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, f0, v10);
FuzzerInjectionPoint(14);