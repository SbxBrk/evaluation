
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(5);
const v4 = [9.996928513225981,-850.8298781171216,0.5525383962174587,NaN,2.220446049250313e-16,6.475825245332373e+307,2.812424801887903e+307];
FuzzerInjectionPoint(6);
Object.defineProperty(v4, 130, { configurable: true, set: f0 });
FuzzerInjectionPoint(7);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a8.pop();
FuzzerInjectionPoint(10);
    for (const v12 in a8) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F5(v3, v4);
FuzzerInjectionPoint(14);