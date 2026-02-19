
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (const v3 in "toTimeString") {
FuzzerInjectionPoint(3);
        const v5 = new Set();
FuzzerInjectionPoint(4);
        let [v6] = v5;
FuzzerInjectionPoint(5);
        v6 ?? v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);