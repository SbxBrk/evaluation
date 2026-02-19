
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(2);
const v3 = [Uint32Array,Uint32Array];
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    v3.includes(Int8Array, v1);
FuzzerInjectionPoint(6);
    v7.constructor.freeze(v3);
FuzzerInjectionPoint(7);
    return Uint32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(10);
    const v13 = new Uint8ClampedArray();
FuzzerInjectionPoint(11);
    v13.valueOf = f4;
FuzzerInjectionPoint(12);
    v13[643] = v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);