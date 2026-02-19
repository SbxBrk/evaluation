
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        gc();
FuzzerInjectionPoint(5);
        return gc;
FuzzerInjectionPoint(6);
    }

    this.constructor = f6;
FuzzerInjectionPoint(8);
    a5--;

    this.d = a5;

}
FuzzerInjectionPoint(11);
F3[0] = 1e-15;
FuzzerInjectionPoint(12);
new F3(1e-15);
FuzzerInjectionPoint(13);
function f11() {
FuzzerInjectionPoint(14);
    const v17 = {

        ["h"]: "5",

        get a() {
FuzzerInjectionPoint(17);
            return -1000.0;
FuzzerInjectionPoint(18);
        },

        c: "h",

        __proto__: "h",

        7: "5",

        h: "h",

    };
FuzzerInjectionPoint(24);
    return -11;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f11();
FuzzerInjectionPoint(27);
class C19 {

    536870888;

    constructor(a21, a22) {
FuzzerInjectionPoint(30);
        for (let v23 = 0; v23 < 100; v23++) {
FuzzerInjectionPoint(31);
            f11();
FuzzerInjectionPoint(32);
        }

    }

}
FuzzerInjectionPoint(35);
new C19();
FuzzerInjectionPoint(36);
const v26 = [0.3414395155839758,4.0,-1.5499563803483958e+307,-372.1773299268698,0.9286533336298091,-804.0865926715935,0.23542936109242774,-280.7753559071027,805.1341271798628,0.06888664429150881];
FuzzerInjectionPoint(37);
class C27 {

    static #h = v26;

    #a;

    static #f;

    static #e;

    #c;

}
FuzzerInjectionPoint(44);
const v32 = new F3(-180525.76001936547);
FuzzerInjectionPoint(45);
v32.constructor = f11;
FuzzerInjectionPoint(46);
const v33 = v32?.constructor;

try { new v33(1000000.0); } catch (e) {}
FuzzerInjectionPoint(48);
new F3(1e-15);
FuzzerInjectionPoint(49);
function f36() {
FuzzerInjectionPoint(50);
    return 1000000.0;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
-(-22475n);
FuzzerInjectionPoint(53);
-912174604n % -912174604n;
FuzzerInjectionPoint(54);
~256;
FuzzerInjectionPoint(55);
new Uint8ClampedArray(256);
FuzzerInjectionPoint(56);
try { new Uint16Array(F3, -912174604n, Uint16Array); } catch (e) {}

new Uint16Array(3809);
FuzzerInjectionPoint(58);
const v52 = new Float64Array(4);
FuzzerInjectionPoint(59);
Object.defineProperty(v52, Symbol.toPrimitive, { writable: true, value: f36 });
FuzzerInjectionPoint(60);
v52[3] = v52;
FuzzerInjectionPoint(61);
function f57(a58) {
FuzzerInjectionPoint(62);
    return Float64Array;

}
FuzzerInjectionPoint(64);
class C59 extends f57 {

}
FuzzerInjectionPoint(66);
try { C59(); } catch (e) {}
FuzzerInjectionPoint(67);
try {
FuzzerInjectionPoint(68);
    new Float64Array(9007199254740990);
FuzzerInjectionPoint(69);
} catch(e62) {
FuzzerInjectionPoint(70);
}