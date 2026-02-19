
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = 4.0 << (11n <= 11n);
FuzzerInjectionPoint(3);
    const v9 = v8 % v8;
FuzzerInjectionPoint(4);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
        Math[v9] = v10;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0, f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);