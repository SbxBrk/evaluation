
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(64);
FuzzerInjectionPoint(2);
const v4 = [64,64,64];
FuzzerInjectionPoint(3);
v4[10] = [-26408];
FuzzerInjectionPoint(4);
new Float32Array(v4);
FuzzerInjectionPoint(5);
const v10 = new Uint32Array(3127);
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    const v13 = new BigUint64Array(3127);
FuzzerInjectionPoint(8);
    v13.copyWithin(0, v3);
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f11();
FuzzerInjectionPoint(12);
f11().set(v3);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(14);
f11();
FuzzerInjectionPoint(15);