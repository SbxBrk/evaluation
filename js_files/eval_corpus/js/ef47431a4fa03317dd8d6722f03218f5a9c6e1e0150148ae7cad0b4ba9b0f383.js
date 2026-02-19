
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = 4.0 << (11n == 11n);
FuzzerInjectionPoint(3);
    v8 / v8;
FuzzerInjectionPoint(4);
    Math.atan2(v8);
FuzzerInjectionPoint(5);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(6);
        Math["p" + v11] = v11;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v15 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v15, f0, v15);
FuzzerInjectionPoint(14);