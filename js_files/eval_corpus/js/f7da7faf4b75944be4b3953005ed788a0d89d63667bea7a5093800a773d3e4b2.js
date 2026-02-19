
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f6 ?? f6;
FuzzerInjectionPoint(7);
const v10 = new Uint32Array();
FuzzerInjectionPoint(8);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
    a12.constructor.parseFloat();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f11.constructor;
FuzzerInjectionPoint(12);
t10(f0);
FuzzerInjectionPoint(13);
f11(256, 256, BigInt64Array, v10);
FuzzerInjectionPoint(14);