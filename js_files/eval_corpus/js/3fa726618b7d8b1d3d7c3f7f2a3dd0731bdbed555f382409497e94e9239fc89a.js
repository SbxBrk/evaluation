
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C6 {

}
FuzzerInjectionPoint(8);
const v7 = new C6();
FuzzerInjectionPoint(9);
function f8(a9, a10) {
FuzzerInjectionPoint(10);
    a9[16] = a9;
FuzzerInjectionPoint(11);
    a10 ?? a10;
FuzzerInjectionPoint(12);
    a9[16] = a9;
FuzzerInjectionPoint(13);
    const v14 = {

        a: a10,

        set e(a13) {
FuzzerInjectionPoint(16);
            super[F2] = a9;
FuzzerInjectionPoint(17);
        },

        [a9]: C6,

    };
FuzzerInjectionPoint(20);
    return v14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f8(v7);
FuzzerInjectionPoint(23);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(25);
        this.e(a19);
FuzzerInjectionPoint(26);
        f8(this);
FuzzerInjectionPoint(27);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(28);
        f8(this);
FuzzerInjectionPoint(29);
    }

    e = f8;

}
FuzzerInjectionPoint(32);
new C16(C1, C6);