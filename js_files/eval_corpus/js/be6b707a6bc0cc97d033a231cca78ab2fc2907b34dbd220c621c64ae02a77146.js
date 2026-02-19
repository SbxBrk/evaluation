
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
let v3 = -1000000.0;
FuzzerInjectionPoint(6);
v3++;
FuzzerInjectionPoint(7);
function f5(a6) {
FuzzerInjectionPoint(8);
    const v8 = v3 + v1;
FuzzerInjectionPoint(9);
    v3 % a6;
FuzzerInjectionPoint(10);
    1073741824 + v8;
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(C0);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();