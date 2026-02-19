
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a5--;
FuzzerInjectionPoint(3);
    a6 >>> a6;
FuzzerInjectionPoint(4);
    const v11 = {

        ...a6,

        h: a5,

        set a(a10) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v11[0] = v11;
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(-1415698231, 6, 2147483648);
FuzzerInjectionPoint(14);
function f13() {
FuzzerInjectionPoint(15);
    return f13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f13.valueOf = f3;
FuzzerInjectionPoint(18);
class C14 extends f13 {

}
FuzzerInjectionPoint(20);
C14.valueOf(C14, 256, C14);