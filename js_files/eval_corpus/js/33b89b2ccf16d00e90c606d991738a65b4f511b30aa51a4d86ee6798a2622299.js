
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(3354);
FuzzerInjectionPoint(2);
const v7 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    v7.g;
FuzzerInjectionPoint(5);
    v3.copyWithin(-50997, 3354, v7.length);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f9();
FuzzerInjectionPoint(8);
f9();
FuzzerInjectionPoint(9);
function f15() {
FuzzerInjectionPoint(10);
    const v16 = [-4262,-6,4,6,-3596,-65536,-128,575272816,-4096];
FuzzerInjectionPoint(11);
    v16[1] = v16;
FuzzerInjectionPoint(12);
    Math.round(v16);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f15();
FuzzerInjectionPoint(15);
f15();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(17);
f15();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(19);
f9();
FuzzerInjectionPoint(20);