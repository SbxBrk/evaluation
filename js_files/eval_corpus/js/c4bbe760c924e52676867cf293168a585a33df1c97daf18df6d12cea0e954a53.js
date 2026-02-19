
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(2);
v1[10] = -1;
FuzzerInjectionPoint(3);
Object.seal(v1);
FuzzerInjectionPoint(4);
const v5 = /\x60/udsg;
FuzzerInjectionPoint(5);
let v6;
FuzzerInjectionPoint(6);
try { v6 = v5.compile(45500, v5); } catch (e) {}
FuzzerInjectionPoint(7);
const v7 = [v1,v1,v1,v1];
FuzzerInjectionPoint(8);
v7.writable = v6;
FuzzerInjectionPoint(9);
const v8 = [v7];
FuzzerInjectionPoint(10);
({}).constructor.defineProperties(v1, v8);
FuzzerInjectionPoint(11);