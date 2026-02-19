
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(2);
class C7 {

    static #m(a9, a10, a11) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            Int8Array.#m();
FuzzerInjectionPoint(6);
        } catch(e13) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return Int16Array;
FuzzerInjectionPoint(9);
    }

    valueOf(a15, a16, a17) {
FuzzerInjectionPoint(11);
        BigUint64Array === "boolean";
FuzzerInjectionPoint(12);
        return 5;
FuzzerInjectionPoint(13);
    }

    h = Int16Array;

    constructor(a21, a22) {
FuzzerInjectionPoint(16);
        v4.__proto__ = C7;
FuzzerInjectionPoint(17);
        try {
FuzzerInjectionPoint(18);
            function f23(a24, a25) {
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            function f26(a27) {
FuzzerInjectionPoint(21);
                const v28 = {};
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            try {
FuzzerInjectionPoint(24);
            } finally {
FuzzerInjectionPoint(25);
            }
FuzzerInjectionPoint(26);
        } catch(e29) {
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
    }

}
FuzzerInjectionPoint(30);
new C7();
FuzzerInjectionPoint(31);
const v31 = {};
FuzzerInjectionPoint(32);
function f33(a34) {
FuzzerInjectionPoint(33);
    const v37 = {

        f: a34,

        [-4294967295](a36) {
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    v37[65536] = v37;
FuzzerInjectionPoint(39);
    return v37;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f33(-4294967295);
FuzzerInjectionPoint(42);
try {
FuzzerInjectionPoint(43);
    f33();
FuzzerInjectionPoint(44);
} catch(e40) {
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
function F41(a43, a44, a45, a46) {
FuzzerInjectionPoint(47);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f33);
FuzzerInjectionPoint(50);
f33();
FuzzerInjectionPoint(51);
const v48 = {};