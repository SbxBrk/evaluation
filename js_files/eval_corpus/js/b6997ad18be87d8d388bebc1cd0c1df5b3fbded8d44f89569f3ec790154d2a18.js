
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
C3.name;
FuzzerInjectionPoint(4);
const v5 = new C3();
FuzzerInjectionPoint(5);
v5.a = v5;
FuzzerInjectionPoint(6);
const v6 = new C3();
FuzzerInjectionPoint(7);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
    a10.d = a10;
FuzzerInjectionPoint(9);
    const v19 = {

        b: v5,

        5: a9,

        valueOf(a12, a13, a14, a15) {
FuzzerInjectionPoint(13);
            function f16(a17) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            class C18 extends f16 {

            }
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    v19[82];
FuzzerInjectionPoint(20);
    return v19;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f7.constructor;
FuzzerInjectionPoint(23);
f7(v5, v6, v5);
FuzzerInjectionPoint(24);
/(?=a){9,10}aH0a(?!bbb|bb)cSe90/gi.toString();
FuzzerInjectionPoint(25);
/SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(26);
-3.0 - -3.0;
FuzzerInjectionPoint(27);
const v31 = new Float32Array();
FuzzerInjectionPoint(28);
v31[21];
FuzzerInjectionPoint(29);
let v36;
FuzzerInjectionPoint(30);
try { v36 = Uint8Array(Uint8Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(31);
v36 ?? v36;
FuzzerInjectionPoint(32);
const t30 = [[]];
FuzzerInjectionPoint(33);
t30[10] = [-26408];
FuzzerInjectionPoint(34);
const v44 = new Uint32Array(3127);
FuzzerInjectionPoint(35);
function f47() {
FuzzerInjectionPoint(36);
    return v44;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
function f48(a49, a50, a51, a52) {
FuzzerInjectionPoint(39);
    class C53 {

    }
FuzzerInjectionPoint(41);
    class C54 extends C53 {

        set f(a56) {
FuzzerInjectionPoint(43);
        }

    }
FuzzerInjectionPoint(45);
    const v71 = {

        get g() {
FuzzerInjectionPoint(47);
            const v59 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(48);
            function f61(a62, a63) {
FuzzerInjectionPoint(49);
                Object.defineProperty(a62, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(50);
                const v64 = { __proto__: 122 };
FuzzerInjectionPoint(51);
            }
FuzzerInjectionPoint(52);
            f61(v59);
FuzzerInjectionPoint(53);
            6 >>> 3;
FuzzerInjectionPoint(54);
            Math.log();
FuzzerInjectionPoint(55);
        },

    };
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
function f72() {
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
Math.asin(f72);
FuzzerInjectionPoint(61);
f72 ?? f72;
FuzzerInjectionPoint(62);
const v76 = f47();
FuzzerInjectionPoint(63);
let v77 = -163530867;
FuzzerInjectionPoint(64);
v77++;
FuzzerInjectionPoint(65);
-4294967295 - -4294967295;
FuzzerInjectionPoint(66);
function f81(a82) {
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
const v83 = f81();
FuzzerInjectionPoint(69);
v83 % v83;
FuzzerInjectionPoint(70);
[f48,f47,...BigInt64Array] = v76;
FuzzerInjectionPoint(71);
const v86 = new Date();
FuzzerInjectionPoint(72);
const v87 = v86?.setFullYear;
FuzzerInjectionPoint(73);
try { new v87(f81, f47, v5); } catch (e) {}