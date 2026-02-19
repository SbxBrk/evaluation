
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v10 = 4.0 << (11n <= 11n);
FuzzerInjectionPoint(3);
    -9007199254740992 % 127;
FuzzerInjectionPoint(4);
    Math.atan2(v10);
FuzzerInjectionPoint(5);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(6);
        Math["p" + v13] = v13;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0, f0, f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);