
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return yield 8.862371043647107e+307;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f1();
FuzzerInjectionPoint(5);
let v9;
FuzzerInjectionPoint(6);
try { v9 = v8.every(8.862371043647107e+307, v8, v8); } catch (e) {}
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v9, 8.862371043647107e+307, v8, v8);
FuzzerInjectionPoint(9);