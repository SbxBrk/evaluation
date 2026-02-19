
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2927;
FuzzerInjectionPoint(2);
let v1 = [256,2,1000,16,-9007199254740991,1941715078];
FuzzerInjectionPoint(3);
const v2 = [-8,-33239,-1024,18394,1019762593,-578303398,4294967297,536870889,50742,-256];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    let v5 = v2["values"]();
FuzzerInjectionPoint(6);
    [v5,v1,v0] = v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);