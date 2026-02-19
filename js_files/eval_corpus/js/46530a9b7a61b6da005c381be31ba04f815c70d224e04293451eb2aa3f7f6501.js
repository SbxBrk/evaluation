
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let i4 = 0, i5 = 10; i4 < i5; i4++) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C18 {

    constructor(a20, a21, a22) {
FuzzerInjectionPoint(7);
        function f23() {
FuzzerInjectionPoint(8);
            a21 - a21;
FuzzerInjectionPoint(9);
            const v27 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(10);
            const v28 = new Uint32Array();
FuzzerInjectionPoint(11);
            const v32 = {

                get b() {
FuzzerInjectionPoint(13);
                },

                d: 0.49564533636201014,

                get f() {
FuzzerInjectionPoint(16);
                    return Int16Array;
FuzzerInjectionPoint(17);
                },

                e: v27,

                c: v28,

                f: C0,

                a: C0,

                __proto__: a21,

            };
FuzzerInjectionPoint(24);
            return f23;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        const v33 = f23();
FuzzerInjectionPoint(27);
        f23();
FuzzerInjectionPoint(28);
        class C35 {

        }
FuzzerInjectionPoint(30);
        class C36 extends C35 {

            static get a() {
FuzzerInjectionPoint(32);
            }

        }
FuzzerInjectionPoint(34);
        const v38 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(35);
        function f39(a40, a41) {
FuzzerInjectionPoint(36);
            %OptimizeFunctionOnNextCall(v33);
FuzzerInjectionPoint(37);
            v33();
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        v38.toString = f39;
FuzzerInjectionPoint(40);
        class C43 extends Set {

            [v38] = v38;

        }
FuzzerInjectionPoint(43);
    }

}
FuzzerInjectionPoint(45);
new C18(Set, Uint32Array, Int16Array);