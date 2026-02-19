
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
const v4 = {};
FuzzerInjectionPoint(6);
const v6 = new Proxy(v3, v2);
FuzzerInjectionPoint(7);
v6.unshift(v4);