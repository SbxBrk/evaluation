
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    v7 != v7;
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
const v11 = f3();
FuzzerInjectionPoint(11);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(12);
    let v16 = a15 >>> a15;
FuzzerInjectionPoint(13);
    const v17 = v16--;
FuzzerInjectionPoint(14);
    v17 + v17;
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f12();
FuzzerInjectionPoint(18);
const v20 = f12();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(20);
f12(v2, v20, 3916);
FuzzerInjectionPoint(21);