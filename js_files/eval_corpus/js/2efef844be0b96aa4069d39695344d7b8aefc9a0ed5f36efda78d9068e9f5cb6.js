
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
            return f0;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return v10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(14);
        function f14(a15) {
FuzzerInjectionPoint(15);
            return a15;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v16 = f5();
FuzzerInjectionPoint(19);
    let v17;
FuzzerInjectionPoint(20);
    try { v17 = v16.setInt32(); } catch (e) {}
FuzzerInjectionPoint(21);
    f5(v17, v17, f0);
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);