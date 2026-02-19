
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3.442044352985432e+307,0.5166953521675417,-1000000000000.0,1.4181894858929016e+308,-294468.55270063586,4.697478190674684e+307,216947.39817942772,1000.0];
FuzzerInjectionPoint(2);
const v1 = [-754.108022450241,-674.5213286919077,Infinity];
FuzzerInjectionPoint(3);
const v2 = { __proto__: v1, ...v0 };
FuzzerInjectionPoint(4);
try { JSON.parse(v2); } catch (e) {}
FuzzerInjectionPoint(5);