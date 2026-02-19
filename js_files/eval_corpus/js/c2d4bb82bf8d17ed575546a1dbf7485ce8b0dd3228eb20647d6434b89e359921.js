
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        const v5 = new ArrayBuffer(a3);
FuzzerInjectionPoint(4);
        const v7 = new DataView(v5);
FuzzerInjectionPoint(5);
        let v8;
FuzzerInjectionPoint(6);
        try { v8 = v7.setInt8(); } catch (e) {}
FuzzerInjectionPoint(7);
        return v8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    return f1();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);