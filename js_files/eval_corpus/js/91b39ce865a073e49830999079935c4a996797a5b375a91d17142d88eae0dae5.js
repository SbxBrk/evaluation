
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
/[\cz]/mudsgy;
FuzzerInjectionPoint(8);
/\xed\xb0\x801Ha\n?/mdvsiy;
FuzzerInjectionPoint(9);
/7(?<a>.)\k<a>L(?: foo )?/musiy;
FuzzerInjectionPoint(10);
new Uint8Array(16);
FuzzerInjectionPoint(11);
new Int32Array(95);
FuzzerInjectionPoint(12);
const v15 = [-5.076625675905135,-4.2693864251855666e+307,-4.0,1.2082040232537916e+308,2.0,-3.0,-2.220446049250313e-16];
FuzzerInjectionPoint(13);
[-101929.16008780431,-2.220446049250313e-16,0.3922064203833532,-940589.2954094579];
FuzzerInjectionPoint(14);
[-1000000000.0];
FuzzerInjectionPoint(15);
try { ("throw").replaceAll(2.220446049250313e-16, 2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(16);
try { ("boolean").localeCompare(v15); } catch (e) {}
FuzzerInjectionPoint(17);
BigUint64Array.name = BigUint64Array;
FuzzerInjectionPoint(18);
new BigUint64Array(2355);
FuzzerInjectionPoint(19);
new Float32Array(4082);
FuzzerInjectionPoint(20);
try { Uint8Array.from(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(21);
new Uint8Array(199);
FuzzerInjectionPoint(22);
const t21 = "b";
FuzzerInjectionPoint(23);
t21[0] = "b";
FuzzerInjectionPoint(24);
class C34 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(28);
        Uint16Array();
FuzzerInjectionPoint(29);
        Uint32Array();
FuzzerInjectionPoint(30);
        BigUint64Array();
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
C34.prototype;
FuzzerInjectionPoint(34);
const v42 = new C34();
FuzzerInjectionPoint(35);
const v43 = v42?.constructor;
FuzzerInjectionPoint(36);
try { v43(); } catch (e) {}
FuzzerInjectionPoint(37);
let v45 = new C34();
FuzzerInjectionPoint(38);
const v46 = new C34();
FuzzerInjectionPoint(39);
class C47 extends C34 {

    static #valueOf(a49, a50) {
FuzzerInjectionPoint(41);
        super[v45 = C34] = v46;
FuzzerInjectionPoint(42);
    }

    [v42] = v42;

    static ["d"];

    ["a"] = "a";

    static 16;

    static #d;

    [v45];

}
FuzzerInjectionPoint(50);
try { C47(); } catch (e) {}
FuzzerInjectionPoint(51);
const v52 = new C47();
FuzzerInjectionPoint(52);
const v53 = new C47();
FuzzerInjectionPoint(53);
v53.a = v53;
FuzzerInjectionPoint(54);
new C47();
FuzzerInjectionPoint(55);
function f55(a56, a57) {
FuzzerInjectionPoint(56);
    const v64 = {

        ["a"](a59, a60, a61, a62) {
FuzzerInjectionPoint(58);
            super[v52];
FuzzerInjectionPoint(59);
        },

    };
FuzzerInjectionPoint(61);
    return v64;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
const v65 = f55?.constructor;
FuzzerInjectionPoint(64);
try { v65(C34); } catch (e) {}
FuzzerInjectionPoint(65);
const v67 = f55(C47);
FuzzerInjectionPoint(66);
const v68 = f55(C47, "b");
FuzzerInjectionPoint(67);
v68 ?? v68;
FuzzerInjectionPoint(68);
const v70 = f55("a", "b");
FuzzerInjectionPoint(69);
v70 ?? v70;
FuzzerInjectionPoint(70);
let v72;
FuzzerInjectionPoint(71);
try { v72 = v70.expm1(v70, v45, v67, "a", "b"); } catch (e) {}
FuzzerInjectionPoint(72);
v72 ?? v72;
FuzzerInjectionPoint(73);
function F74() {
FuzzerInjectionPoint(74);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
const v76 = new F74();
FuzzerInjectionPoint(77);
v76.d = v76;
FuzzerInjectionPoint(78);
10000 >>> 10000;
FuzzerInjectionPoint(79);
-4294967296 - -4294967296;
FuzzerInjectionPoint(80);
378138425 * 378138425;
FuzzerInjectionPoint(81);
const v83 = [-4294967296];
FuzzerInjectionPoint(82);
try { v83.map(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(83);
[];
FuzzerInjectionPoint(84);
let v86 = 0;
FuzzerInjectionPoint(85);
do {
FuzzerInjectionPoint(86);
    /01P(x)(x)(x)\3*\u0060/mvsgy;
FuzzerInjectionPoint(87);
    v86++;
FuzzerInjectionPoint(88);
} while (v86 < 5)