
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(2);
const v2 = [9.996928513225981,-850.8298781171216,0.5525383962174587,NaN,2.220446049250313e-16,6.475825245332373e+307,2.812424801887903e+307];
FuzzerInjectionPoint(3);
v2[8] = 4096;
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a6.fill(this, a5, a7, 4096, a8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(v1, v2);
FuzzerInjectionPoint(9);