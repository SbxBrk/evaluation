
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0();
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v7.getInt16();
FuzzerInjectionPoint(10);
    } catch(e13) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f8(f8(), v7, v7);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8(f8, v7, v15);
FuzzerInjectionPoint(17);