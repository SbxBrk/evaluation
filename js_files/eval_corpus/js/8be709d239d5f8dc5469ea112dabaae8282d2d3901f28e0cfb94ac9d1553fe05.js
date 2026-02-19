
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
const v5 = [9.035992748350598,481.86716137815506,-3.4611806206531543,Infinity,-0.0];
FuzzerInjectionPoint(6);
try { new Date(Date, 3.0, Date, v5, -1073741824n); } catch (e) {}
FuzzerInjectionPoint(7);
new Date(-47565, -47565, C3, C3, C4, v5);