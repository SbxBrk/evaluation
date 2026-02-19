
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(129);
FuzzerInjectionPoint(2);
const v4 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(3);
const v5 = [v3];
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = {};
FuzzerInjectionPoint(6);
    v5.includes(a7, v4);
FuzzerInjectionPoint(7);
    v9.constructor.freeze(v5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v5[8] = Uint8ClampedArray;
FuzzerInjectionPoint(10);
v3["find"](f6);
FuzzerInjectionPoint(11);