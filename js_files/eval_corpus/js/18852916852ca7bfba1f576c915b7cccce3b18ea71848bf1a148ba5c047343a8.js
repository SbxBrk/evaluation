
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = [1.0];
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v4 = [-15,-9007199254740990,-22017,4,-7206,-9];
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        a6.caller = a6;
FuzzerInjectionPoint(7);
        a7.g = a7;
FuzzerInjectionPoint(8);
        v4.push();
FuzzerInjectionPoint(9);
        return f5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v10 = f5(f2, f2);
FuzzerInjectionPoint(12);
    v10(v10, f5);
FuzzerInjectionPoint(13);
    v10(v1, v4).g(v4, v0);
FuzzerInjectionPoint(14);
    return f2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const t15 = f2(v0);
FuzzerInjectionPoint(17);
t15();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);