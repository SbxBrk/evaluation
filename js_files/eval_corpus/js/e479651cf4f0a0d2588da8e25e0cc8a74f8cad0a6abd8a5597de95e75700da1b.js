
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    -4294967295 !== -4294967295;
FuzzerInjectionPoint(3);
    const v8 = Array(1);
FuzzerInjectionPoint(4);
    v8.at(v8);
FuzzerInjectionPoint(5);
    const v11 = ["e"];
FuzzerInjectionPoint(6);
    let v12;
FuzzerInjectionPoint(7);
    try { v12 = v11.filter(Array, a2); } catch (e) {}
FuzzerInjectionPoint(8);
    return v12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0, v13, f0);
FuzzerInjectionPoint(14);