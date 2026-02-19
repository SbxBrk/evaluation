
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(2098, 2098, 2098);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v16 = {

        65537: v2,

        next() {
FuzzerInjectionPoint(6);
            return BigUint64Array;
FuzzerInjectionPoint(7);
        },

        set a(a7) {
FuzzerInjectionPoint(9);
            super[a7] = a7;
FuzzerInjectionPoint(10);
        },

        toString(a9, a10) {
FuzzerInjectionPoint(12);
            return a9;
FuzzerInjectionPoint(13);
        },

        next() {
FuzzerInjectionPoint(15);
            return BigUint64Array;
FuzzerInjectionPoint(16);
        },

        n(a13) {
FuzzerInjectionPoint(18);
            return a4;
FuzzerInjectionPoint(19);
        },

        [2098](a15) {
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    function f17() {
FuzzerInjectionPoint(24);
        return a4;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function f18(a19) {
FuzzerInjectionPoint(27);
        f18.length = f18;
FuzzerInjectionPoint(28);
        return f18;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    Object.defineProperty(v16, 65536, { enumerable: true, get: f17, set: f18 });
FuzzerInjectionPoint(31);
    const v20 = {};
FuzzerInjectionPoint(32);
    class C21 {

        static {
FuzzerInjectionPoint(34);
            function f23() {
FuzzerInjectionPoint(35);
                return f23;
FuzzerInjectionPoint(36);
            }
FuzzerInjectionPoint(37);
            function f24(a25) {
FuzzerInjectionPoint(38);
                return 2098;
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            const v26 = {};
FuzzerInjectionPoint(41);
            Object.defineProperty(this, -2, { enumerable: true, get: f23, set: f24 });
FuzzerInjectionPoint(42);
        }

    }
FuzzerInjectionPoint(44);
    const v28 = new Map();
FuzzerInjectionPoint(45);
    const v29 = [v28,Map,v28];
FuzzerInjectionPoint(46);
    try { v29.findIndex(a4); } catch (e) {}
FuzzerInjectionPoint(47);
    [v29,v29,Map];
FuzzerInjectionPoint(48);
    new Float32Array(v16, 2098, 2098);
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f3(BigUint64Array);
FuzzerInjectionPoint(51);
f3();
FuzzerInjectionPoint(52);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(53);
f3();