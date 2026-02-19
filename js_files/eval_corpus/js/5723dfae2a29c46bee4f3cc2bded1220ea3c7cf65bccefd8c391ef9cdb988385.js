
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v6 = "p" ^ v4;
FuzzerInjectionPoint(4);
        v6 == v6;
FuzzerInjectionPoint(5);
        constructor[v6] = v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return constructor;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);