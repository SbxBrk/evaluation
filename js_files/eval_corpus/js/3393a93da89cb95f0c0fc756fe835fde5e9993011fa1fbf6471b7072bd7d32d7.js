
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(2);
const v2 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v12 = {

        m(a6, a7, a8) {
FuzzerInjectionPoint(6);
            for (const v9 of a8) {
FuzzerInjectionPoint(7);
                function f10() {
FuzzerInjectionPoint(8);
                    return Date;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return a4;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v12;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v13 = f3();
FuzzerInjectionPoint(17);
try { v13.m(v1, v2, Date); } catch (e) {}