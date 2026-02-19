
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "iterator";
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
const v4 = new Int32Array(812);
FuzzerInjectionPoint(4);
[...v0] = v4;
FuzzerInjectionPoint(5);
this.console.trace(v1, v0);
FuzzerInjectionPoint(6);