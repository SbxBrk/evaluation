
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v8 = ~v2[185];
FuzzerInjectionPoint(4);
    const v9 = v8 | v8;
FuzzerInjectionPoint(5);
    let v10 = v9 % v9;
FuzzerInjectionPoint(6);
    v10--;
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(3916, v2, f3);
FuzzerInjectionPoint(13);