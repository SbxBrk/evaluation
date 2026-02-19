
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 257;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(5);
const v5 = [9.996928513225981,-850.8298781171216,0.5525383962174587,NaN,2.220446049250313e-16,6.475825245332373e+307,2.812424801887903e+307];
FuzzerInjectionPoint(6);
Object.defineProperty(v5, 130, { configurable: true, set: f1 });
FuzzerInjectionPoint(7);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    Object.defineProperty(a9, 97, { configurable: true, enumerable: true, value: 257 });
FuzzerInjectionPoint(10);
    a9.includes(257);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F6(v4, v5);
FuzzerInjectionPoint(13);