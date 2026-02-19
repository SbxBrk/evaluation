
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return a1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v2, "constructor", { configurable: true, get: f3, set: f4 });
FuzzerInjectionPoint(9);
    v2[0];
FuzzerInjectionPoint(10);
    v2.pop();
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);