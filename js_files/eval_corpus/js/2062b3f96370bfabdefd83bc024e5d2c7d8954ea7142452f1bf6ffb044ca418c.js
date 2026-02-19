
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\x60/udsg;
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.compile(45500, v1); } catch (e) {}
FuzzerInjectionPoint(4);
v1.writable = v2;
FuzzerInjectionPoint(5);
const v3 = [v1];
FuzzerInjectionPoint(6);
const v4 = [-1.0,-3.0,2.0];
FuzzerInjectionPoint(7);
({}).constructor.defineProperties(v4, v3);
FuzzerInjectionPoint(8);