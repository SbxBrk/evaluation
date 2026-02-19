
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    function f6(a7, a8) {
FuzzerInjectionPoint(6);
        return a8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = new Promise(f6);
FuzzerInjectionPoint(9);
    v10.toString = f0;
FuzzerInjectionPoint(10);
    return v10.toString(f0, f4, f4, v10);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(f0);
FuzzerInjectionPoint(13);
f4(f4);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4(f4);
FuzzerInjectionPoint(16);