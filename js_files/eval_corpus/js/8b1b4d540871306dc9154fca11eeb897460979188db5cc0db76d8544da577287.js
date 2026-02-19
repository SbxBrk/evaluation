
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823,-536870912,9,7,257,268435441,9];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = -(-663532.7850352083);
FuzzerInjectionPoint(6);
    Math.cos(v0);
FuzzerInjectionPoint(7);
    const v10 = new Int8Array(v5, Math.exp("call"));
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);