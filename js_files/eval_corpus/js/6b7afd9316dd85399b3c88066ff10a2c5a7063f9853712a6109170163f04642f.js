
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(129);
FuzzerInjectionPoint(2);
v3[41] = v3;
FuzzerInjectionPoint(3);
const v4 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(4);
const v5 = [Float32Array];
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    const v9 = {};
FuzzerInjectionPoint(7);
    v5.includes(a7, v4);
FuzzerInjectionPoint(8);
    v9.constructor.freeze(v5);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v5[8] = Uint8ClampedArray;
FuzzerInjectionPoint(11);
v3["find"](f6);
FuzzerInjectionPoint(12);