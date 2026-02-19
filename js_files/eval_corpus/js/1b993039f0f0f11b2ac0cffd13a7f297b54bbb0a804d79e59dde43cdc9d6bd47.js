
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.7526170261619586e+307,1.368672293828001e+308,0.23165498538993567,-5.9450469405450885,156.3034290317412];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = [];
FuzzerInjectionPoint(4);
    return Reflect.apply(("885452658").toLowerCase, v1, v7);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f2();
FuzzerInjectionPoint(7);
const v11 = f2("885452658", v1, v10);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(v10, v11, v10);
FuzzerInjectionPoint(10);