
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7.03123511528578e+307,1e-15,1000.0,-1000000.0,1.6968460674165255e+308,-2.2250738585072014e-308,-2.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = 0;
FuzzerInjectionPoint(4);
    let v3 = v2 >> v2;
FuzzerInjectionPoint(5);
    while (v2 < 2) {
FuzzerInjectionPoint(6);
        v0[257] &= v3;
FuzzerInjectionPoint(7);
        v2++;
FuzzerInjectionPoint(8);
        v3--;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v8 = f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);