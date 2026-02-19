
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
        const v9 = { value: v4 };
FuzzerInjectionPoint(6);
        let v10 = "-536870912";
FuzzerInjectionPoint(7);
        function f11(a12) {
FuzzerInjectionPoint(8);
            v10 ??= a12;
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(14);
        function f13(a14) {
FuzzerInjectionPoint(15);
            return a14;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f5();
FuzzerInjectionPoint(19);
    let v16;
FuzzerInjectionPoint(20);
    try { v16 = v4.getInt8(); } catch (e) {}
FuzzerInjectionPoint(21);
    function f17() {
FuzzerInjectionPoint(22);
        return v16;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f5();
FuzzerInjectionPoint(25);
    return v16;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);