
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [1.3725366792508205e+308,486.1336813181845,-2.220446049250313e-16,2.8499460005844686,-1000.0,-1000000.0,0.5323894740437283,-3.197913431917076e+307,-516.947848277169,-18.60523156110139];
FuzzerInjectionPoint(2);
v2[11] = 4294967296;
FuzzerInjectionPoint(3);
v2.unshift(4294967296, 16);
FuzzerInjectionPoint(4);