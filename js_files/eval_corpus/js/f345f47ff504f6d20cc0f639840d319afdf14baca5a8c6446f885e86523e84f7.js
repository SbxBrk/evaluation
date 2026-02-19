
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float32Array * 268435440;
FuzzerInjectionPoint(2);
const v3 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(3);
const v5 = [Uint32Array,Uint32Array];
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = {};
FuzzerInjectionPoint(6);
    v5.includes(v2, v3);
FuzzerInjectionPoint(7);
    v9.constructor.freeze(v5);
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(11);
    const v15 = new Uint8ClampedArray(v14, v2, v2);
FuzzerInjectionPoint(12);
    v15.valueOf = f6;
FuzzerInjectionPoint(13);
    v15[643] = v15;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);