
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(9);
FuzzerInjectionPoint(2);
const v4 = {};
FuzzerInjectionPoint(3);
const v5 = {};
FuzzerInjectionPoint(4);
const v6 = {};
FuzzerInjectionPoint(5);
const v7 = {};
FuzzerInjectionPoint(6);
function* f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
    const v14 = [WeakMap];
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v14.map(f8, v14);
FuzzerInjectionPoint(10);
    } catch(e16) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = f8();
FuzzerInjectionPoint(14);
v17.toArray(v17);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);