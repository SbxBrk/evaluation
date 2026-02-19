
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    let v9 = -6 - (a5 >> a5);
FuzzerInjectionPoint(5);
    v9--;
FuzzerInjectionPoint(6);
    return { h: v9 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3(10, 2147483648);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(f3, -6, -6);
FuzzerInjectionPoint(12);