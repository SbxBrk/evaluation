
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [100706.92867850536,-911705.3189617585,5.0,-1000000.0];
FuzzerInjectionPoint(2);
const v4 = new Uint16Array(1153);
FuzzerInjectionPoint(3);
v4[Symbol.isConcatSpreadable] = 12;
FuzzerInjectionPoint(4);
v0.concat(v4);
FuzzerInjectionPoint(5);