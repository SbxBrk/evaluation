
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { a: -60335, h: -60335 };
FuzzerInjectionPoint(2);
new Uint32Array();
FuzzerInjectionPoint(3);
1 / 1;
FuzzerInjectionPoint(4);
new Uint16Array();
FuzzerInjectionPoint(5);
function f12() {
FuzzerInjectionPoint(6);
    BigUint64Array.g = BigUint64Array;
FuzzerInjectionPoint(7);
    const v15 = new BigUint64Array();
FuzzerInjectionPoint(8);
    v15.includes(v15);
FuzzerInjectionPoint(9);
    const v18 = [536870912,4];
FuzzerInjectionPoint(10);
    -Math.expm1(-4294967295);
FuzzerInjectionPoint(11);
    const v22 = Math.log2(v18);
FuzzerInjectionPoint(12);
    v22 / v22;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f12();
FuzzerInjectionPoint(15);
const v25 = f12();
FuzzerInjectionPoint(16);
v25 ?? v25;
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(18);
f12();
FuzzerInjectionPoint(19);