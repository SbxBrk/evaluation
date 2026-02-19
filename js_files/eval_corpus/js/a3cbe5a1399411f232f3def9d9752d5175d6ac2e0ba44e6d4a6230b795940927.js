
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    return a9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10() {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f12(a13) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { new Date(); } catch (e) {}
FuzzerInjectionPoint(12);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(13);
    const v28 = {

        __proto__: a19,

        [0.0](a24, a25, a26, a27) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v28;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v30 = /[\ca](x)(x)(x)\1*/mdsy;
FuzzerInjectionPoint(21);
v30.ignoreCase;
FuzzerInjectionPoint(22);
/66Di/vsg.dotAll;
FuzzerInjectionPoint(23);
const v34 = /(?<=)/udsy;
FuzzerInjectionPoint(24);
v34.a = v34;
FuzzerInjectionPoint(25);
class C35 extends F0 {

    static #g;

    #f;

    static ["o"] = v30;

}
FuzzerInjectionPoint(30);
C35.e = C35;
FuzzerInjectionPoint(31);
const v36 = new C35();
FuzzerInjectionPoint(32);
v36.h = v36;
FuzzerInjectionPoint(33);
new C35();
FuzzerInjectionPoint(34);
new C35();
FuzzerInjectionPoint(35);
function f39() {
FuzzerInjectionPoint(36);
    const v40 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(37);
    for (let v41 = 0; v41 < 5; v41++) {
FuzzerInjectionPoint(38);
        [-865879.4747004735];
FuzzerInjectionPoint(39);
        const v43 = v40[v41];
FuzzerInjectionPoint(40);
        v43 != v43;
FuzzerInjectionPoint(41);
        const v46 = ("unshift").constructor;
FuzzerInjectionPoint(42);
        try { v46.fromCharCode(v34); } catch (e) {}
FuzzerInjectionPoint(43);
        function f48(a49) {
FuzzerInjectionPoint(44);
            return { ...a49 };
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        -(v43 ^ v43);
FuzzerInjectionPoint(47);
        v43 != v43;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    return v40;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f39();
FuzzerInjectionPoint(52);
const v55 = f39();
FuzzerInjectionPoint(53);
try { v55.copyWithin(v55, v30); } catch (e) {}
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f39);
FuzzerInjectionPoint(55);
f39();