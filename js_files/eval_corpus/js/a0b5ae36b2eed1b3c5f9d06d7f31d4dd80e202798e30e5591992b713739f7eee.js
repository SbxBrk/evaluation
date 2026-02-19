
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = /a\b!xyz{0,1}?ka*?/mudgi;
FuzzerInjectionPoint(2);
let v1 = /\P{scx=Greek}/mvy;
FuzzerInjectionPoint(3);
const v2 = /7(?=.)/mudsy;
FuzzerInjectionPoint(4);
class C3 {

    static toString(a5) {
FuzzerInjectionPoint(6);
        const v9 = 2147483649 - 2147483649;
FuzzerInjectionPoint(7);
        const v10 = --v1;
FuzzerInjectionPoint(8);
        const v11 = 2147483649 ^ -18483;
FuzzerInjectionPoint(9);
        v9 + v10;
FuzzerInjectionPoint(10);
        !v11;
FuzzerInjectionPoint(11);
        v0++;
FuzzerInjectionPoint(12);
        v9 << v11;
FuzzerInjectionPoint(13);
        return v9;
FuzzerInjectionPoint(14);
    }

    static 7;

}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
const v18 = new C3();
FuzzerInjectionPoint(20);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(21);
    const v45 = {

        __proto__: v18,

        m(a30, a31, a32) {
FuzzerInjectionPoint(24);
            try {
FuzzerInjectionPoint(25);
                new C3();
FuzzerInjectionPoint(26);
            } catch(e34) {
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            return a26;
FuzzerInjectionPoint(29);
        },

        get c() {
FuzzerInjectionPoint(31);
            let v35 = this;
FuzzerInjectionPoint(32);
            v35++;
FuzzerInjectionPoint(33);
            v35 ?? 37130;
FuzzerInjectionPoint(34);
            v35 & v35;
FuzzerInjectionPoint(35);
            return Reflect.construct(super[C3], [Reflect,840635259n], a26);
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    return v45;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f25(C3, 1024, -56955);
FuzzerInjectionPoint(41);
const v48 = f25(f25(v1, 12, 12), 1024, 12);
FuzzerInjectionPoint(42);
const v51 = [775.5514882156469,957230.1357622806,-5.0,9.6136367849433,-3.0,-8.721078958019145,1000000000.0,0.12275104471789244,-3.0,-1.6336699861632183e+308];
FuzzerInjectionPoint(43);
const v52 = [0.7535277837738434,-3.0,1.0,0.11588252665030152,1000000000.0];
FuzzerInjectionPoint(44);
const v53 = [NaN];
FuzzerInjectionPoint(45);
function f54(a55, a56, a57, a58) {
FuzzerInjectionPoint(46);
    a56 % f54;
FuzzerInjectionPoint(47);
    v2[a56] = v48;
FuzzerInjectionPoint(48);
    C3.a &&= 1024;
FuzzerInjectionPoint(49);
    a56[1];
FuzzerInjectionPoint(50);
    const v64 = ~a58;
FuzzerInjectionPoint(51);
    const v81 = {

        c: 129,

        ...v52,

        b: a58,

        p(a66, a67, a68, a69) {
FuzzerInjectionPoint(56);
            try { a67(a58); } catch (e) {}
FuzzerInjectionPoint(57);
            const v71 = this - a67;
FuzzerInjectionPoint(58);
            let v72 = 280246.9832911021;
FuzzerInjectionPoint(59);
            function f73(a74) {
FuzzerInjectionPoint(60);
                v72 /= v72;
FuzzerInjectionPoint(61);
                return v72;
FuzzerInjectionPoint(62);
            }
FuzzerInjectionPoint(63);
            f73(v72);
FuzzerInjectionPoint(64);
            f73(f73);
FuzzerInjectionPoint(65);
            %OptimizeFunctionOnNextCall(f73);
FuzzerInjectionPoint(66);
            f73();
FuzzerInjectionPoint(67);
            f54(v64, a69, 129, v71);
FuzzerInjectionPoint(68);
            f54(v64, a69);
FuzzerInjectionPoint(69);
            %OptimizeMaglevOnNextCall(f54);
FuzzerInjectionPoint(70);
            f54(v64, a69);
FuzzerInjectionPoint(71);
            return a55;
FuzzerInjectionPoint(72);
        },

    };
FuzzerInjectionPoint(74);
    v81[4];
FuzzerInjectionPoint(75);
    return v81;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
const v83 = f54(v53, v51, 129, 2);
FuzzerInjectionPoint(78);
v83.p(v51, v51, v51, v83);