
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    /4/mui;
FuzzerInjectionPoint(4);
    SharedArrayBuffer.toString();
FuzzerInjectionPoint(5);
    const v10 = { maxByteLength: 9 };
FuzzerInjectionPoint(6);
    const v12 = 8 - 8;
FuzzerInjectionPoint(7);
    const v13 = v12 / v12;
FuzzerInjectionPoint(8);
    const v14 = new SharedArrayBuffer(8, v10);
FuzzerInjectionPoint(9);
    try { v14.constructor(a2, v12); } catch (e) {}
FuzzerInjectionPoint(10);
    const v17 = new Uint32Array(v14);
FuzzerInjectionPoint(11);
    v17[1] = v17;
FuzzerInjectionPoint(12);
    const v18 = new Float64Array(v13, 9, v13);
FuzzerInjectionPoint(13);
    /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(14);
    const t12 = v18.constructor;
FuzzerInjectionPoint(15);
    new t12(v17);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v22 = new F0(F0, F0, F0);
FuzzerInjectionPoint(18);
const t17 = v22.constructor;
FuzzerInjectionPoint(19);
new t17(F0);
FuzzerInjectionPoint(20);