
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5, a6) {
FuzzerInjectionPoint(3);
        function f7() {
FuzzerInjectionPoint(4);
            const v10 = new Uint8ClampedArray(this, a5 - a5, C2);
FuzzerInjectionPoint(5);
            new Uint32Array(v10);
FuzzerInjectionPoint(6);
            const v13 = {

                get f() {
FuzzerInjectionPoint(8);
                    return this;
FuzzerInjectionPoint(9);
                },

            };
FuzzerInjectionPoint(11);
            return f7;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v14 = f7();
FuzzerInjectionPoint(14);
        f7();
FuzzerInjectionPoint(15);
        const v16 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
        function f17(a18, a19) {
FuzzerInjectionPoint(17);
            %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(18);
            v14();
FuzzerInjectionPoint(19);
            return a18;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        v16.toString = f17;
FuzzerInjectionPoint(22);
        class C21 extends Set {

            [v16] = v16;

        }
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
new C2();