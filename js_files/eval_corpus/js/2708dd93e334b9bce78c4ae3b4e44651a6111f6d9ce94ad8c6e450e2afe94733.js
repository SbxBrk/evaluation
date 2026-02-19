
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    a5.call(a5);
FuzzerInjectionPoint(4);
    v0 = 0.1448691127490499;
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        a7 > a10 ? a7 : a10;
FuzzerInjectionPoint(7);
        return a11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v15 = f9(a4, a7, a5);
FuzzerInjectionPoint(10);
    v15 ?? v15;
FuzzerInjectionPoint(11);
    const v17 = f9();
FuzzerInjectionPoint(12);
    v17 ?? v17;
FuzzerInjectionPoint(13);
    return 8.862371043647107e+307;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v19 = f3(8.862371043647107e+307, f3);
FuzzerInjectionPoint(16);
v19.toArray();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
f3(v0, 8.862371043647107e+307, v19, v0);
FuzzerInjectionPoint(19);