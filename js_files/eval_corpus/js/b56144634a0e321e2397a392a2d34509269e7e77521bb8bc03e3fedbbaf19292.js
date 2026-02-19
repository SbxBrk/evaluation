
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v11 = {

        toString(a7, a8, a9, a10) {
FuzzerInjectionPoint(4);
            return a2;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C12 {

}
FuzzerInjectionPoint(11);
class C13 extends C12 {

}
FuzzerInjectionPoint(13);
function f14(a15, a16) {
FuzzerInjectionPoint(14);
    const v18 = ({ e: C13, [a15]: C12 }).e;
FuzzerInjectionPoint(15);
    new v18();
FuzzerInjectionPoint(16);
    v18?.[9];
FuzzerInjectionPoint(17);
    f1(this);
FuzzerInjectionPoint(18);
    f1(this);
FuzzerInjectionPoint(19);
    return C12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f14(f1, f1);
FuzzerInjectionPoint(22);
f14(C13, f1);
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(24);
f14();