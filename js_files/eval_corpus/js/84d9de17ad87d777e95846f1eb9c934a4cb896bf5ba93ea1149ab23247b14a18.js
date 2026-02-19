
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        const v8 = Math.constructor;
FuzzerInjectionPoint(4);
        const v9 = v8.is(a6, -0.0);
FuzzerInjectionPoint(5);
        const v10 = v8.entries(Int16Array);
FuzzerInjectionPoint(6);
        v10.toSpliced(v9);
FuzzerInjectionPoint(7);
        eval();
FuzzerInjectionPoint(8);
        return v10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f4(f4, -0.0);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f0(f0);
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v15);
FuzzerInjectionPoint(16);