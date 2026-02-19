
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = f0.constructor;
FuzzerInjectionPoint(5);
const v4 = t3();
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v11 = a9 ^ Int32Array;
FuzzerInjectionPoint(8);
    const v12 = Math.sign(v11);
FuzzerInjectionPoint(9);
    let v13 = v12 - v12;
FuzzerInjectionPoint(10);
    const v14 = v13++;
FuzzerInjectionPoint(11);
    v13 * v11;
FuzzerInjectionPoint(12);
    const v16 = v4.valueOf();
FuzzerInjectionPoint(13);
    v16(v16, v14);
FuzzerInjectionPoint(14);
    return Math;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);