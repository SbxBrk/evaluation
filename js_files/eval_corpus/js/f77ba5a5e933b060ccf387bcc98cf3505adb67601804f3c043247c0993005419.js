
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = -1311942809 - -1311942809;
FuzzerInjectionPoint(2);
const v5 = Uint32Array.from("symbol");
FuzzerInjectionPoint(3);
function f6(a7) {
FuzzerInjectionPoint(4);
    const v9 = this.decodeURIComponent(99);
FuzzerInjectionPoint(5);
    const t4 = this.Map;
FuzzerInjectionPoint(6);
    const v11 = new t4();
FuzzerInjectionPoint(7);
    v11.keys("symbol", v9, v9, v2);
FuzzerInjectionPoint(8);
    const v13 = this.console;
FuzzerInjectionPoint(9);
    try { v13.assert(); } catch (e) {}
FuzzerInjectionPoint(10);
    return this;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f6("symbol");
FuzzerInjectionPoint(13);
v15.AggregateError(v5);
FuzzerInjectionPoint(14);
v15.TypeError.isError(v2);
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(99);
FuzzerInjectionPoint(18);