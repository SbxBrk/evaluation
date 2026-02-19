
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f7();
FuzzerInjectionPoint(6);
    const v9 = v2[185];
FuzzerInjectionPoint(7);
    return v9 & v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(v2, 3916, f3());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v2, 3916, 3916);
FuzzerInjectionPoint(12);