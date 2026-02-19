
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
C2.constructor = f0;
FuzzerInjectionPoint(7);
const v3 = C2.constructor;
FuzzerInjectionPoint(8);
const v4 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(9);
const v5 = {};
FuzzerInjectionPoint(10);
v5.defineProperty = v3;
FuzzerInjectionPoint(11);
const v7 = new Proxy(v4, v5);
FuzzerInjectionPoint(12);
v7.pop(v7, v3);