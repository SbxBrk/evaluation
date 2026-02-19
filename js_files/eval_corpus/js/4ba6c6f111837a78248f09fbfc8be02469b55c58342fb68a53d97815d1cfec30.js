
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(160);
FuzzerInjectionPoint(2);
new BigUint64Array(2098);
FuzzerInjectionPoint(3);
new Uint8Array(16);
FuzzerInjectionPoint(4);
const v13 = new BigUint64Array();
FuzzerInjectionPoint(5);
class C14 {

}
FuzzerInjectionPoint(7);
v13.__proto__ = C14;
FuzzerInjectionPoint(8);
function f16(a17) {
FuzzerInjectionPoint(9);
    const v20 = {

        f: a17,

        [-4294967295](a19) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    function f21() {
FuzzerInjectionPoint(15);
        return BigUint64Array;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f22(a23) {
FuzzerInjectionPoint(18);
        a23 = a17;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    Object.defineProperty(v20, 65536, { enumerable: true, get: f21, set: f22 });
FuzzerInjectionPoint(21);
    v20.f = v20;
FuzzerInjectionPoint(22);
    v20[65536] = v20;
FuzzerInjectionPoint(23);
    return v20;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f16(-4294967295);

f16();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f16);

f16();