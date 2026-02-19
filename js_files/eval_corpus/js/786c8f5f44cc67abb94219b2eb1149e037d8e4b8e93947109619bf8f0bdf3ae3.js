
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(Int8Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(2);
const v3 = new Int8Array(v2, Uint32Array, Uint32Array);
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    const v7 = [];
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        v7.reduce(f4);
FuzzerInjectionPoint(7);
    } catch(e9) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Reflect.apply(v2.sort, v3, v7);
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f4);
FuzzerInjectionPoint(13);
f4(v2);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);