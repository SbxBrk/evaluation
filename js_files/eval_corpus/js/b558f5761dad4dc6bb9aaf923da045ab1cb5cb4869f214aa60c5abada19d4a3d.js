
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "p";
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = -663532.7850352083;
FuzzerInjectionPoint(4);
    const v3 = v2--;
FuzzerInjectionPoint(5);
    if (!(v2 > (v2 < v2))) {
FuzzerInjectionPoint(6);
        v0 = v2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v6 = f1.prototype;
FuzzerInjectionPoint(11);
v6.constructor(v6, f1, v6, f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);