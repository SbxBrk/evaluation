
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[15] = 536870912;
FuzzerInjectionPoint(3);
v2[73] = v2;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v14 = {

        o(a7) {
FuzzerInjectionPoint(7);
            function f8(a9) {
FuzzerInjectionPoint(8);
                return a9;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            Worker(f8, { arguments: a5, type: "function" });
FuzzerInjectionPoint(11);
            return a4;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f3(f3, v2);
FuzzerInjectionPoint(17);
try { v15.o(); } catch (e) {}