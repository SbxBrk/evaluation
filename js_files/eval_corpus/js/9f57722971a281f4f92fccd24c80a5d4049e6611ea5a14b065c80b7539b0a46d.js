
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        const v10 = ({ value: v4 }).value;
FuzzerInjectionPoint(6);
        let v11 = "-536870912";
FuzzerInjectionPoint(7);
        function f12(a13) {
FuzzerInjectionPoint(8);
            v11 ??= a13;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        try { v10.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);