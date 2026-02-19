
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0.constructor;
FuzzerInjectionPoint(5);
const v4 = v3();
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    const v11 = a9 ^ Int32Array;
FuzzerInjectionPoint(8);
    const v12 = Math.sign(v11);
FuzzerInjectionPoint(9);
    let v13 = v12 - v12;
FuzzerInjectionPoint(10);
    const v14 = {};
FuzzerInjectionPoint(11);
    v13--;
FuzzerInjectionPoint(12);
    const v16 = v13 * v11;
FuzzerInjectionPoint(13);
    const v17 = v4.valueOf(v16, f6);
FuzzerInjectionPoint(14);
    v17(v17, v17, v16);
FuzzerInjectionPoint(15);
    return f6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = f6(v3, f6, f6);
FuzzerInjectionPoint(18);
const v20 = f6(v19, f0, v19);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(20);
f6(v4, v3, v20);
FuzzerInjectionPoint(21);