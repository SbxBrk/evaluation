
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 64;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    `number${a4}pI${-42531275}-13${v0}undefined`;
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3(-42531275, f3, v1);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v0, f3, v0);
FuzzerInjectionPoint(11);