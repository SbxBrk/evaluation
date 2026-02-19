
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(2);
v0.length = 3698;
FuzzerInjectionPoint(3);
const v3 = /\x60/udsg;
FuzzerInjectionPoint(4);
let v4;
FuzzerInjectionPoint(5);
try { v4 = v3.compile(45500, v3); } catch (e) {}
FuzzerInjectionPoint(6);
v0.writable = v4;
FuzzerInjectionPoint(7);
const v5 = [v0];
FuzzerInjectionPoint(8);
({}).constructor.defineProperties(v0, v5);
FuzzerInjectionPoint(9);