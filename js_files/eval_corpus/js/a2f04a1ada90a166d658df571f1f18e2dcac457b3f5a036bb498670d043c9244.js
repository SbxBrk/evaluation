
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v11 = {

        set a(a4) {
FuzzerInjectionPoint(4);
        },

        toString(a6, a7) {
FuzzerInjectionPoint(6);
        },

        [-4294967295](a9) {
FuzzerInjectionPoint(8);
        },

        get b() {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    function f12() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f13() {
FuzzerInjectionPoint(15);
        return f13;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f14(a15) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v17 = [];
FuzzerInjectionPoint(20);
    function f18() {
FuzzerInjectionPoint(21);
        const v23 = {

            get flags() {
FuzzerInjectionPoint(23);
            },

            MAX_SAFE_INTEGER: v17,

            valueOf() {
FuzzerInjectionPoint(26);
                for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(27);
                    this[v21] = v21;
FuzzerInjectionPoint(28);
                }
FuzzerInjectionPoint(29);
                super.isView();
FuzzerInjectionPoint(30);
            },

        };
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    f18();
FuzzerInjectionPoint(34);
    f18();
FuzzerInjectionPoint(35);
    Object.defineProperty(v11, 65536, { enumerable: true, get: f12, set: f14 });
FuzzerInjectionPoint(36);
    class C26 {

        static {
FuzzerInjectionPoint(38);
            function f28() {
FuzzerInjectionPoint(39);
                return f28;
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            function f29(a30) {
FuzzerInjectionPoint(42);
                return C26;
FuzzerInjectionPoint(43);
            }
FuzzerInjectionPoint(44);
            Object.defineProperty(this, -2, { enumerable: true, get: f28, set: f29 });
FuzzerInjectionPoint(45);
            function F31() {
FuzzerInjectionPoint(46);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
                this.g = 4294967296;
FuzzerInjectionPoint(48);
            }
FuzzerInjectionPoint(49);
            const v34 = new F31();
FuzzerInjectionPoint(50);
            function F35() {
FuzzerInjectionPoint(51);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(52);
                class C37 {

                }
FuzzerInjectionPoint(54);
                function f39() {
FuzzerInjectionPoint(55);
                    class C40 {

                        static [v34] = f39;

                    }
FuzzerInjectionPoint(58);
                }
FuzzerInjectionPoint(59);
                f39();
FuzzerInjectionPoint(60);
            }
FuzzerInjectionPoint(61);
            new F35();
FuzzerInjectionPoint(62);
        }

        o(a44, a45) {
FuzzerInjectionPoint(64);
        }

    }
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f1();
FuzzerInjectionPoint(68);
f1();
FuzzerInjectionPoint(69);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(70);
f1();