
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2364, { maxByteLength: 2364 });
FuzzerInjectionPoint(2);
const v6 = new DataView(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    v6.setUint8(v6, v6);
FuzzerInjectionPoint(5);
    return a8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7(f7());
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(9);
f7(2364);
FuzzerInjectionPoint(10);