
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Uint16Array();
FuzzerInjectionPoint(4);
function f12(a13) {
FuzzerInjectionPoint(5);
    const v26 = {

        3: f0,

        [255](a15) {
FuzzerInjectionPoint(8);
            function f16(a17, a18, a19) {
FuzzerInjectionPoint(9);
                a19 - a19;
FuzzerInjectionPoint(10);
                return a18;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            class C21 {

            }
FuzzerInjectionPoint(14);
            function f22(a23, a24) {
FuzzerInjectionPoint(15);
                a24[16] = a24;
FuzzerInjectionPoint(16);
                a23[16] = a23;
FuzzerInjectionPoint(17);
                const v25 = { [a23]: C21 };
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    const v28 = new Int8Array(255);
FuzzerInjectionPoint(22);
    for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(23);
        v28.join(a13);
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f12;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f12(f12);