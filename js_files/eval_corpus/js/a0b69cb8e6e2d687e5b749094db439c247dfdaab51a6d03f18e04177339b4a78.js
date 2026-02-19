
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 >>> a1;
FuzzerInjectionPoint(3);
    const v3 = a1 << v2;
FuzzerInjectionPoint(4);
    ("").padEnd(v2, "").charAt().sup();
FuzzerInjectionPoint(5);
    const v8 = v3 * v2;
FuzzerInjectionPoint(6);
    v8 * v8;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);