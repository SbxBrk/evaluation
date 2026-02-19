
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(256);
FuzzerInjectionPoint(2);
Uint16Array.BYTES_PER_ELEMENT = Uint16Array;
FuzzerInjectionPoint(3);
const v5 = new Uint16Array(257);
FuzzerInjectionPoint(4);
const v8 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(5);
v8[4] = v8;
FuzzerInjectionPoint(6);
const v9 = [v8,BigInt64Array];
FuzzerInjectionPoint(7);
[256,v2,Uint8ClampedArray];
FuzzerInjectionPoint(8);
("undefined")[5];
FuzzerInjectionPoint(9);
(4294967296).toString("12");
FuzzerInjectionPoint(10);
const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
const v18 = v17 != v17;
FuzzerInjectionPoint(12);
v18 || v18;
FuzzerInjectionPoint(13);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(14);
    ({ ..."undefined" })[1];
FuzzerInjectionPoint(15);
    return 268435456;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f20.g = f20;
FuzzerInjectionPoint(18);
[v5,BigInt64Array,v8,v9];
FuzzerInjectionPoint(19);
-2.220446049250313e-16 - -2.220446049250313e-16;
FuzzerInjectionPoint(20);
const v31 = ~0.623176271220332;
FuzzerInjectionPoint(21);
function f32() {
FuzzerInjectionPoint(22);
    127n == 127n;
FuzzerInjectionPoint(23);
    const v38 = new Int8Array(2252);
FuzzerInjectionPoint(24);
    for (const v39 in v38) {
FuzzerInjectionPoint(25);
        const v40 = v38.lastIndexOf(-34682);
FuzzerInjectionPoint(26);
        v40 - v40;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    try {
FuzzerInjectionPoint(29);
        const v42 = /o(?<!)/dvsi;
FuzzerInjectionPoint(30);
        const v43 = /\x60/dvg;
FuzzerInjectionPoint(31);
        const v49 = {

            3: v42,

            [Uint32Array](a46, a47) {
FuzzerInjectionPoint(34);
                v43.test();
FuzzerInjectionPoint(35);
            },

        };
FuzzerInjectionPoint(37);
        function F50() {
FuzzerInjectionPoint(38);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        try { new F50(); } catch (e) {}
FuzzerInjectionPoint(41);
        new F50();
FuzzerInjectionPoint(42);
        /(\p{Script=Greek})/ui;
FuzzerInjectionPoint(43);
        function f56() {
FuzzerInjectionPoint(44);
            for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(45);
                const v59 = v57 >= (v57 << v57);
FuzzerInjectionPoint(46);
                const t45 = "5vs9K";
FuzzerInjectionPoint(47);
                t45[3] = "5vs9K";
FuzzerInjectionPoint(48);
                v59 || v59;
FuzzerInjectionPoint(49);
            }
FuzzerInjectionPoint(50);
            return f56;
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        f56.caller = f56;
FuzzerInjectionPoint(53);
        f56();
FuzzerInjectionPoint(54);
        Array();
FuzzerInjectionPoint(55);
        const v64 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(56);
        [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(57);
        function f66(a67, a68) {
FuzzerInjectionPoint(58);
            a67 ?? a67;
FuzzerInjectionPoint(59);
            ({ 3: v64 })[3];
FuzzerInjectionPoint(60);
        }
FuzzerInjectionPoint(61);
        f66();
FuzzerInjectionPoint(62);
        ("257")[1];
FuzzerInjectionPoint(63);
        const v75 = {};
FuzzerInjectionPoint(64);
        v75.b = v75;
FuzzerInjectionPoint(65);
        v75.e = "257";
FuzzerInjectionPoint(66);
        v75.c = "257";
FuzzerInjectionPoint(67);
        f66();
FuzzerInjectionPoint(68);
        (127n).trimEnd();
FuzzerInjectionPoint(69);
    } catch(e78) {
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
function f79(a80, a81) {
FuzzerInjectionPoint(73);
    return f79;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f79.b = f79;
FuzzerInjectionPoint(76);
f79 * f79;
FuzzerInjectionPoint(77);
class C83 {

}
FuzzerInjectionPoint(79);
try { new C83(); } catch (e) {}
FuzzerInjectionPoint(80);
f32();
FuzzerInjectionPoint(81);
"p" + v31;
FuzzerInjectionPoint(82);
class C89 {

    constructor(a91, a92) {
FuzzerInjectionPoint(84);
        this[536870887] = this;
FuzzerInjectionPoint(85);
    }

}
FuzzerInjectionPoint(87);
const v93 = f32();
FuzzerInjectionPoint(88);
v93 ?? v93;
FuzzerInjectionPoint(89);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(90);
f32();