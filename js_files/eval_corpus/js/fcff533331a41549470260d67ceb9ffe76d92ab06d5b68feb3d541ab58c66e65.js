
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
function F2(a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }

    const v5 = this?.constructor;

    try { new v5(F2); } catch (e) {}
FuzzerInjectionPoint(6);
    this.a = v1;
FuzzerInjectionPoint(7);
    this.c = v1;
FuzzerInjectionPoint(8);
    this.g = Map;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { new F2(F2); } catch (e) {}
FuzzerInjectionPoint(11);
const v8 = new F2(Map);

const v9 = new F2(Map);
FuzzerInjectionPoint(13);
function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(14);
    try { a11(); } catch (e) {}
FuzzerInjectionPoint(15);
    const v16 = a14?.constructor;

    try { new v16(); } catch (e) {}
FuzzerInjectionPoint(17);
    const v35 = {

        e: a11,

        c: v1,

        set e(a19) {
FuzzerInjectionPoint(21);
            super.d = F2;
FuzzerInjectionPoint(22);
            try { a19(v9); } catch (e) {}
FuzzerInjectionPoint(23);
            super[v8];
FuzzerInjectionPoint(24);
            const v28 = {

                execution: f10,

                f: Map,

                __proto__: Map,

                toString(a26, a27) {
FuzzerInjectionPoint(29);
                    return a14;
FuzzerInjectionPoint(30);
                },

                type: "minor",

            };

            gc(v28);
FuzzerInjectionPoint(34);
        },

        set b(a31) {

            for (let v32 = 0; v32 < 32; v32++) {
FuzzerInjectionPoint(37);
                "p" + v32;
FuzzerInjectionPoint(38);
                a31[F2] = v32;
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f10(v8, v9, v8);
FuzzerInjectionPoint(44);
const v37 = [-9223372036854775807,64,65535,-128,256,4294967297,-1,4294967296,257,-602666319];
FuzzerInjectionPoint(45);
v37.concat();
FuzzerInjectionPoint(46);
function f40(a41) {
FuzzerInjectionPoint(47);
    const v42 = { h: v37 };
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f10(v9, v9, v9, v8);
FuzzerInjectionPoint(50);
try { Array.toSorted(f40); } catch (e) {}
FuzzerInjectionPoint(51);
let v47 = Math.expm1(Array);
FuzzerInjectionPoint(52);
v47++;
FuzzerInjectionPoint(53);
Math.sin(257);
FuzzerInjectionPoint(54);
[1000.0,1.7976931348623157e+308,376980.7931606837,1.0501576870135782e+308,-7.092809103614468e+307,-9.563438797168436,1e-15];
FuzzerInjectionPoint(55);
[0.6830596939762671,678.3527752986661,-3.0,0.7272192819537733,0.7907422992745063];
FuzzerInjectionPoint(56);
[0.8898421120782736,-4.999758480769421,-Infinity,0.6753953776394046,468.0992338365488,-0.0];
FuzzerInjectionPoint(57);
-5.0 != -5.0;
FuzzerInjectionPoint(58);
class C57 {

    m(a59, a60) {

        super[a60] = a60;
FuzzerInjectionPoint(61);
    }

    ["3"] = -5.0;

    #a;

    536870912 = -5.0;

}
FuzzerInjectionPoint(66);
Date();
FuzzerInjectionPoint(67);
function f63(a64, a65, a66) {
FuzzerInjectionPoint(68);
    return f63;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
new C57();
FuzzerInjectionPoint(71);
857287595 >>> 857287595;
FuzzerInjectionPoint(72);
Symbol.iterator;

function f73() {
FuzzerInjectionPoint(74);
    return BigInt64Array;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
class C75 {

}
FuzzerInjectionPoint(78);
C75?.constructor;
FuzzerInjectionPoint(79);
class C77 extends C75 {

    [C75] = C75;

    static ["d"];

}
FuzzerInjectionPoint(83);
const v80 = new Uint32Array(3127, C57, Math);
FuzzerInjectionPoint(84);
v80[1255];
FuzzerInjectionPoint(85);
new BigInt64Array(f73);
FuzzerInjectionPoint(86);
function f83() {
FuzzerInjectionPoint(87);
    return v80;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
let v84 = undefined;

const v85 = f83();
FuzzerInjectionPoint(91);
v85[1142] = v85;
FuzzerInjectionPoint(92);
f10.b;
FuzzerInjectionPoint(93);
[v84,f10,...BigInt64Array] = v85;
FuzzerInjectionPoint(94);
const v87 = {};