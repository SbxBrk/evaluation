
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4294967295;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v9 = {

        set a(a5) {
FuzzerInjectionPoint(6);
        },

        [v0](a7) {
FuzzerInjectionPoint(8);
        },

        get b() {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    function f10() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f11(a12) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(v9, 65536, { enumerable: true, get: f10, set: f11 });
FuzzerInjectionPoint(17);
    const v14 = new BigUint64Array();
FuzzerInjectionPoint(18);
    function f16(a17) {
FuzzerInjectionPoint(19);
        const v27 = {

            65537: v14,

            [-4294967295]: -4294967295,

            f: a17,

            next() {
FuzzerInjectionPoint(24);
            },

            set a(a20) {
FuzzerInjectionPoint(26);
                super[a20] = a20;
FuzzerInjectionPoint(27);
            },

            next() {
FuzzerInjectionPoint(29);
            },

            n(a23) {
FuzzerInjectionPoint(31);
                return a17;
FuzzerInjectionPoint(32);
            },

            [-4294967295](a25) {
FuzzerInjectionPoint(34);
            },

            get b() {
FuzzerInjectionPoint(36);
            },

        };
FuzzerInjectionPoint(38);
        function f28() {
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        function f29(a30) {
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        Object.defineProperty(v27, 65536, { enumerable: true, get: f28, set: f29 });
FuzzerInjectionPoint(43);
        const v31 = {};
FuzzerInjectionPoint(44);
        class C32 {

            static {
FuzzerInjectionPoint(46);
                function f34() {
FuzzerInjectionPoint(47);
                }
FuzzerInjectionPoint(48);
                function f35(a36) {
FuzzerInjectionPoint(49);
                }
FuzzerInjectionPoint(50);
                [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(51);
                const v38 = {};
FuzzerInjectionPoint(52);
                Object.defineProperty(this, -2, { enumerable: true, get: f34, set: f35 });
FuzzerInjectionPoint(53);
            }

        }
FuzzerInjectionPoint(55);
        Date.bind();
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    f16();
FuzzerInjectionPoint(58);
    class C42 {

        static {
FuzzerInjectionPoint(60);
        }

    }
FuzzerInjectionPoint(62);
    function f44() {
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    f44.length;
FuzzerInjectionPoint(65);
    try { C42.toString(); } catch (e) {}
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f2();
FuzzerInjectionPoint(68);
f2();
FuzzerInjectionPoint(69);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(70);
f2();