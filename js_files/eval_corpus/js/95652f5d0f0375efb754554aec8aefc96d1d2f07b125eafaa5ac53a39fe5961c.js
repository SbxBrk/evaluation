
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-775558445,6,65535,-32356,-10,256,-59360,-4294967296,-16];
FuzzerInjectionPoint(2);
const v2 = [0];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = {};
FuzzerInjectionPoint(5);
    v2.includes(0, v1);
FuzzerInjectionPoint(6);
    return v6.constructor.freeze(v2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
    const v12 = new Uint8ClampedArray(v11);
FuzzerInjectionPoint(10);
    v12.valueOf = f3;
FuzzerInjectionPoint(11);
    v12[643] = v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);