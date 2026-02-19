
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
([-5.076625675905135,-4.2693864251855666e+307,-4.0,1.2082040232537916e+308,2.0,-3.0,-2.220446049250313e-16]).toLocaleString();
FuzzerInjectionPoint(5);
const v8 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(6);
const v9 = {};
FuzzerInjectionPoint(7);
v9.defineProperty = f0;
FuzzerInjectionPoint(8);
const v11 = new Proxy(v8, v9);
FuzzerInjectionPoint(9);
v11[7] = v11;
FuzzerInjectionPoint(10);