
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "zEZ";
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
65535 * 65535;
FuzzerInjectionPoint(5);
class C5 {

}
FuzzerInjectionPoint(7);
C5.constructor;
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    const v11 = ("function").trimRight;
FuzzerInjectionPoint(10);
    try { v11(); } catch (e) {}
FuzzerInjectionPoint(11);
    4294967297 >>> "function";
FuzzerInjectionPoint(12);
    const v14 = ("valueOf")[2];
FuzzerInjectionPoint(13);
    try { v14(); } catch (e) {}
FuzzerInjectionPoint(14);
    class C16 {

    }
FuzzerInjectionPoint(16);
    const v25 = {

        [v1](a18, a19, a20, a21) {
FuzzerInjectionPoint(18);
        },

        n(a23, a24) {
FuzzerInjectionPoint(20);
            super[a23] = this;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    v14 == v14;
FuzzerInjectionPoint(24);
    class C27 {

    }
FuzzerInjectionPoint(26);
    v1--;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f8();
FuzzerInjectionPoint(29);
f8();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(31);
f8();