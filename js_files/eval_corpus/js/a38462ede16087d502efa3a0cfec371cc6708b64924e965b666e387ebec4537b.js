
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Int16Array();
FuzzerInjectionPoint(4);
const v3 = v2.join();
FuzzerInjectionPoint(5);
const v4 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(6);
v4[9] = v3;
FuzzerInjectionPoint(7);
const v7 = new Proxy(v4, {});
FuzzerInjectionPoint(8);
v7.unshift(C0);