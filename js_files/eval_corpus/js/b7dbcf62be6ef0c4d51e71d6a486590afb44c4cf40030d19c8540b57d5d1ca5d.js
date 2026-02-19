
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends F0 {

    #e;

    c = "2";

    7;

    static #a;

}
FuzzerInjectionPoint(10);
class C8 {

}
FuzzerInjectionPoint(12);
C8[631] = C8;
FuzzerInjectionPoint(13);
function f10() {
FuzzerInjectionPoint(14);
    function f12(a13) {
FuzzerInjectionPoint(15);
        const v16 = {

            [2.220446049250313e-16]: 2.220446049250313e-16,

            set a(a15) {
FuzzerInjectionPoint(18);
            },

            e: C4,

            a: -163530867,

        };
FuzzerInjectionPoint(22);
        const v17 = [536870912,4];
FuzzerInjectionPoint(23);
        const v20 = v17 >> 45324;
FuzzerInjectionPoint(24);
        v20 % v20;
FuzzerInjectionPoint(25);
        Math.log2();
FuzzerInjectionPoint(26);
        v16.b = v16;
FuzzerInjectionPoint(27);
        return v17;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f12()[1];
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f10();
FuzzerInjectionPoint(32);
f10();
FuzzerInjectionPoint(33);
Uint32Array.name;
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(35);
f10();