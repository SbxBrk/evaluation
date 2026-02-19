
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-226385.0575558031,966138.5165299489,2.220446049250313e-16,186.98172740097766,-2.6741623747933634,360.5219311105077,2.814481889966999e+307];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    arguments[1] = arguments;
FuzzerInjectionPoint(4);
    arguments[2] = v0;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);