
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-9007199254740991 >= -9007199254740991;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    ({ ..."undefined" })[1][0];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v10 = f3();
FuzzerInjectionPoint(6);
f3(v10, -9007199254740991, v10);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);