
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { BigUint64Array(); } catch (e) {}
FuzzerInjectionPoint(2);
-512;
FuzzerInjectionPoint(3);
new Float32Array();
FuzzerInjectionPoint(4);
-11 === -11;
FuzzerInjectionPoint(5);
class C13 {

    set c(a15) {
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v16 = {};
FuzzerInjectionPoint(10);
function f24(a25, a26, a27) {
FuzzerInjectionPoint(11);
    a26 >>> a26;
FuzzerInjectionPoint(12);
    a27 != a27;
FuzzerInjectionPoint(13);
    const v36 = {

        [a25](a31, a32) {
FuzzerInjectionPoint(15);
        },

        p(a34, a35) {
FuzzerInjectionPoint(17);
        },

        f: 0,

        __proto__: BigInt64Array,

        d: 85,

        ...4,

        b: a26,

        10000: 85,

        10: 1172,

        [0]: 257,

        maxByteLength: 85,

        10000: BigInt64Array,

        maxByteLength: 4,

        a: 58,

    };
FuzzerInjectionPoint(31);
    try { v36.includes(); } catch (e) {}
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f24(BigInt64Array, 58, 85);
FuzzerInjectionPoint(34);
f24();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f24);
FuzzerInjectionPoint(36);
f24();