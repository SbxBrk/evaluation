
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(255);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    -v2[185];
FuzzerInjectionPoint(4);
    let v9 = -9223372036854775808n;
FuzzerInjectionPoint(5);
    v9++;
FuzzerInjectionPoint(6);
    v9 << v9;
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f3();
FuzzerInjectionPoint(10);
f3(v2, v12, v12);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);