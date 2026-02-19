
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(2);
const v2 = [];
FuzzerInjectionPoint(3);
v2[0] = v2;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    v2.includes(Uint32Array, v1);
FuzzerInjectionPoint(7);
    v6.constructor.freeze(v2);
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(11);
    const v12 = new Uint8ClampedArray();
FuzzerInjectionPoint(12);
    v12.valueOf = f3;
FuzzerInjectionPoint(13);
    v12[643] = v12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);