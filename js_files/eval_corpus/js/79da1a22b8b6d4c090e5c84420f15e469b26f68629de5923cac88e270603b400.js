
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = %WasmStruct();
FuzzerInjectionPoint(4);
        return a1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = f4(f4, a2, a3);
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        const v17 = {

            [a11](a15, a16) {
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v18 = f10(v9, f0, a3);
FuzzerInjectionPoint(14);
    function f19() {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f21(a22) {
FuzzerInjectionPoint(17);
        const v23 = {

            d: a22,

            g: WeakMap,

            [WeakMap]: a22,

            e: a22,

            ...WeakMap,

            f: WeakMap,

        };
FuzzerInjectionPoint(25);
        try { Array.isArray(f19); } catch (e) {}
FuzzerInjectionPoint(26);
        const v27 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(27);
        const v28 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(28);
        const v29 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(29);
        v29.keys();
FuzzerInjectionPoint(30);
        class C31 {

            2981 = v28;

            static #o(a33, a34, a35, a36) {
FuzzerInjectionPoint(33);
            }

            9 = 4294967295n;

            static 9 = v29;

            static 6 = Array;

        }
FuzzerInjectionPoint(38);
        new C31();
FuzzerInjectionPoint(39);
        for (let v38 = 0; v38 < 5; v38++) {
FuzzerInjectionPoint(40);
            v27["p" + v38] = v38;
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        return Array;
FuzzerInjectionPoint(43);
        const v41 = v29.toSpliced();
FuzzerInjectionPoint(44);
        function F42(a44, a45, a46) {
FuzzerInjectionPoint(45);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
            this.c = v41;
FuzzerInjectionPoint(47);
        }
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    f10(f21(), v18, f21(WeakMap));
FuzzerInjectionPoint(50);
    return f0;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v50 = f0();
FuzzerInjectionPoint(53);
f0();
FuzzerInjectionPoint(54);
f0(v50, f0, f0);
FuzzerInjectionPoint(55);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(56);
f0();