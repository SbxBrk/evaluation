
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Int16Array(7);
FuzzerInjectionPoint(3);
    v3[6];
FuzzerInjectionPoint(4);
    const v6 = new Uint32Array();
FuzzerInjectionPoint(5);
    function f7(a8, a9) {
FuzzerInjectionPoint(6);
        class C10 {

        }
FuzzerInjectionPoint(8);
        C10.apply(a9, v6);
FuzzerInjectionPoint(9);
        return Uint32Array;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v3[6];
FuzzerInjectionPoint(12);
    return Int16Array;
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