
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a4.prototype;
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try { v7 = a5.toString(a5); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = v7?.split;
FuzzerInjectionPoint(6);
    try { new v8(a4, v7); } catch (e) {}
FuzzerInjectionPoint(7);
    for (const v10 in a5) {
FuzzerInjectionPoint(8);
        v10.substr(a4, a4).padStart(v10);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2, BigUint64Array, Int32Array);
FuzzerInjectionPoint(13);
const v15 = f2(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v15, f2);
FuzzerInjectionPoint(16);