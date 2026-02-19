
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    v5.setInt16();
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
const v8 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(10);
v8();
FuzzerInjectionPoint(11);