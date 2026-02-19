
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    const v15 = {

        4272297614: f1,

        p(a5, a6) {
FuzzerInjectionPoint(8);
            return f1;
FuzzerInjectionPoint(9);
        },

        15: true,

        g: f1,

        get f() {
FuzzerInjectionPoint(13);
        },

        set a(a9) {
FuzzerInjectionPoint(15);
        },

        get f() {
FuzzerInjectionPoint(17);
            return this;
FuzzerInjectionPoint(18);
        },

        a: true,

        10: a3,

        3: true,

        [a3](a12) {
FuzzerInjectionPoint(23);
            super.g;
FuzzerInjectionPoint(24);
            try { new a3(); } catch (e) {}
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
class C16 {

    valueOf(a18, a19, a20, a21) {
FuzzerInjectionPoint(30);
    }

}
FuzzerInjectionPoint(32);
const v22 = [];
FuzzerInjectionPoint(33);
const v23 = {};
FuzzerInjectionPoint(34);
function f25() {
FuzzerInjectionPoint(35);
    function f27(a28) {
FuzzerInjectionPoint(36);
        Date.parse();
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    function f32(a33, a34, a35) {
FuzzerInjectionPoint(39);
        a34 ?? a34;
FuzzerInjectionPoint(40);
        a35 ?? a35;
FuzzerInjectionPoint(41);
        function F39(a41, a42) {
FuzzerInjectionPoint(42);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
        const v45 = {

            set e(a44) {
FuzzerInjectionPoint(46);
            },

        };
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    class C46 {

    }
FuzzerInjectionPoint(51);
    function f47() {
FuzzerInjectionPoint(52);
        class C48 {

        }
FuzzerInjectionPoint(54);
        C48.__proto__;
FuzzerInjectionPoint(55);
        C48 instanceof C46;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    f47();
FuzzerInjectionPoint(58);
    f32.d = -163530867;
FuzzerInjectionPoint(59);
    f32();
FuzzerInjectionPoint(60);
    class C53 {

    }
FuzzerInjectionPoint(62);
    C53.name = C53;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f25();
FuzzerInjectionPoint(65);
f25 ?? v22;
FuzzerInjectionPoint(66);
f25();
FuzzerInjectionPoint(67);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(68);
f25();