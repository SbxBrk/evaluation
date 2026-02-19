
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

    constructor(a7, a8, a9) {
FuzzerInjectionPoint(3);
        let v10 = 65536;
FuzzerInjectionPoint(4);
        function f11() {
FuzzerInjectionPoint(5);
            const v15 = {

                get b() {
FuzzerInjectionPoint(7);
                },

                d: 0.49564533636201014,

                get f() {
FuzzerInjectionPoint(10);
                    ({"buffer":Float32Array,"byteLength":v10,} = Float32Array);
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return f11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v16 = f11();
FuzzerInjectionPoint(16);
        f11();
FuzzerInjectionPoint(17);
        const v19 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
        function f20(a21, a22) {
FuzzerInjectionPoint(19);
            %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(20);
            v16();
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        v19.toString = f20;
FuzzerInjectionPoint(23);
        class C24 extends Set {

            [v19] = v19;

        }
FuzzerInjectionPoint(26);
    }

}
FuzzerInjectionPoint(28);
new C5();