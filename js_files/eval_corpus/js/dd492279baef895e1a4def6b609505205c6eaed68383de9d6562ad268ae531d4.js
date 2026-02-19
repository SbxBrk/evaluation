
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
const v2 = Object.seal(v0);
FuzzerInjectionPoint(3);
const v4 = /\x60/udsg;
FuzzerInjectionPoint(4);
let v5;
FuzzerInjectionPoint(5);
try { v5 = v4.compile(45500, v4); } catch (e) {}
FuzzerInjectionPoint(6);
const v6 = [v2,v2,v2,v2,v2];
FuzzerInjectionPoint(7);
v6.writable = v5;
FuzzerInjectionPoint(8);
const v7 = [v6];
FuzzerInjectionPoint(9);
({}).constructor.defineProperties(v0, v7);
FuzzerInjectionPoint(10);