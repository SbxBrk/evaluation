
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array, Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
const v3 = Int32Array.length;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return Uint8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
    Object.defineProperty(v1, a8, { enumerable: true, get: f5, set: f4 });
FuzzerInjectionPoint(11);
    const v10 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(12);
    try { v10.reduceRight(f6); } catch (e) {}
FuzzerInjectionPoint(13);
    return f4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6(Uint8Array, f6, v3);
FuzzerInjectionPoint(16);