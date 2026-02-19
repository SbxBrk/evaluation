
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
v1[73] = v1;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v14 = {

        o(a6) {
FuzzerInjectionPoint(6);
            function f7(a8) {
FuzzerInjectionPoint(7);
                return a6;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v11 = [a4];
FuzzerInjectionPoint(10);
            Worker(f7, { arguments: v11, type: "function" });
FuzzerInjectionPoint(11);
            return a3;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f2(f2, v1);
FuzzerInjectionPoint(17);
try { v15.o(); } catch (e) {}