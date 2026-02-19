
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer(2364);
FuzzerInjectionPoint(2);
const v4 = new DataView(v2);
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    v4.setUint8();
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5(f5());
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5(DataView);
FuzzerInjectionPoint(10);