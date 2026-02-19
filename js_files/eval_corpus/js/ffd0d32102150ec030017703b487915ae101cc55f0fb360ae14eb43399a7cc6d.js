
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(4);
        const v3 = new ArrayBuffer();
FuzzerInjectionPoint(5);
        const v5 = new DataView(v3);
FuzzerInjectionPoint(6);
        let v6;
FuzzerInjectionPoint(7);
        try { v6 = v5.getUint8(v1, v3); } catch (e) {}
FuzzerInjectionPoint(8);
        try { v1(f0, v6); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v8 = f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
v8();
FuzzerInjectionPoint(15);