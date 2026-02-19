
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2144, { maxByteLength: 2144 });
FuzzerInjectionPoint(2);
const v6 = new DataView(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
    v6.byteLength;
FuzzerInjectionPoint(5);
    return a9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7();
FuzzerInjectionPoint(8);
f7();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);