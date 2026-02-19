
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
C4.e = C4;
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    a7.length;
FuzzerInjectionPoint(8);
    a8 ?? a8;
FuzzerInjectionPoint(9);
    a7.d = a7;
FuzzerInjectionPoint(10);
    a8 / a8;
FuzzerInjectionPoint(11);
    const v12 = { ...a7, [a7]: a8 };
FuzzerInjectionPoint(12);
    const t11 = v12.d;
FuzzerInjectionPoint(13);
    new t11();
FuzzerInjectionPoint(14);
    return v12;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f5(C4, C4);
FuzzerInjectionPoint(17);
try { v15(); } catch (e) {}
FuzzerInjectionPoint(18);
function f17(a18, a19) {
FuzzerInjectionPoint(19);
    const v45 = {

        2147483647: a19,

        [a19]: a19,

        [a18]: a18,

        ...6.876490693066803,

        [f5]: 1.057113204803474e+307,

        set b(a21) {
FuzzerInjectionPoint(26);
            super[a21] = this;
FuzzerInjectionPoint(27);
        },

        h: a18,

        [2.2250738585072014e-308](a23, a24, a25) {
FuzzerInjectionPoint(30);
            super[a25] = f0;
FuzzerInjectionPoint(31);
            Object.defineProperty(this, 127, { writable: true, configurable: true, set: f0 });
FuzzerInjectionPoint(32);
            try {
FuzzerInjectionPoint(33);
                return Int32Array;
FuzzerInjectionPoint(34);
                class C28 {

                    [536870889] = 536870889;

                }
FuzzerInjectionPoint(37);
                function f29(a30, a31) {
FuzzerInjectionPoint(38);
                    const v32 = { ...a30, [C28]: a30, 268435441: C28 };
FuzzerInjectionPoint(39);
                    return a31;
FuzzerInjectionPoint(40);
                }
FuzzerInjectionPoint(41);
                new f29();
FuzzerInjectionPoint(42);
            } catch(e34) {
FuzzerInjectionPoint(43);
            }
FuzzerInjectionPoint(44);
            function f35(a36) {
FuzzerInjectionPoint(45);
            }
FuzzerInjectionPoint(46);
            function f38(a39, a40, a41) {
FuzzerInjectionPoint(47);
                f35 ** f35;
FuzzerInjectionPoint(48);
            }
FuzzerInjectionPoint(49);
            f38.d = f38;
FuzzerInjectionPoint(50);
            a19();
FuzzerInjectionPoint(51);
            return f0;
FuzzerInjectionPoint(52);
        },

        g: a19,

        ...f17,

        d: f0,

    };
FuzzerInjectionPoint(57);
    a18.b = v45;
FuzzerInjectionPoint(58);
    C4[7] &&= a19;
FuzzerInjectionPoint(59);
    %VerifyType(a18);
FuzzerInjectionPoint(60);
    [5.0,-Infinity,-Infinity,494006.0544444311,-964.8144069096307,-2.2250738585072014e-308];
FuzzerInjectionPoint(61);
    [-0.05635391158341285,10.725611311435387,-1e-15,-5.0,-2.5552110793761296,1.7976931348623157e+308,2.2250738585072014e-308,-1000000.0,-15.491620145898537];
FuzzerInjectionPoint(62);
    [-1000000000.0,2.2250738585072014e-308,0.1390267825767696,1000000000000.0,-1000000.0,-9.385647390683687,-900.7111380616062,-1e-15,1000.0,-1.7976931348623157e+308];
FuzzerInjectionPoint(63);
    return v45;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f17(2.2250738585072014e-308, 1.057113204803474e+307);
FuzzerInjectionPoint(66);
f17(6.876490693066803, 6.876490693066803);
FuzzerInjectionPoint(67);
f17(2.2250738585072014e-308, 2.2250738585072014e-308);
FuzzerInjectionPoint(68);
[-65535,-1485648054,256,2];
FuzzerInjectionPoint(69);
[-2147483649,-65537,-2746,-59729,-1140905327,536870887,-1024,-65536,44876,-2];
FuzzerInjectionPoint(70);
const v54 = [-11,14,0,65536,9007199254740992,-7,-1797259847,-38352,6,409483413];
FuzzerInjectionPoint(71);
const v57 = new Uint8ClampedArray(255);
FuzzerInjectionPoint(72);
v57[199] = v57;
FuzzerInjectionPoint(73);
let v58 = 484;
FuzzerInjectionPoint(74);
v58++;
FuzzerInjectionPoint(75);
const v61 = new Uint8Array(v58);
FuzzerInjectionPoint(76);
v61.BYTES_PER_ELEMENT = v61;
FuzzerInjectionPoint(77);
3632 - 3632;
FuzzerInjectionPoint(78);
new Int32Array(3632);
FuzzerInjectionPoint(79);
Array(Array).copyWithin(f0, v54);
FuzzerInjectionPoint(80);
268435456n & 268435456n;
FuzzerInjectionPoint(81);
268435456n << 268435456n;