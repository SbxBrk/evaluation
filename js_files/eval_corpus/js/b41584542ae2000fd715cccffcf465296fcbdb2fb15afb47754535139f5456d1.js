
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-268435456,-4294967296];
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(10);
FuzzerInjectionPoint(3);
v3.lastIndexOf(v0);
FuzzerInjectionPoint(4);
try {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
} catch(e8) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function F9(a11) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Uint8ClampedArray <= Float64Array;
FuzzerInjectionPoint(13);
const v16 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(14);
new Float32Array(F9, ...v16, 4096);
FuzzerInjectionPoint(15);