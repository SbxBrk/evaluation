
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    const v21 = {

        toString(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
            function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(8);
                const v19 = { ...this };
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f14();
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v21;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4().toString();
FuzzerInjectionPoint(16);
function F24(a26, a27) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
function F28(a30, a31, a32) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}