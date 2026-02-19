
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float32Array * 268435440;
FuzzerInjectionPoint(2);
const v3 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(3);
const v4 = [v3,v3,v3];
FuzzerInjectionPoint(4);
v4.unshift(v2);
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    const v9 = {};
FuzzerInjectionPoint(7);
    const v10 = v4.includes(v2, v3);
FuzzerInjectionPoint(8);
    v9.constructor.freeze(v4);
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
    const v15 = new Uint8ClampedArray();
FuzzerInjectionPoint(13);
    v15.valueOf = f6;
FuzzerInjectionPoint(14);
    v15[643] = v15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);