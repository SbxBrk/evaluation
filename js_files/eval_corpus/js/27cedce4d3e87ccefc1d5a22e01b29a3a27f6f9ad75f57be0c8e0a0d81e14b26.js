
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        a5.caller = a5;
FuzzerInjectionPoint(4);
        const v8 = Array();
FuzzerInjectionPoint(5);
        v8[103] = -1000.0;
FuzzerInjectionPoint(6);
        try { v8.forEach(a5); } catch (e) {}
FuzzerInjectionPoint(7);
        v8[103] = -0.0;
FuzzerInjectionPoint(8);
        return f2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v12 = f2(f2, f2, f2(f2, f2, f2));
FuzzerInjectionPoint(11);
    const v15 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(12);
    v15[0] = v15;
FuzzerInjectionPoint(13);
    function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(14);
        const v25 = {

            m(a22, a23, a24) {
FuzzerInjectionPoint(16);
                return a24;
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
        return 1;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f16(-1000.0);
FuzzerInjectionPoint(22);
    v15[0] = v15;
FuzzerInjectionPoint(23);
    class C28 extends WeakMap {

    }
FuzzerInjectionPoint(25);
    with (C28) {
FuzzerInjectionPoint(26);
        try { source(); } catch (e) {}
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f31() {
FuzzerInjectionPoint(29);
        return v12;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    %OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(32);
    return f2;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f0();
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(37);
f0();