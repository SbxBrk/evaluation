
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(12);
FuzzerInjectionPoint(2);
v3[Symbol.isConcatSpreadable] = 12;
FuzzerInjectionPoint(3);
([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).concat(v3);
FuzzerInjectionPoint(4);