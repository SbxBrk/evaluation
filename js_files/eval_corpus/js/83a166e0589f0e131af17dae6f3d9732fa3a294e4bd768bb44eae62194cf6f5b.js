
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.h = v0;
FuzzerInjectionPoint(5);
    this.c = v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F1();
FuzzerInjectionPoint(8);
const v4 = new F1();
FuzzerInjectionPoint(9);
const v5 = new F1();
FuzzerInjectionPoint(10);
function F6(a8, a9) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    const v10 = this?.constructor;
FuzzerInjectionPoint(13);
    try { new v10(v3, this); } catch (e) {}
FuzzerInjectionPoint(14);
    this.f = a9;
FuzzerInjectionPoint(15);
    this.g = v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F6(v4, F6);
FuzzerInjectionPoint(18);
const v13 = new F6(v5, F6);
FuzzerInjectionPoint(19);
new F6(v5, v13);
FuzzerInjectionPoint(20);
-1015338359n;
FuzzerInjectionPoint(21);
class C23 extends Uint32Array {

}
FuzzerInjectionPoint(23);
C23.prototype = C23;
FuzzerInjectionPoint(24);
const v24 = new C23();
FuzzerInjectionPoint(25);
try { v24.toString(); } catch (e) {}
FuzzerInjectionPoint(26);
function f26(a27, a28, a29) {
FuzzerInjectionPoint(27);
    function f30(a31, a32, a33) {
FuzzerInjectionPoint(28);
        a31 ?? a31;
FuzzerInjectionPoint(29);
        a32 ?? a32;
FuzzerInjectionPoint(30);
        for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(31);
            v36 & v36;
FuzzerInjectionPoint(32);
            v24[71];
FuzzerInjectionPoint(33);
            try { Date.parse(v3); } catch (e) {}
FuzzerInjectionPoint(34);
            Date();
FuzzerInjectionPoint(35);
            a31 = C23;
FuzzerInjectionPoint(36);
            const v43 = "p" + v36;
FuzzerInjectionPoint(37);
            try { v43.toLocaleLowerCase(); } catch (e) {}
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        return a27;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    const v45 = f30();
FuzzerInjectionPoint(42);
    f30(f30, v45, v45);
FuzzerInjectionPoint(43);
    return v45;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
try { f26.toString(); } catch (e) {}
FuzzerInjectionPoint(46);
const v48 = f26(f26, Uint32Array, v24);
FuzzerInjectionPoint(47);
try { v48.apply(v24, v24); } catch (e) {}
FuzzerInjectionPoint(48);
const v50 = f26();
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(50);
f26(Uint32Array, v24, v50).BYTES_PER_ELEMENT;