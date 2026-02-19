
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = Math.constructor;
FuzzerInjectionPoint(4);
        const v10 = v9.is(a7, 4096);
FuzzerInjectionPoint(5);
        v9.entries(Int16Array).toSpliced(v10);
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5(f5, -0.0);
FuzzerInjectionPoint(9);
    return -0.0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);