
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-249230.72820598073,-1.2631210480571219e+308,1.7976931348623157e+308,-771.9923312181168,0.477447607580999,86581.63109359401,694620.2735973692];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    Number.isSafeInteger(v0);
FuzzerInjectionPoint(4);
    return Number;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1();
FuzzerInjectionPoint(7);
const v8 = f1(v7, v7, v0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v8, f1, f1);
FuzzerInjectionPoint(10);