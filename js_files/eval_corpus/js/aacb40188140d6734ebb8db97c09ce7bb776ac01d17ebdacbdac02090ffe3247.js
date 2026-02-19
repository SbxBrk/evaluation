
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (const v4 in "toTimeString") {
FuzzerInjectionPoint(3);
        const v5 = v4.constructor;
FuzzerInjectionPoint(4);
        try { new v5(a2); } catch (e) {}
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    this.console.groupCollapsed();
FuzzerInjectionPoint(7);
    return this;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(-2);
FuzzerInjectionPoint(10);
f1(-2).decodeURI(-2);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);