
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let [v5,v6,v7,v8] = "flatMap";
FuzzerInjectionPoint(3);
    v6.split;
FuzzerInjectionPoint(4);
    return v7.length;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v11 = f1("flatMap", "flatMap", "flatMap");
FuzzerInjectionPoint(7);
f1(v11, v11, f1);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v11, f1, "flatMap");
FuzzerInjectionPoint(10);