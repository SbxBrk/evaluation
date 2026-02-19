
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { (257).join(); } catch (e) {}
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    return f6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8(a9) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f8();
FuzzerInjectionPoint(8);
class C11 {

    e = f6;

    get c() {
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v13 = new C11();
FuzzerInjectionPoint(14);
let v18 = 1172;
FuzzerInjectionPoint(15);
v18++;
FuzzerInjectionPoint(16);
function f22(a23, a24, a25) {
FuzzerInjectionPoint(17);
    const v26 = a25?.e;
FuzzerInjectionPoint(18);
    try { v26(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v37 = {

        [a23](a29, a30) {
FuzzerInjectionPoint(21);
        },

        p(a32, a33) {
FuzzerInjectionPoint(23);
        },

        f: 0,

        [4]: a23,

        d: f6,

        [f6]: f6,

        p(a35, a36) {
FuzzerInjectionPoint(29);
        },

        d: 85,

        ...4,

        b: a24,

        10000: 85,

        10: v18,

        [0]: 257,

        10000: BigInt64Array,

        maxByteLength: 4,

        a: 58,

    };
FuzzerInjectionPoint(40);
    try { v37.includes(); } catch (e) {}
FuzzerInjectionPoint(41);
    class C39 {

    }
FuzzerInjectionPoint(43);
    const t42 = C39?.constructor;
FuzzerInjectionPoint(44);
    new t42();
FuzzerInjectionPoint(45);
    function F43(a45, a46) {
FuzzerInjectionPoint(46);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
        this(C39);
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f22(v13, 209, v13);
FuzzerInjectionPoint(51);
f22(BigInt64Array, 58, 85);
FuzzerInjectionPoint(52);
f22();
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(54);
f22();