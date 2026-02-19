
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5,-2];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return { f: a4 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f3(127);
FuzzerInjectionPoint(6);
f3(-4294967295);
FuzzerInjectionPoint(7);
const v8 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    v6[v0];
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v8.valueOf = f9;
FuzzerInjectionPoint(13);
([0.6272003961623817,-1000000.0,0.4591495940964663,2.220446049250313e-16,1000000000.0,-1.0,-792481.1024104208,3.009228372555967e+307]).copyWithin(127, v8);
FuzzerInjectionPoint(14);