
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
const v4 = new Float64Array(v0);
FuzzerInjectionPoint(5);
v4[1] = v4;
FuzzerInjectionPoint(6);
v4[2] = v4;
FuzzerInjectionPoint(7);
v4[0] = v4;
FuzzerInjectionPoint(8);
v4[3] = v4;
FuzzerInjectionPoint(9);
v4["toSorted"]();
FuzzerInjectionPoint(10);