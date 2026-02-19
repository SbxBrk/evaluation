
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [];
FuzzerInjectionPoint(2);
([]).concat();
FuzzerInjectionPoint(3);
class C8 {

    constructor(a10, a11, a12, a13) {
FuzzerInjectionPoint(5);
        function* f14(a15, a16, a17) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f14();
FuzzerInjectionPoint(8);
        function* f20(a21, a22, a23) {
FuzzerInjectionPoint(9);
            yield* v3;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %PrepareFunctionForOptimization(f20);
FuzzerInjectionPoint(12);
        %OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(13);
        f20();
FuzzerInjectionPoint(14);
        f20(-2.2250738585072014e-308, a13, 10000);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C8(-54898, v3, -1e-15, -2.2250738585072014e-308);
FuzzerInjectionPoint(18);
function f27(a28, a29) {
FuzzerInjectionPoint(19);
    return { 39: a28, f: -1000000000.0 };
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f27();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(23);
try { f27.tan(); } catch (e) {}
FuzzerInjectionPoint(24);
let h = f27;