
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(4);
v1.unshift(v1);
FuzzerInjectionPoint(5);
const v5 = new Proxy(v1, {});
FuzzerInjectionPoint(6);
v5.unshift(C0);