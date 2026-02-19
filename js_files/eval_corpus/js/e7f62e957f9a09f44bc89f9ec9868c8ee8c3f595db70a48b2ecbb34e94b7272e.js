
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = 34273;
FuzzerInjectionPoint(4);
    this.h = 34273;
FuzzerInjectionPoint(5);
    this.d = 34273;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
class C6 extends F0 {

    #e = v4;

    p(a8) {
FuzzerInjectionPoint(13);
        const v9 = super[this];
FuzzerInjectionPoint(14);
        function f10(a11) {
FuzzerInjectionPoint(15);
            return a11;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        class C12 extends f10 {

            #h;

            64 = v4;

            #f = v9;

            static e;

        }
FuzzerInjectionPoint(23);
        return v5;
FuzzerInjectionPoint(24);
    }

    c;

}
FuzzerInjectionPoint(27);
new C6();
FuzzerInjectionPoint(28);
const v14 = new C6();
FuzzerInjectionPoint(29);
const v15 = v14?.constructor;
FuzzerInjectionPoint(30);
try { new v15(); } catch (e) {}
FuzzerInjectionPoint(31);
new C6();
FuzzerInjectionPoint(32);
function f18() {
FuzzerInjectionPoint(33);
    return v5;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
for (let i21 = (() => {
FuzzerInjectionPoint(36);
        0 * 0;
FuzzerInjectionPoint(37);
        return 0;
FuzzerInjectionPoint(38);
    })();

    i21 === i21, ~8, i21 < 8;

    i21++) {
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
function f29() {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
class C30 {

    constructor(a32, a33, a34) {
FuzzerInjectionPoint(46);
    }

    o(a36, a37, a38, a39) {
FuzzerInjectionPoint(48);
        try {
FuzzerInjectionPoint(49);
        } catch(e40) {
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
    }

}
FuzzerInjectionPoint(53);
for (let v41 = 0; v41 < 88; v41++) {
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
function F42(a44, a45) {
FuzzerInjectionPoint(56);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
const t57 = ("268435439").constructor;
FuzzerInjectionPoint(59);
const v48 = new t57("268435439");
FuzzerInjectionPoint(60);
const v49 = {};
FuzzerInjectionPoint(61);
v49.c = v48;
FuzzerInjectionPoint(62);
JSON.stringify(v49);