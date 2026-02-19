
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const t1 = v1.RelativeTimeFormat;
FuzzerInjectionPoint(3);
const v3 = new t1();
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    const v9 = new Uint32Array(v3);
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
f4(v3, v1, v3);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);