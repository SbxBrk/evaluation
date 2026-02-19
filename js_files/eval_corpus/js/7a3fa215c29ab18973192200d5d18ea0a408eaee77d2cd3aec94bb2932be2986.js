
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v2 = /1foo(?<=bar)baz/mdviy;
FuzzerInjectionPoint(3);
const v3 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(4);
const v6 = new Int32Array();
FuzzerInjectionPoint(5);
const v9 = new BigUint64Array();
FuzzerInjectionPoint(6);
function f11(a12) {
FuzzerInjectionPoint(7);
    const v15 = {

        f: a12,

        a: v2,

        512: v6,

        e: v9,

        ...v1,

        [a12]: a12,

        [-4294967295](a14) {
FuzzerInjectionPoint(15);
        },

        __proto__: v6,

        a: v3,

        [a12]: 16,

        [BigUint64Array]: "-530624242",

        14: 16,

    };
FuzzerInjectionPoint(22);
    function f16() {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f17(a18) {
FuzzerInjectionPoint(25);
        a18 = a12;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    Object.defineProperty(v15, 65536, { enumerable: true, get: f16, set: f17 });
FuzzerInjectionPoint(28);
    v15.f = v15;
FuzzerInjectionPoint(29);
    return f16;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f11(-4294967295);
FuzzerInjectionPoint(32);
f11();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(34);
f11(Map);