
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = 36551;
FuzzerInjectionPoint(3);
    let v3 = -1073741824;
FuzzerInjectionPoint(4);
    v3++;
FuzzerInjectionPoint(5);
    const v14 = {

        a: -256,

        p(a6) {
FuzzerInjectionPoint(8);
            super.d ||= a6;
FuzzerInjectionPoint(9);
            return a6;
FuzzerInjectionPoint(10);
        },

        next() {
FuzzerInjectionPoint(12);
            v2--;
FuzzerInjectionPoint(13);
            return v2;
FuzzerInjectionPoint(14);
        },

        __proto__: v3,

        c: -256,

        o(a10, a11) {
FuzzerInjectionPoint(18);
            super.b |= a10;
FuzzerInjectionPoint(19);
            const v12 = super.d;
FuzzerInjectionPoint(20);
            super[a10];
FuzzerInjectionPoint(21);
            v12.b = v12;
FuzzerInjectionPoint(22);
            return a11;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    v14[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(26);
    return v14;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
const v18 = f0();
FuzzerInjectionPoint(30);
const v19 = f0();
FuzzerInjectionPoint(31);
const v21 = [v18,v19,v18,[v18,v18]];
FuzzerInjectionPoint(32);
[f0,v18];
FuzzerInjectionPoint(33);
const v26 = /\p{Script=Greek}/vg;
FuzzerInjectionPoint(34);
const v27 = /abc+cB[^384+]/mudy;
FuzzerInjectionPoint(35);
/tH\p{Nd}o?/mdvsiy;
FuzzerInjectionPoint(36);
0 + 0;
FuzzerInjectionPoint(37);
BigInt64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(38);
const v33 = new BigInt64Array(0);
FuzzerInjectionPoint(39);
let v34;
FuzzerInjectionPoint(40);
try { v34 = v33.entries(); } catch (e) {}
FuzzerInjectionPoint(41);
0 >>> 0;
FuzzerInjectionPoint(42);
try { new Int32Array(v26, v27, Int32Array); } catch (e) {}
FuzzerInjectionPoint(43);
const v39 = new Int32Array(0);
FuzzerInjectionPoint(44);
function f40(a41, a42) {
FuzzerInjectionPoint(45);
    v21[12];
FuzzerInjectionPoint(46);
    let v44;
FuzzerInjectionPoint(47);
    try { v44 = v34(a41); } catch (e) {}
FuzzerInjectionPoint(48);
    return v44;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
v39.toString = f40;
FuzzerInjectionPoint(51);
3280 >> 3280;
FuzzerInjectionPoint(52);
const v47 = 3280 - 3280;
FuzzerInjectionPoint(53);
v47 + v47;
FuzzerInjectionPoint(54);
new Uint8ClampedArray(3280);
FuzzerInjectionPoint(55);
let v52 = "bigint";
FuzzerInjectionPoint(56);
const v53 = v52[3];
FuzzerInjectionPoint(57);
try { v53.localeCompare(v39); } catch (e) {}
FuzzerInjectionPoint(58);
const t57 = "pop";
FuzzerInjectionPoint(59);
t57[2] = "pop";
FuzzerInjectionPoint(60);
"W" == "W";
FuzzerInjectionPoint(61);
Math.toString = f40;
FuzzerInjectionPoint(62);
try { Math.atan(3280); } catch (e) {}
FuzzerInjectionPoint(63);
function f61(a62) {
FuzzerInjectionPoint(64);
    a62--;
FuzzerInjectionPoint(65);
    a62 - a62;
FuzzerInjectionPoint(66);
    const v74 = {

        3: a62,

        ..."eTr",

        __proto__: a62,

        g: "pop",

        valueOf(a66, a67) {
FuzzerInjectionPoint(72);
            super.a;
FuzzerInjectionPoint(73);
            %VerifyType(a62);
FuzzerInjectionPoint(74);
            return this;
FuzzerInjectionPoint(75);
        },

        e: v52,

        o(a70, a71) {
FuzzerInjectionPoint(78);
            return f61;
FuzzerInjectionPoint(79);
        },

        [255](a73) {
FuzzerInjectionPoint(81);
            v52 &= v52;
FuzzerInjectionPoint(82);
        },

        c: "pop",

        f: "pop",

        b: v52,

    };
FuzzerInjectionPoint(87);
    return 255;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v75 = f61(255);
FuzzerInjectionPoint(90);
const v76 = ("pop").__proto__;
FuzzerInjectionPoint(91);
v76[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(92);
try { v76.replace(v19, v75); } catch (e) {}
FuzzerInjectionPoint(93);
let v80;
FuzzerInjectionPoint(94);
try { v80 = v76.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(95);
try { v80.charCodeAt(0.4594916036621285); } catch (e) {}
FuzzerInjectionPoint(96);
const v82 = f61(Math);
FuzzerInjectionPoint(97);
v76[3] ^= "W";
FuzzerInjectionPoint(98);
%OptimizeFunctionOnNextCall(f61);
FuzzerInjectionPoint(99);
f61(v82);