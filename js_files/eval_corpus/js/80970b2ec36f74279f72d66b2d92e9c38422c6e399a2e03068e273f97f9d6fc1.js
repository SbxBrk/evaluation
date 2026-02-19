
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
new C1();
FuzzerInjectionPoint(5);
let v4 = NaN;
FuzzerInjectionPoint(6);
v4--;
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    Int32Array.d = v4;
FuzzerInjectionPoint(9);
    class C8 extends Int32Array {

    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
%PrepareFunctionForOptimization(f6);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(15);
f6();