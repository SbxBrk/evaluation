
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = Number();
FuzzerInjectionPoint(3);
    const t1 = [1000000000.0,-217.5902708249962,0.19420517274011317,4.794367295457093,-1000000000.0,2.220446049250313e-16,-1000000000000.0,0.0,1000000000000.0,3.5469422829094783e+307];
FuzzerInjectionPoint(4);
    const v7 = delete t1[257];
FuzzerInjectionPoint(5);
    const v10 = (13n).constructor.asUintN(9, v7);
FuzzerInjectionPoint(6);
    try { v4(14n, v10); } catch (e) {}
FuzzerInjectionPoint(7);
    return 9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v13 = f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v13);
FuzzerInjectionPoint(13);