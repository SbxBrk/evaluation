
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8.388673045443412,-1.6710820118745087e+308,1.0,3.0,NaN,738851.0610858619];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        a3 - (v5 / v5);
FuzzerInjectionPoint(5);
        v5++;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(v0, v0);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);