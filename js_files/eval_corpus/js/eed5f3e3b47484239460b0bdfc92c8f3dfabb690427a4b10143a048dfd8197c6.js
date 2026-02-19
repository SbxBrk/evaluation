
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
        v2["p"] = v7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v10 = +1000;
FuzzerInjectionPoint(7);
    ~a5;
FuzzerInjectionPoint(8);
    a5 * (v10 | 1000);
FuzzerInjectionPoint(9);
    Math.sign();
FuzzerInjectionPoint(10);
    Math.pow();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);