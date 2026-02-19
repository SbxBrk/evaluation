
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v6 = new ArrayBuffer();
FuzzerInjectionPoint(4);
        const v8 = new DataView(v6);
FuzzerInjectionPoint(5);
        let v9;
FuzzerInjectionPoint(6);
        try { v9 = v8.getFloat64(a2); } catch (e) {}
FuzzerInjectionPoint(7);
        try { v8.getInt32(v9); } catch (e) {}
FuzzerInjectionPoint(8);
        return f4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    return f4();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f0();
FuzzerInjectionPoint(14);
const v14 = f0(f0, v13, f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v13, v14, v13);
FuzzerInjectionPoint(17);