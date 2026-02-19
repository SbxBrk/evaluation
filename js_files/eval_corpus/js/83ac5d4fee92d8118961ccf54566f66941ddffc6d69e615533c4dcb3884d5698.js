
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v8 = ([24679,-904628645,-1073741824,256,12,-9,-3,127,2]).every(f2) & undefined;
FuzzerInjectionPoint(6);
    v8++;
FuzzerInjectionPoint(7);
    const v11 = (4.0 / v8) << undefined;
FuzzerInjectionPoint(8);
    const t7 = 13;
FuzzerInjectionPoint(9);
    t7.b = v11;
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f0(f0);
FuzzerInjectionPoint(13);
f0(v12);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v12);
FuzzerInjectionPoint(16);