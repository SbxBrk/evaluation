
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.log(257);
FuzzerInjectionPoint(3);
    const v7 = {};
FuzzerInjectionPoint(4);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
        try { v7.sinh(v8, v6); } catch (e) {}
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);