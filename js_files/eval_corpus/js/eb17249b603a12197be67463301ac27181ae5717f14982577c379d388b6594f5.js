
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = new C0();
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    a4[16] = a4;
FuzzerInjectionPoint(7);
    a5[16];
FuzzerInjectionPoint(8);
    a5[16] = a5;
FuzzerInjectionPoint(9);
    a4[16] = a4;
FuzzerInjectionPoint(10);
    const v9 = {

        set e(a8) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v9.e;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(v1, C0);
FuzzerInjectionPoint(17);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(19);
        const t18 = this.e;
FuzzerInjectionPoint(20);
        t18(v2, this);
FuzzerInjectionPoint(21);
        f3(this, f3);
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(23);
        f3(this, f3);
FuzzerInjectionPoint(24);
    }

    e = f3;

}
FuzzerInjectionPoint(27);
new C12();
FuzzerInjectionPoint(28);
function f21() {
FuzzerInjectionPoint(29);
    ("minor").codePointAt("minor");
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f21();
FuzzerInjectionPoint(32);
f21();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(34);
f21();