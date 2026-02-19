
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(160);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(2098);
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(16);

const v13 = new BigUint64Array();

class C14 {

}
FuzzerInjectionPoint(7);
v13.__proto__ = C14;
FuzzerInjectionPoint(8);
function f16(a17) {
FuzzerInjectionPoint(9);
    const v22 = {

        f: a17,

        [-4294967295](a19) {
FuzzerInjectionPoint(12);
        },

        get b() {
FuzzerInjectionPoint(14);
            let v21;

            try { v21 = v5.forEach(f16); } catch (e) {}
FuzzerInjectionPoint(16);
            const t2 = 11n;
FuzzerInjectionPoint(17);
            t2[4] = v21;
FuzzerInjectionPoint(18);
            return v8;
FuzzerInjectionPoint(19);
        },

    };

    function f23() {

        return BigUint64Array;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f24(a25) {
FuzzerInjectionPoint(25);
        a25 = a17;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    Object.defineProperty(v22, 65536, { enumerable: true, get: f23, set: f24 });
FuzzerInjectionPoint(28);
    v22.f = v22;
FuzzerInjectionPoint(29);
    v22[65536] = v22;
FuzzerInjectionPoint(30);
    return v22;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f16(-4294967295);
FuzzerInjectionPoint(33);
f16();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(35);
f16();