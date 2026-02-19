
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1 = 1000000000000.0;
FuzzerInjectionPoint(4);
v1--;
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    const v7 = -1000000.0 + v1;
FuzzerInjectionPoint(7);
    -1000000.0 % a5;
FuzzerInjectionPoint(8);
    return 1073741824 + v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f4(C0);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(v10);