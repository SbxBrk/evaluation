
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(3);
    v6.assign(v6, f1);
FuzzerInjectionPoint(4);
    const v8 = v6(a4);
FuzzerInjectionPoint(5);
    v8.e = v8;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(1073741824, f1(), f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);