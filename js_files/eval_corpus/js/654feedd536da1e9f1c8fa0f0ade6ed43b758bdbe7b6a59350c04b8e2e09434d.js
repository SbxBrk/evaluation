
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(4);
    const v6 = v4 - (v4 * v4);
FuzzerInjectionPoint(5);
    (v6 * v6) % v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.valueOf = f2;
FuzzerInjectionPoint(8);
([0.6272003961623817,-1000000.0,0.4591495940964663,2.220446049250313e-16,1000000000.0,-1.0,-792481.1024104208,3.009228372555967e+307]).copyWithin(127, v1);
FuzzerInjectionPoint(9);