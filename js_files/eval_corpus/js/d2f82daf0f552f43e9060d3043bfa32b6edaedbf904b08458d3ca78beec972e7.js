
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
    const v25 = {

        toString(a14, a15, a16, a17) {
FuzzerInjectionPoint(10);
            function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(11);
                const v23 = { ...this };
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f18();
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v25;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8().toString();
FuzzerInjectionPoint(19);
function F28(a30, a31) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function F32(a34, a35, a36) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}