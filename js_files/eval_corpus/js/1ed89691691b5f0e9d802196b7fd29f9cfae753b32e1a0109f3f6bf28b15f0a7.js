
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = [256,2,1000,16,-9007199254740991,1941715078];
FuzzerInjectionPoint(2);
const v2 = [-8,-33239,-1024,18394,1019762593,-578303398,4294967297,536870889,50742,-256];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let v5;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "values";
FuzzerInjectionPoint(7);
    v5 = t0();
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    let v6 = v2["values"]();
FuzzerInjectionPoint(10);
    function f7(a8, a9) {
FuzzerInjectionPoint(11);
        return a8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f7(v5, v1);
FuzzerInjectionPoint(14);
    [v6,v1,Float32Array] = v6;
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);