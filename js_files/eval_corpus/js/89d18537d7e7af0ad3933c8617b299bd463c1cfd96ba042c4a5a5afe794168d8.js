
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        let v6 = undefined;
FuzzerInjectionPoint(5);
        return v6 = v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = Symbol.iterator;
FuzzerInjectionPoint(10);
Float32Array[v10] = f0;
FuzzerInjectionPoint(11);
function f11() {
FuzzerInjectionPoint(12);
    try {
FuzzerInjectionPoint(13);
    const t0 = 268435439;
FuzzerInjectionPoint(14);
    t0(268435439, 268435439, ArrayBuffer, ...Float32Array, 268435439);
FuzzerInjectionPoint(15);
    } catch (e) {}
FuzzerInjectionPoint(16);
    return v10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f11();
FuzzerInjectionPoint(19);
f11();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(21);
f11();
FuzzerInjectionPoint(22);