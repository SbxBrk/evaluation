
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new Float32Array();
FuzzerInjectionPoint(2);
let v2 = [256,2,1000,16,-9007199254740991,1941715078];
FuzzerInjectionPoint(3);
const v3 = [-8,-33239,-1024,18394,1019762593,-578303398,4294967297,536870889,50742,-256];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "values";
FuzzerInjectionPoint(7);
    t0();
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    let v7 = v3["values"]();
FuzzerInjectionPoint(10);
    [v7,v2,v1] = v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);