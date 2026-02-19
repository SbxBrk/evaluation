
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    const v9 = v4[185];
FuzzerInjectionPoint(4);
    let v10 = v9 * v9;
FuzzerInjectionPoint(5);
    v10--;
FuzzerInjectionPoint(6);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(7);
        a14 ?? a14;
FuzzerInjectionPoint(8);
        const v21 = {

            ...f13,

            get f() {
FuzzerInjectionPoint(11);
                return f5;
FuzzerInjectionPoint(12);
            },

            b: a14,

            h: a15,

            set c(a20) {
FuzzerInjectionPoint(16);
            },

            e: 10,

            a: Int8Array,

            ...a14,

        };
FuzzerInjectionPoint(21);
        return v21;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f13().a;
FuzzerInjectionPoint(24);
    Uint16Array.name;
FuzzerInjectionPoint(25);
    function f26(a27) {
FuzzerInjectionPoint(26);
        return a27;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f26.g = f26;
FuzzerInjectionPoint(29);
    Uint16Array.toString = f26;
FuzzerInjectionPoint(30);
    class C30 {

        static [512] = 16;

        [257];

    }
FuzzerInjectionPoint(34);
    return C30;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v31 = f5(v4, 512, BigUint64Array);
FuzzerInjectionPoint(37);
f5(v31, v31, Int8Array);
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(39);
f5(v31, 512, 3916);