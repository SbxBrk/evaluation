
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = [1000000000.0,-217.5902708249962,0.19420517274011317,4.794367295457093,-1000000000.0,2.220446049250313e-16,-1000000000000.0,0.0,1000000000000.0,3.5469422829094783e+307];
FuzzerInjectionPoint(2);
const v3 = delete t0[257];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    (13n).constructor.asUintN(a7, v3);
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = new Int32Array(3186);
FuzzerInjectionPoint(8);
v11.reduce(f4);
FuzzerInjectionPoint(9);