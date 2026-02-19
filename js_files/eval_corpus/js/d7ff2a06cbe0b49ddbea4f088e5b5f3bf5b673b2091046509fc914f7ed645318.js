
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = -v1;
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(5);
        const v4 = new ArrayBuffer();
FuzzerInjectionPoint(6);
        const v6 = new DataView(v4);
FuzzerInjectionPoint(7);
        try { v6.getBigUint64(v2); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
v8();
FuzzerInjectionPoint(14);