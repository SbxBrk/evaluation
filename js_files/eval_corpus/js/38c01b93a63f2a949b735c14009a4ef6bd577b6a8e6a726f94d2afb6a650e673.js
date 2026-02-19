
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v6 = ("toTimeString").substr(Uint8Array[809]);
FuzzerInjectionPoint(3);
    v6[9] = v6;
FuzzerInjectionPoint(4);
    this.console.dir();
FuzzerInjectionPoint(5);
    return this;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2(809);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);