
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = new Int16Array(4034);
FuzzerInjectionPoint(3);
    v4[1607] = undefined;
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = Float32Array.apply(447, 41148); } catch (e) {}
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);