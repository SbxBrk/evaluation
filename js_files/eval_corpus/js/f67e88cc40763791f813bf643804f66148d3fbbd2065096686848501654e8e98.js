
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = 7517 / undefined;
FuzzerInjectionPoint(3);
    let v7 = 10;
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
        v7--;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);