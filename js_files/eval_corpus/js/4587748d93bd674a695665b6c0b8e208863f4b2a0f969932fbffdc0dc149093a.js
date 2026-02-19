
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int16Array(2162);
FuzzerInjectionPoint(3);
    const v7 = v6[1027];
FuzzerInjectionPoint(4);
    let v8 = 0;
FuzzerInjectionPoint(5);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
        v8++;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v7 === v7;
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
const v12 = f0(f0, v11, v11);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v12, v11, v12);
FuzzerInjectionPoint(15);