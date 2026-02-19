
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const v2 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(7);
const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(8);
v5.concat(C1);