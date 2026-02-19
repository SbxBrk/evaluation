
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (const v4 of "execution") {
FuzzerInjectionPoint(3);
        v4.search(v4, v4, v4);
FuzzerInjectionPoint(4);
        const v7 = Math.acosh("setTime");
FuzzerInjectionPoint(5);
        return v7 + v7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return "setTime";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);