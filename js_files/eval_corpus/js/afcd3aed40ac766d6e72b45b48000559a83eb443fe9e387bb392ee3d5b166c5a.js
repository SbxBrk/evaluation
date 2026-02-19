
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
const v1 = [-1.0,109.35404669625177,-2.9043638026684603e+307,-236.9721742228013,0.0,-640030.1277139975,1000000000.0,1000.0,2.6310807008046204,1.0];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1.toString = f2;
FuzzerInjectionPoint(7);
function f4(a5) {
FuzzerInjectionPoint(8);
    a5[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
    2.2250738585072014e-308 > a5;
FuzzerInjectionPoint(10);
    return 2.2250738585072014e-308;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4(v1);
FuzzerInjectionPoint(13);
f4(v0);
FuzzerInjectionPoint(14);