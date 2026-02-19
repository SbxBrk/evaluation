
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v10 = {

        ["round"]: a5,

        c: "valueOf",

        __proto__: "valueOf",

        h: a4,

        ...a4,

        ["valueOf"](a7, a8) {
FuzzerInjectionPoint(9);
        },

        e: "round",

        get g() {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3[2];
FuzzerInjectionPoint(17);
f3("valueOf", f3);
FuzzerInjectionPoint(18);
const v13 = f3("round", "valueOf");
FuzzerInjectionPoint(19);
class C14 extends f3 {

    set a(a16) {
FuzzerInjectionPoint(21);
        gc();
FuzzerInjectionPoint(22);
    }

    static g = f3;

    static valueOf(a20, a21, a22, a23) {
FuzzerInjectionPoint(25);
        do {
FuzzerInjectionPoint(26);
            Object.defineProperty(a23, "b", { writable: true, configurable: true, enumerable: true, get: f3, set: f3 });
FuzzerInjectionPoint(27);
            super.g;
FuzzerInjectionPoint(28);
        } while (0 < 5)
FuzzerInjectionPoint(29);
        return a22;
FuzzerInjectionPoint(30);
    }

}
FuzzerInjectionPoint(32);
C14.g = C14;
FuzzerInjectionPoint(33);
new C14();
FuzzerInjectionPoint(34);
new C14();
FuzzerInjectionPoint(35);
new C14();
FuzzerInjectionPoint(36);
const v33 = ([2147483647,1073741824])?.forEach;
FuzzerInjectionPoint(37);
try { new v33(v13); } catch (e) {}
FuzzerInjectionPoint(38);
[-37772,-9223372036854775807,-64609,5940,-9];
FuzzerInjectionPoint(39);
[43806,500306588,-42541,1073741824];
FuzzerInjectionPoint(40);
let v37 = 1;
FuzzerInjectionPoint(41);
v37++;
FuzzerInjectionPoint(42);
function F41(a43, a44, a45, a46) {
FuzzerInjectionPoint(43);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
    a44 ?? a44;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
new F41(v37);
FuzzerInjectionPoint(47);
function f49(a50, a51) {
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v52 = f49();
FuzzerInjectionPoint(50);
v52 ?? v52;
FuzzerInjectionPoint(51);
f49(v37, F41);
FuzzerInjectionPoint(52);
function F55(a57) {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
function f58() {
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
function f59(a60) {
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
function f61() {
FuzzerInjectionPoint(60);
    return f58;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
const v64 = new Proxy(F55, { get: f61 });
FuzzerInjectionPoint(63);
v64[6] += 6;
FuzzerInjectionPoint(64);
7 >>> 7;
FuzzerInjectionPoint(65);
undefined === undefined;
FuzzerInjectionPoint(66);
[-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(67);
for (let v72 = 0; v72 < 25; v72++) {
FuzzerInjectionPoint(68);
    -v72;
FuzzerInjectionPoint(69);
    for (let v74 = 0; v74 < 25; v74++) {
FuzzerInjectionPoint(70);
        const v80 = {

            toString(a76, a77, a78, a79) {
FuzzerInjectionPoint(72);
            },

        };
FuzzerInjectionPoint(74);
        try { v80.toString(Proxy, v74, v37, v80); } catch (e) {}
FuzzerInjectionPoint(75);
        v80.d = 7;
FuzzerInjectionPoint(76);
        const t75 = {};
FuzzerInjectionPoint(77);
        t75.d = 7;
FuzzerInjectionPoint(78);
        const v83 = {};
FuzzerInjectionPoint(79);
        const v84 = {};
FuzzerInjectionPoint(80);
        v84.f = v84;
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
let v85 = 0;
FuzzerInjectionPoint(84);
~v85;
FuzzerInjectionPoint(85);
const v87 = v85++;
FuzzerInjectionPoint(86);
v87 / v87;
FuzzerInjectionPoint(87);
v85 < 7;
FuzzerInjectionPoint(88);
const v92 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(89);
try { v92.join(F41); } catch (e) {}
FuzzerInjectionPoint(90);
function f94(a95, a96) {
FuzzerInjectionPoint(91);
    a96 ?? a96;
FuzzerInjectionPoint(92);
    const v98 = {};
FuzzerInjectionPoint(93);
    v98.h = v98;
FuzzerInjectionPoint(94);
    return v98;
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
f94(v92);
FuzzerInjectionPoint(97);
const v100 = f94();
FuzzerInjectionPoint(98);
v100.c = v100;