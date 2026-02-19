
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2.prototype;
FuzzerInjectionPoint(3);
    try { v4.constructor(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v8 = Array(8);
FuzzerInjectionPoint(5);
    const v9 = [0,536870888,2147483649,10000];
FuzzerInjectionPoint(6);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
        v9[v11] = 1295522684;
FuzzerInjectionPoint(8);
        let [v12,,v13,v14] = v8;
FuzzerInjectionPoint(9);
        v12 ?? v12;
FuzzerInjectionPoint(10);
        v13 ?? v13;
FuzzerInjectionPoint(11);
        v14 ?? v14;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0, f0);
FuzzerInjectionPoint(18);