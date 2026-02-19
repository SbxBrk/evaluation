
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = (a2 ?? f0).prototype;
FuzzerInjectionPoint(3);
    try { v5.constructor(f0, v5, f0, f0, f0); } catch (e) {}
FuzzerInjectionPoint(4);
    const v9 = Array(127);
FuzzerInjectionPoint(5);
    const v10 = [0,536870888,2147483649,10000];
FuzzerInjectionPoint(6);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(7);
        v10[v12] = 1295522684;
FuzzerInjectionPoint(8);
        let [v13,,v14,v15] = v9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v16 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, f0, v16);
FuzzerInjectionPoint(15);