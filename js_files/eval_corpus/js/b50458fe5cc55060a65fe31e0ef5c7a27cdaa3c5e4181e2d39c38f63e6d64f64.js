
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = [174.6197530949571,NaN,0.08043275370586078,-206.5618022471025,-8.80863582798473e+307,647.785187815118,-1000000000.0,1000000000000.0,0.9312778028438332,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
v1.unshift("byteLength");
FuzzerInjectionPoint(3);
v1.includes(v1--, -1370502180);
FuzzerInjectionPoint(4);