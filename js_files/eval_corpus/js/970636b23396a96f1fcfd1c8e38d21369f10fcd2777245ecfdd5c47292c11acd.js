
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 11n <= 11n;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v8 = 4.0 << v2;
FuzzerInjectionPoint(4);
    -9007199254740992 % 127;
FuzzerInjectionPoint(5);
    Math.atan2(v8);
FuzzerInjectionPoint(6);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
        Math["p" + v11] = v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(v2);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);