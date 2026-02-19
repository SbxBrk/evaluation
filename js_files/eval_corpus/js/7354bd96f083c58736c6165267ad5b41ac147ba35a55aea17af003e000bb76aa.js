
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const t1 = [1000000000.0,-217.5902708249962,0.19420517274011317,4.794367295457093,-1000000000.0,2.220446049250313e-16,-1000000000000.0,0.0,1000000000000.0,3.5469422829094783e+307];
FuzzerInjectionPoint(3);
    const v3 = delete t1[257];
FuzzerInjectionPoint(4);
    const v6 = (13n).constructor.asUintN(9, v3);
FuzzerInjectionPoint(5);
    const v7 = v6 < v6;
FuzzerInjectionPoint(6);
    return BigUint64Array.constructor.call(v7);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);