
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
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
            return a8;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        let v14;
FuzzerInjectionPoint(12);
        try { v14 = v10.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(13);
        return v14;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(16);
        function f15(a16) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5(f0, f0, f5());
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);