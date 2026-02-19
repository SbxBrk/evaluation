
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,-2.220446049250313e-16,1.0,-1.2520779076858252e+308,4.0,1.0135352346054816e+308,127013.39916462009,9.92813339453187,1.0150814711805607e+306];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return 3.5347785733555686;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Int16Array.valueOf = f3;
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
    v1.length = -1381279223;
FuzzerInjectionPoint(8);
} catch(e6) {
FuzzerInjectionPoint(9);
    let v7 = e6.stack;
FuzzerInjectionPoint(10);
    Date.parse(v7 += Int16Array);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);