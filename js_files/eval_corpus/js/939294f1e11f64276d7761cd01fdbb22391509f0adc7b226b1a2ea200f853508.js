
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v8 = {

        g: -9007199254740991,

        d: a4,

        7: 15,

        n(a7) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f3(15, 15);
FuzzerInjectionPoint(11);
const v10 = f3(15, -9007199254740991, 15, v9);
FuzzerInjectionPoint(12);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(13);
    const v15 = {};
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C16 extends f11 {

    static #f = f11;

}
FuzzerInjectionPoint(18);
new C16(C16, 1, 1, 1);
FuzzerInjectionPoint(19);
function F22(a24, a25, a26, a27) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F22(v9, 1, v10);
FuzzerInjectionPoint(23);
new F22(f11, 10000);
FuzzerInjectionPoint(24);
new F22(1, -9007199254740991, 15);
FuzzerInjectionPoint(25);
("JG1FV").localeCompare();
FuzzerInjectionPoint(26);
function f34(a35, a36, a37) {
FuzzerInjectionPoint(27);
    a37 ?? a37;
FuzzerInjectionPoint(28);
    const v39 = {};
FuzzerInjectionPoint(29);
    v39[2] = "valueOf";
FuzzerInjectionPoint(30);
    const v40 = v39[2];
FuzzerInjectionPoint(31);
    v40.trimEnd();
FuzzerInjectionPoint(32);
    BigInt64Array && !(!v40);
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f34();
FuzzerInjectionPoint(35);
f34();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(37);
f34();
FuzzerInjectionPoint(38);
const v51 = { maxByteLength: 590303428 };
FuzzerInjectionPoint(39);
v51.f = v51;
FuzzerInjectionPoint(40);
let v52 = 4096;
FuzzerInjectionPoint(41);
v52--;