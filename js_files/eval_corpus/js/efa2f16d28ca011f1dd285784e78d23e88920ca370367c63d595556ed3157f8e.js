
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
        try { v10.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(12);
        return v10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(15);
        function f15(a16) {
FuzzerInjectionPoint(16);
            return f15;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
    f5(f0, f0, v4);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);