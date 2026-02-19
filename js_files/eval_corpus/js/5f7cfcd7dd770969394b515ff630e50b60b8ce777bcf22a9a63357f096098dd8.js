
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C4 {

}
FuzzerInjectionPoint(9);
const v5 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(10);
v5[9] = Symbol;
FuzzerInjectionPoint(11);
const v6 = {};
FuzzerInjectionPoint(12);
v6.deleteProperty = f0;
FuzzerInjectionPoint(13);
const v8 = new Proxy(v5, v6);
FuzzerInjectionPoint(14);
v8.unshift(C4);