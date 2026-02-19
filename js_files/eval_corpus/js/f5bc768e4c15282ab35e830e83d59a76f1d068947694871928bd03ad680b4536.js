
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Array.toJSON = f0;
FuzzerInjectionPoint(5);
const v4 = Array(Array);
FuzzerInjectionPoint(6);
v4[73] = v4;
FuzzerInjectionPoint(7);
function f5(a6, a7) {
FuzzerInjectionPoint(8);
    const v16 = {

        o(a9) {
FuzzerInjectionPoint(10);
            function f10(a11) {
FuzzerInjectionPoint(11);
                return f10;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            Worker(f10, { arguments: a7, type: "function" });
FuzzerInjectionPoint(14);
            return Worker;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v17 = f5(f5, v4);
FuzzerInjectionPoint(20);
try { v17.o(Array); } catch (e) {}