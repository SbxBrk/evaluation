
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(11);
FuzzerInjectionPoint(2);
new Int32Array(219);
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(2439);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v16 = /\p{Script=Greek}/vg;
FuzzerInjectionPoint(8);
const v17 = /abc+cB[^384+]/mudy;
FuzzerInjectionPoint(9);
/tH\p{Nd}o?/mdvsiy;
FuzzerInjectionPoint(10);
new BigInt64Array(0);
FuzzerInjectionPoint(11);
try { new Int32Array(v16, v17, Int32Array); } catch (e) {}
FuzzerInjectionPoint(12);
new Int32Array(0);
FuzzerInjectionPoint(13);
3280 - 3280;
FuzzerInjectionPoint(14);
new Uint8ClampedArray(3280);
FuzzerInjectionPoint(15);
let v31 = "bigint";
FuzzerInjectionPoint(16);
v31[3];
FuzzerInjectionPoint(17);
const t15 = "pop";
FuzzerInjectionPoint(18);
t15[2] = "pop";
FuzzerInjectionPoint(19);
function f37(a38) {
FuzzerInjectionPoint(20);
    a38 - a38;
FuzzerInjectionPoint(21);
    const v49 = {

        3: a38,

        ..."eTr",

        __proto__: a38,

        g: "pop",

        valueOf(a41, a42) {
FuzzerInjectionPoint(27);
            super.a;
FuzzerInjectionPoint(28);
            %VerifyType(a38);
FuzzerInjectionPoint(29);
            return this;
FuzzerInjectionPoint(30);
        },

        e: v31,

        o(a45, a46) {
FuzzerInjectionPoint(33);
            return f37;
FuzzerInjectionPoint(34);
        },

        [255](a48) {
FuzzerInjectionPoint(36);
            v31 &= v31;
FuzzerInjectionPoint(37);
        },

        c: "pop",

        f: "pop",

        b: v31,

    };
FuzzerInjectionPoint(42);
    return 255;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f37(255);
FuzzerInjectionPoint(45);
const v51 = ("pop").__proto__;
FuzzerInjectionPoint(46);
v51[3] = v51;
FuzzerInjectionPoint(47);
try { v51.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(48);
const v53 = f37(Math);
FuzzerInjectionPoint(49);
v51[3] ^= "W";
FuzzerInjectionPoint(50);
%OptimizeFunctionOnNextCall(f37);
FuzzerInjectionPoint(51);
f37(v53);