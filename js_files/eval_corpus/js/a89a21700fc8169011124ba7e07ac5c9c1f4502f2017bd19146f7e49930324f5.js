
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
({"buffer":BigUint64Array,"byteLength":Uint32Array,} = v1);
FuzzerInjectionPoint(3);
const v5 = new Float32Array(4);
FuzzerInjectionPoint(4);
const v6 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(5);
const v7 = [v1];
FuzzerInjectionPoint(6);
v7[2] = Uint32Array;
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    const v11 = {};
FuzzerInjectionPoint(9);
    v7.includes(Uint32Array, v6);
FuzzerInjectionPoint(10);
    v11.constructor.freeze(v7);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v5["find"](f8);
FuzzerInjectionPoint(13);