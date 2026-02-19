
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,1.0354614661392184e+307,-5.0,1000.0,8.317513179413994e+307,-1.0,-421.903987976777];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    for (let i5 = 0; i5 < 9; i5++) {
FuzzerInjectionPoint(4);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(5);
            v0["p" + v11] = v11;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);