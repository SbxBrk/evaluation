
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [2147483649,4,4294967296,-58591,7,-1,-21378,255,-4294967295];
FuzzerInjectionPoint(4);
v2.unshift(C0);
FuzzerInjectionPoint(5);
const v5 = new Int8Array(127);
FuzzerInjectionPoint(6);
v5.set(v2);
FuzzerInjectionPoint(7);
v5.toSorted();