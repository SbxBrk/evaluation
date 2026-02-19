
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [Infinity,199900.9763794921];
FuzzerInjectionPoint(4);
let v3 = ~2.2250738585072014e-308;
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    function f5(a6) {
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5 instanceof C0;
FuzzerInjectionPoint(10);
    v1[129] = 13126n;
FuzzerInjectionPoint(11);
    with (5) {
FuzzerInjectionPoint(12);
        v3 -= 13;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return C0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
f4();