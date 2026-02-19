
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function F6() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(12);
    const v26 = {

        toString(a15, a16, a17, a18) {
FuzzerInjectionPoint(14);
            function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(15);
                const v24 = { ...this };
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f19();
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v26;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f9().toString();
FuzzerInjectionPoint(23);
function f29(a30, a31, a32) {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function F33(a35, a36) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
}