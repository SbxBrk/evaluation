
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\x60/udsg;
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.compile(45500, v1); } catch (e) {}
FuzzerInjectionPoint(4);
const v3 = [v1,v1];
FuzzerInjectionPoint(5);
v3.writable = v2;
FuzzerInjectionPoint(6);
const v4 = [v3];
FuzzerInjectionPoint(7);
const v5 = [-6.873485885847228];
FuzzerInjectionPoint(8);
v5[2] = v5;
FuzzerInjectionPoint(9);
({}).constructor.defineProperties(v5, v4);
FuzzerInjectionPoint(10);