
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = a1 >>> a1;
FuzzerInjectionPoint(3);
    const v3 = v2--;
FuzzerInjectionPoint(4);
    v2--;
FuzzerInjectionPoint(5);
    const t4 = {};
FuzzerInjectionPoint(6);
    t4[65536] = v2;
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);