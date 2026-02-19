
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    /4/mui;
FuzzerInjectionPoint(4);
    const v7 = SharedArrayBuffer.toString();
FuzzerInjectionPoint(5);
    const v10 = 8 - 8;
FuzzerInjectionPoint(6);
    v10 / v10;
FuzzerInjectionPoint(7);
    const v12 = new SharedArrayBuffer(8);
FuzzerInjectionPoint(8);
    try { v12.constructor(); } catch (e) {}
FuzzerInjectionPoint(9);
    const v15 = new Uint32Array(v12);
FuzzerInjectionPoint(10);
    v15[1] = v15;
FuzzerInjectionPoint(11);
    const v16 = new Float64Array(a4, v7, v7);
FuzzerInjectionPoint(12);
    /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(13);
    const t11 = v16.constructor;
FuzzerInjectionPoint(14);
    new t11(v15);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v20 = new F0();
FuzzerInjectionPoint(17);
const t16 = v20.constructor;
FuzzerInjectionPoint(18);
new t16();
FuzzerInjectionPoint(19);