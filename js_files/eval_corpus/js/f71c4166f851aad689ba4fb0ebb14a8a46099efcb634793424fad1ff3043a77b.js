
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
%VerifyType(f0);
FuzzerInjectionPoint(5);
function f1() {
FuzzerInjectionPoint(6);
    const v2 = [-2147483649,341926594,5];
FuzzerInjectionPoint(7);
    v2.flat(v2)[1];
FuzzerInjectionPoint(8);
    [-1.0,109.35404669625177,-2.9043638026684603e+307,-236.9721742228013,0.0,-640030.1277139975,1000000000.0,1000.0,2.6310807008046204,1.0];
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);