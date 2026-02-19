
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(10);
    const v24 = {

        toString(a13, a14, a15, a16) {
FuzzerInjectionPoint(12);
            function f17(a18, a19, a20, a21) {
FuzzerInjectionPoint(13);
                const v22 = { ...this };
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            f17();
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v24;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7().toString();