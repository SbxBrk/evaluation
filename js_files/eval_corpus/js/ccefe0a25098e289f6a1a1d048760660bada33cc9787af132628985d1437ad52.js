
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    constructor();
FuzzerInjectionPoint(3);
    const v6 = Array(8);
FuzzerInjectionPoint(4);
    const v7 = [0,536870888,2147483649,10000];
FuzzerInjectionPoint(5);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
        v7[v9] = 1295522684;
FuzzerInjectionPoint(7);
        let [v10,,v11,v12] = v6;
FuzzerInjectionPoint(8);
        v10 ?? v10;
FuzzerInjectionPoint(9);
        v11 ?? v11;
FuzzerInjectionPoint(10);
        v12 ?? v12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = f0(f0);
FuzzerInjectionPoint(14);
f0(v16);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v16);
FuzzerInjectionPoint(17);