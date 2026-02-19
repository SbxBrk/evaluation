
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [1371822476,9007199254740991,65537,-15,268435456,-1050694879,-4294967295];
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
            v6[v7];
FuzzerInjectionPoint(7);
            undefined != v4 ? undefined : v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return v4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f5();
FuzzerInjectionPoint(12);
    return a1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v14 = f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v14, f0, v14);
FuzzerInjectionPoint(18);