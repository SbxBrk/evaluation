
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3;
FuzzerInjectionPoint(3);
    try { v3 = Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = f0.prototype;
FuzzerInjectionPoint(7);
v4.constructor(f0, v4, v4, f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);