
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\x60/udsg;
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.compile(45500, v1); } catch (e) {}
FuzzerInjectionPoint(4);
const v3 = [v2,v2,v2];
FuzzerInjectionPoint(5);
v3.writable = v2;
FuzzerInjectionPoint(6);
const v4 = [v3];
FuzzerInjectionPoint(7);
const v5 = [4.324190020915352e+307,899097.852279492,-1000000000.0,-4.959110221447016,-1000.0,0.7366271057001335,9.568905653242974e+307,-3.0];
FuzzerInjectionPoint(8);
v5[2] = v5;
FuzzerInjectionPoint(9);
({}).constructor.defineProperties(v5, v4);
FuzzerInjectionPoint(10);