
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 92;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(4);
    const v5 = [];
FuzzerInjectionPoint(5);
    let v7 = Reflect.apply(Math.min, 1846, v5);
FuzzerInjectionPoint(6);
    ({"g":v7,...v0} = v7);
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
v8();
FuzzerInjectionPoint(12);