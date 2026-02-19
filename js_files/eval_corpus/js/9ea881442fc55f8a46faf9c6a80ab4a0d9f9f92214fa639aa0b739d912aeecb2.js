
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(107);
FuzzerInjectionPoint(2);
const v3 = v2.join(v2);
FuzzerInjectionPoint(3);
const v4 = [-32271,-3253,-52685,0,128,-11,57871,536870888];
FuzzerInjectionPoint(4);
v4.fill(v3);
FuzzerInjectionPoint(5);
const t3 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(6);
const v10 = new t3();
FuzzerInjectionPoint(7);
v10.format(v4);
FuzzerInjectionPoint(8);