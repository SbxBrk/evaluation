
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [7.03123511528578e+307,1e-15,1000.0,-1000000.0,1.6968460674165255e+308,-2.2250738585072014e-308,-2.0];
FuzzerInjectionPoint(4);
v1[257] = C0;
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    v1[64] &&= 0;
FuzzerInjectionPoint(7);
    ({}).constructor.freeze(v1);
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
f2();