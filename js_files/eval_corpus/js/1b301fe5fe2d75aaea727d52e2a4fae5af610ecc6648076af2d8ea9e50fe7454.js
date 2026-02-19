
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = Array(Array);
FuzzerInjectionPoint(3);
v2[73] = v2;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    Object.defineProperty(a5, 30, { configurable: true, value: v0 });
FuzzerInjectionPoint(6);
    const v14 = {

        o(a7) {
FuzzerInjectionPoint(8);
            function f8(a9) {
FuzzerInjectionPoint(9);
                return a9;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            Worker(f8, { arguments: a5, type: "function" });
FuzzerInjectionPoint(12);
            return f3;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f3(f3, v2);
FuzzerInjectionPoint(18);
try { v15.o(v15, v15, v0, Array, Array); } catch (e) {}