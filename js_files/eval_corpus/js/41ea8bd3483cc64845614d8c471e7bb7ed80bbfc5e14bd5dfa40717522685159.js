
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    Math.sin([394871.18181044445,1.7976931348623157e+308,-2.2250738585072014e-308,0.08811347659063196,2.4839815500170577,1000000000.0]);
FuzzerInjectionPoint(5);
    ~v7;
FuzzerInjectionPoint(6);
    return 3916;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v13 = f3(f3(), BigUint64Array, v2);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(BigUint64Array, v13, BigUint64Array);
FuzzerInjectionPoint(11);