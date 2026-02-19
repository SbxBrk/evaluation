
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
class C2 extends WeakMap {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
v1.h ^= v1;
FuzzerInjectionPoint(7);
delete v3[-1];
FuzzerInjectionPoint(8);
Math.atan(6.987347178580124e+307);
FuzzerInjectionPoint(9);
class C9 {

}
FuzzerInjectionPoint(11);
gc({});
FuzzerInjectionPoint(12);
new C9();