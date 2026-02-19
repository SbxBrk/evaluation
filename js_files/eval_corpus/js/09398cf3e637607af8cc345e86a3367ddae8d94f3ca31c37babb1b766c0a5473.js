
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer("1073741825");
FuzzerInjectionPoint(2);
const v5 = new Float32Array(v4, Float32Array, 14);
FuzzerInjectionPoint(3);
const v7 = Array();
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(6);
    const t5 = v5.constructor;
FuzzerInjectionPoint(7);
    new t5(v5);
FuzzerInjectionPoint(8);
    return f8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f8();
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);