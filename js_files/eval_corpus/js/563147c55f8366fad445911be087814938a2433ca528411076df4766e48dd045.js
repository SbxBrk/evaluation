
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C2 extends f0 {

    #a = f0;

    valueOf(a4) {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            super.toString(f0, f0);
FuzzerInjectionPoint(8);
        } catch(e6) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return null;
FuzzerInjectionPoint(11);
    }

    [f0] = f0;

    #f;

    static f;

    7;

    1 = f0;

    h;

}
FuzzerInjectionPoint(19);
const v7 = new C2();
FuzzerInjectionPoint(20);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(21);
    const v32 = {

        get c() {
FuzzerInjectionPoint(23);
            return this;
FuzzerInjectionPoint(24);
        },

        toString(a15, a16) {
FuzzerInjectionPoint(26);
            v7.pop();
FuzzerInjectionPoint(27);
            function F18(a20, a21, a22) {
FuzzerInjectionPoint(28);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            class C24 {

            }
FuzzerInjectionPoint(32);
            new Date(-1024);
FuzzerInjectionPoint(33);
        },

        h: C2,

        [a10](a28, a29, a30, a31) {
FuzzerInjectionPoint(36);
            return C2;
FuzzerInjectionPoint(37);
        },

        g: a12,

    };
FuzzerInjectionPoint(40);
    return true;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f9(C2, v7, f9(v7, null, C2));
FuzzerInjectionPoint(43);
f9(v7);
FuzzerInjectionPoint(44);
function f36() {
FuzzerInjectionPoint(45);
    class C39 {

    }
FuzzerInjectionPoint(47);
    new C39();
FuzzerInjectionPoint(48);
    function f41(a42, a43, a44) {
FuzzerInjectionPoint(49);
        class C45 {

            static {
FuzzerInjectionPoint(51);
                for (const v47 in this) {
FuzzerInjectionPoint(52);
                }
FuzzerInjectionPoint(53);
            }

        }
FuzzerInjectionPoint(55);
        return a42;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    const v48 = f41();
FuzzerInjectionPoint(58);
    f41(v48, v48, v48);
FuzzerInjectionPoint(59);
    -Math.expm1(-4294967295);
FuzzerInjectionPoint(60);
    return f36;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
const t61 = f36();
FuzzerInjectionPoint(63);
t61();
FuzzerInjectionPoint(64);
%OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(65);
f36();