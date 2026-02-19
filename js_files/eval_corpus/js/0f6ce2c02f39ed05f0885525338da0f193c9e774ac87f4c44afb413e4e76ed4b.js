
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    Array(f5.length).toReversed().reduceRight(Array);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C11 extends f0 {

}
FuzzerInjectionPoint(8);
const v12 = new C11();
FuzzerInjectionPoint(9);
const t8 = v12.constructor;
FuzzerInjectionPoint(10);
new t8();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();