
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = 4n <= 4n;
FuzzerInjectionPoint(3);
    const v3 = [-1.0,109.35404669625177,-2.9043638026684603e+307,-236.9721742228013,0.0,-640030.1277139975,1000000000.0,1000.0,2.6310807008046204,1.0];
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        a5[Symbol] = f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4(v3);
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);