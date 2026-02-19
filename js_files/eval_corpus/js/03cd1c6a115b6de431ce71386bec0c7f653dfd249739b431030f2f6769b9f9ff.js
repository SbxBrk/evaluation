
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    valueOf(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(4);
            206689822 & a6;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        a9 >>> a9;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v12 = new C1();
FuzzerInjectionPoint(12);
new C1(v12);
FuzzerInjectionPoint(13);
const v15 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(14);
const v21 = new BigUint64Array();
FuzzerInjectionPoint(15);
function f23(a24) {
FuzzerInjectionPoint(16);
    const v27 = {

        f: a24,

        512: Int32Array,

        e: v21,

        ...Map,

        [a24]: a24,

        [-4294967295](a26) {
FuzzerInjectionPoint(23);
        },

        __proto__: Int32Array,

        a: v15,

        [a24]: 16,

        [BigUint64Array]: "-530624242",

        14: 16,

    };
FuzzerInjectionPoint(30);
    v27[512];
FuzzerInjectionPoint(31);
    function f29() {
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    function f30(a31) {
FuzzerInjectionPoint(34);
        a31 = a24;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    Object.defineProperty(v27, 65536, { enumerable: true, get: f29, set: f30 });
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f23(-4294967295);
FuzzerInjectionPoint(39);
f23();
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(41);
f23();