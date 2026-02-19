
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = Date();
FuzzerInjectionPoint(2);
const v2 = [-1.5570259908064035e+308,0.41331652621110126,-5.0,-1000000.0,-5.0,8.27432317476664,-2.0,-1e-15];
FuzzerInjectionPoint(3);
const v3 = [Date,Date,Date,Date];
FuzzerInjectionPoint(4);
let v4 = /3L/mv;
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    let v7 = this;
FuzzerInjectionPoint(7);
    [v4,v7,v1,a6] = v2;
FuzzerInjectionPoint(8);
    let v8 = v7 || v1;
FuzzerInjectionPoint(9);
    v8 = v3;
FuzzerInjectionPoint(10);
    return a6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
f5(v2);
FuzzerInjectionPoint(16);