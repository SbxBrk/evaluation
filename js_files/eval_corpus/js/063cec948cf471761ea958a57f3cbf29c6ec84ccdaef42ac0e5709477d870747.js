
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    const v16 = {

        65537: v3,

        [-4294967295]: -4294967295,

        f: a6,

        next() {
FuzzerInjectionPoint(8);
        },

        set a(a9) {
FuzzerInjectionPoint(10);
            super[a9] = a9;
FuzzerInjectionPoint(11);
        },

        next() {
FuzzerInjectionPoint(13);
        },

        n(a12) {
FuzzerInjectionPoint(15);
            return a6;
FuzzerInjectionPoint(16);
        },

        [-4294967295](a14) {
FuzzerInjectionPoint(18);
        },

        get b() {
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    function f17() {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f18(a19) {
FuzzerInjectionPoint(25);
        f18.length = f18;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    Object.defineProperty(v16, 65536, { enumerable: true, get: f17, set: f18 });
FuzzerInjectionPoint(28);
    v16.f = v16;
FuzzerInjectionPoint(29);
    const v20 = {};
FuzzerInjectionPoint(30);
    class C21 {

        static {
FuzzerInjectionPoint(32);
            function f23() {
FuzzerInjectionPoint(33);
                return f23;
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            function f24(a25) {
FuzzerInjectionPoint(36);
                return C21;
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            const v26 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(39);
            new Proxy(v26, {});
FuzzerInjectionPoint(40);
            Object.defineProperty(this, -2, { enumerable: true, get: f23, set: f24 });
FuzzerInjectionPoint(41);
        }

    }
FuzzerInjectionPoint(43);
    Date.bind();
FuzzerInjectionPoint(44);
    const v33 = new Map();
FuzzerInjectionPoint(45);
    const v34 = [v33,Map,v33];
FuzzerInjectionPoint(46);
    const v35 = [v34,v34];
FuzzerInjectionPoint(47);
    const v38 = new Float32Array(8);
FuzzerInjectionPoint(48);
    new Int32Array(v38);
FuzzerInjectionPoint(49);
    2 || v35;
FuzzerInjectionPoint(50);
    return v16;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f5();
FuzzerInjectionPoint(53);
f5();
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(55);
f5();