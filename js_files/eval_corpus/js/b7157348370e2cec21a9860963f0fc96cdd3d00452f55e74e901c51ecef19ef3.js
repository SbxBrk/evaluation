
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        try { undefined.m(); } catch (e) {}
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Object.defineProperty([-128,2038265685,9,-3], 4294967295, { enumerable: true, set: eval });
FuzzerInjectionPoint(6);
    return eval;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);