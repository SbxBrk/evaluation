
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = new Float64Array(504);
FuzzerInjectionPoint(4);
    v4[188];
FuzzerInjectionPoint(5);
    class C6 {

    }
FuzzerInjectionPoint(7);
    function f7(a8, a9) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7();
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
    BigUint64Array << 61511;
FuzzerInjectionPoint(12);
    v0--;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();