
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(3);
    const v4 = new Float32Array();
FuzzerInjectionPoint(4);
    v4[1073741824] = Uint16Array;
FuzzerInjectionPoint(5);
    return v4.__proto__;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f0();
FuzzerInjectionPoint(8);
f0(v6);
FuzzerInjectionPoint(9);
f0(v6);
FuzzerInjectionPoint(10);