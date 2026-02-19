
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [-5.076625675905135,-4.2693864251855666e+307,-4.0,1.2082040232537916e+308,2.0,-3.0,-2.220446049250313e-16];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
try { ("boolean").localeCompare(v1); } catch (e) {}
FuzzerInjectionPoint(8);