
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(127);
FuzzerInjectionPoint(2);
const v3 = [0,536870888,2147483649,10000];
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        ++v6;
FuzzerInjectionPoint(6);
        v3[v6] = 1295522684;
FuzzerInjectionPoint(7);
        let [v8,,v9,v10] = v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);