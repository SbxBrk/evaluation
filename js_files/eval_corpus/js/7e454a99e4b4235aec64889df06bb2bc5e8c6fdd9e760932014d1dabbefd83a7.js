
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 256;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int32Array.valueOf = f2;
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    const v9 = a7 ^ Int32Array;
FuzzerInjectionPoint(7);
    const v10 = Math.sign(v9);
FuzzerInjectionPoint(8);
    let v11 = v10 - v10;
FuzzerInjectionPoint(9);
    const v12 = {};
FuzzerInjectionPoint(10);
    v11--;
FuzzerInjectionPoint(11);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v11 * v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4(v16, 256, v16);
FuzzerInjectionPoint(19);