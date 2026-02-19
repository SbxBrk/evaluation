
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
4096 >>> 4096;
FuzzerInjectionPoint(2);
new Uint8ClampedArray();
FuzzerInjectionPoint(3);
new Float64Array();
FuzzerInjectionPoint(4);
new Int8Array();
FuzzerInjectionPoint(5);
class C10 {

    static #e;

}
FuzzerInjectionPoint(8);
new C10();
FuzzerInjectionPoint(9);
class C17 {

    16;

}
FuzzerInjectionPoint(12);
try { C17(); } catch (e) {}
FuzzerInjectionPoint(13);
const v19 = new C17();
FuzzerInjectionPoint(14);
v19.g = v19;
FuzzerInjectionPoint(15);
const v20 = new C17();
FuzzerInjectionPoint(16);
const v21 = new C17();
FuzzerInjectionPoint(17);
try { v21(); } catch (e) {}
FuzzerInjectionPoint(18);
function f23(a24, a25) {
FuzzerInjectionPoint(19);
    a24[16] = a24;
FuzzerInjectionPoint(20);
    a25[16];
FuzzerInjectionPoint(21);
    a24[16] = a24;
FuzzerInjectionPoint(22);
    a25[16];
FuzzerInjectionPoint(23);
    a25[16] = a25;
FuzzerInjectionPoint(24);
    a24[16] = a24;
FuzzerInjectionPoint(25);
    const v32 = {

        a: a25,

        f: a24,

        set e(a29) {
FuzzerInjectionPoint(29);
        },

        h: 4.0,

        [a24]: v20,

    };
FuzzerInjectionPoint(33);
    v32.h = v32;
FuzzerInjectionPoint(34);
    return v32;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v33 = f23(v19, v21);
FuzzerInjectionPoint(37);
v33.constructor;
FuzzerInjectionPoint(38);
f23(v20, C17);
FuzzerInjectionPoint(39);
const v36 = f23(v19, v21);
FuzzerInjectionPoint(40);
class C37 {

    constructor(a39, a40) {
FuzzerInjectionPoint(42);
        const t41 = this.e;
FuzzerInjectionPoint(43);
        t41(v36, this);
FuzzerInjectionPoint(44);
        v20 ?? v20;
FuzzerInjectionPoint(45);
        this.h = this;
FuzzerInjectionPoint(46);
        -42643n ^ -42643n;
FuzzerInjectionPoint(47);
        f23.b = f23;
FuzzerInjectionPoint(48);
        f23(this, v33);
FuzzerInjectionPoint(49);
        %OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(50);
        f23(this, v33);
FuzzerInjectionPoint(51);
    }

    e = f23;

    #a = 0.9987684019330763;

}
FuzzerInjectionPoint(55);
C37.prototype = C37;
FuzzerInjectionPoint(56);
!C37;
FuzzerInjectionPoint(57);
new C37(v21);
FuzzerInjectionPoint(58);
new C37(v19, C37);