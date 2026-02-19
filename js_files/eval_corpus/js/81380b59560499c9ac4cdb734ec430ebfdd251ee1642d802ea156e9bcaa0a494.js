
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v6 = new Uint32Array(v2, Uint32Array, f4);
FuzzerInjectionPoint(4);
    v6.entries();
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Float64Array.toString = f4;
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    const t8 = Float64Array.toString;
FuzzerInjectionPoint(10);
    const v13 = new t8(a11, a10, a10);
FuzzerInjectionPoint(11);
    return v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8(f4, Uint16Array, Float64Array);
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);