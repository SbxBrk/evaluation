
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [55907.27578783571,631062.035585549,-544.6690833601697,0.38135605463131816,-0.0,1.0,-5.632830740521031,-176783.07564066525,-4.582854190241215e+307];
FuzzerInjectionPoint(2);
v2[1918] = 523265216;
FuzzerInjectionPoint(3);
v2[3973] = -256;
FuzzerInjectionPoint(4);
const v4 = new Uint16Array(v2);
FuzzerInjectionPoint(5);
v4.toSorted();
FuzzerInjectionPoint(6);