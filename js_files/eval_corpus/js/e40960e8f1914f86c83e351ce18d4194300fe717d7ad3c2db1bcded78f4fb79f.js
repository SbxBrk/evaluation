
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v7 = [-3.0,-3.0,-3.0,-3.0];
FuzzerInjectionPoint(3);
    const v8 = [-3.0,1.6836797736448199e+308,v7];
FuzzerInjectionPoint(4);
    const v9 = [];
FuzzerInjectionPoint(5);
    const t4 = [v9];
FuzzerInjectionPoint(6);
    t4.length %= ("boolean").length;
FuzzerInjectionPoint(7);
    const v35 = {

        e: -8729,

        a: a4,

        3: -8729,

        [-65519]: 7,

        set d(a14) {
FuzzerInjectionPoint(13);
            try { a14.delete(a4, a14, a4); } catch (e) {}
FuzzerInjectionPoint(14);
            switch (a14) {

                default:
FuzzerInjectionPoint(16);
                    break;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
        },

        f: -65519,

        182: a4,

        __proto__: v9,

        h: "boolean",

        h: v7,

        toString(a17, a18, a19, a20) {
FuzzerInjectionPoint(25);
            const t0 = 7;
FuzzerInjectionPoint(26);
            t0.valueOf = v8;
FuzzerInjectionPoint(27);
            function f21(a22) {
FuzzerInjectionPoint(28);
                const v26 = {

                    g: a22,

                    toString(a24, a25) {
FuzzerInjectionPoint(31);
                        return a22;
FuzzerInjectionPoint(32);
                    },

                };
FuzzerInjectionPoint(34);
                return 7;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            const v27 = f21();
FuzzerInjectionPoint(37);
            const v28 = f21(f3);
FuzzerInjectionPoint(38);
            function f29(a30, a31, a32, a33) {
FuzzerInjectionPoint(39);
                const v34 = { ...v27, __proto__: v28 };
FuzzerInjectionPoint(40);
                return a20;
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            return "boolean";
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    return v35;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f3(-65519);
FuzzerInjectionPoint(48);
f3(-65519);
FuzzerInjectionPoint(49);
f3(-8729);
FuzzerInjectionPoint(50);
new Float64Array(10);
FuzzerInjectionPoint(51);
new Int16Array(355);
FuzzerInjectionPoint(52);
new Int16Array(6);
FuzzerInjectionPoint(53);
Date();
FuzzerInjectionPoint(54);
Math.expm1();
FuzzerInjectionPoint(55);
const v56 = new BigInt64Array();
FuzzerInjectionPoint(56);
try { v56.find(null); } catch (e) {}
FuzzerInjectionPoint(57);
class C58 {

    get h() {
FuzzerInjectionPoint(59);
        let v60;
FuzzerInjectionPoint(60);
        try { v60 = ("callee").charAt(); } catch (e) {}
FuzzerInjectionPoint(61);
        function f61() {
FuzzerInjectionPoint(62);
            return f61;
FuzzerInjectionPoint(63);
        }
FuzzerInjectionPoint(64);
        return v60;
FuzzerInjectionPoint(65);
    }

    static [-4294967295];

    #h = "callee";

    ["callee"] = -5.0;

}
FuzzerInjectionPoint(70);
C58.e = C58;
FuzzerInjectionPoint(71);
const v62 = new C58();
FuzzerInjectionPoint(72);
new C58();
FuzzerInjectionPoint(73);
const v64 = new C58();
FuzzerInjectionPoint(74);
const t73 = v64.constructor;
FuzzerInjectionPoint(75);
new t73();
FuzzerInjectionPoint(76);
v62 ?? v62;
FuzzerInjectionPoint(77);
try { Symbol.sup(); } catch (e) {}