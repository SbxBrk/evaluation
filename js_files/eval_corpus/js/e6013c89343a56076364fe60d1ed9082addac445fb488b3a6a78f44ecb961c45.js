
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = [1000000000.0,-217.5902708249962,0.19420517274011317,4.794367295457093,-1000000000.0,2.220446049250313e-16,-1000000000000.0,0.0,1000000000000.0,3.5469422829094783e+307];
FuzzerInjectionPoint(2);
const v2 = delete t0[257];
FuzzerInjectionPoint(3);
(13n).constructor.asUintN(v2, 9223372036854775807n);
FuzzerInjectionPoint(4);