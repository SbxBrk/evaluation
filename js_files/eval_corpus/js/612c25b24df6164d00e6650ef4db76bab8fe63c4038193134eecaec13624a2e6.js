
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
let v4 = -51530;
FuzzerInjectionPoint(3);
const v5 = v4 | v4;
FuzzerInjectionPoint(4);
const v7 = new Date();
FuzzerInjectionPoint(5);
let v12;
FuzzerInjectionPoint(6);
try {
FuzzerInjectionPoint(7);
const t0 = 1000;
FuzzerInjectionPoint(8);
v12 = t0(1000, v7, -2147483648, 1000, -9223372036854775807);
FuzzerInjectionPoint(9);
} catch (e) {}
FuzzerInjectionPoint(10);
const v13 = ("message").match(v12);
FuzzerInjectionPoint(11);
try { v13(v12, v7, v7); } catch (e) {}
FuzzerInjectionPoint(12);
Math.atan2(v4, v5);
FuzzerInjectionPoint(13);
v4--;
FuzzerInjectionPoint(14);
v4++;
FuzzerInjectionPoint(15);
const v20 = new Int16Array(8);
FuzzerInjectionPoint(16);
class C21 {

    static n(a23, a24) {
FuzzerInjectionPoint(18);
        this.apply(this, v20);
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
const v26 = /\P{scx=Greek}/dsg;
FuzzerInjectionPoint(22);
const v29 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(23);
new Uint32Array(v29);
FuzzerInjectionPoint(24);
const v32 = /I\x60/mdvg;
FuzzerInjectionPoint(25);
/a{12,/dg;
FuzzerInjectionPoint(26);
function F34(a36, a37, a38, a39) {
FuzzerInjectionPoint(27);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F34(-1059957931, v32);
FuzzerInjectionPoint(30);
v26.test;