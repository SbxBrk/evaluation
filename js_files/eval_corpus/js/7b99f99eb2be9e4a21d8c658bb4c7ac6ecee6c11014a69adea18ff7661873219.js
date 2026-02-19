
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 23;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Date.toString = f2;
FuzzerInjectionPoint(5);
const v5 = (-2.2250738585072014e-308).toExponential(Date);
FuzzerInjectionPoint(6);
const v6 = [-9007199254740990,-10,-5,1073741824,268435456,2147483648,-24155458,-11];
FuzzerInjectionPoint(7);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a10 - a10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F7(v6, v5);
FuzzerInjectionPoint(12);