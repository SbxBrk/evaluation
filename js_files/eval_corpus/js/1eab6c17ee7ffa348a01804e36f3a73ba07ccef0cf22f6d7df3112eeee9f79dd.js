
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    let v7 = v2[185];
FuzzerInjectionPoint(4);
    v7--;
FuzzerInjectionPoint(5);
    const v9 = v7 - v7;
FuzzerInjectionPoint(6);
    v9 << v9;
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f3();
FuzzerInjectionPoint(10);
f3(3916, v11, v11);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);