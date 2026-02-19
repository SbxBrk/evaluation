
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float64Array(10);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        a13[7] = a13;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F9(10, a7, v4);
FuzzerInjectionPoint(8);
    new F9(233, v4, BigUint64Array);
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5(BigUint64Array, Float64Array, 233);
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);