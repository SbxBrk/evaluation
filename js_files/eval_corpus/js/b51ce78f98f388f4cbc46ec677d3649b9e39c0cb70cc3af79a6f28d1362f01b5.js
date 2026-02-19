
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\11/msgiy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v0, "c", { configurable: true, get: f1 });
FuzzerInjectionPoint(6);
with (v0) {
FuzzerInjectionPoint(7);
    const v2 = [-648946389,-268435456,-2147483648,-5,1024,27825,-1024,22535];
FuzzerInjectionPoint(8);
    function f3(a4) {
FuzzerInjectionPoint(9);
        class C5 {

            static {
FuzzerInjectionPoint(11);
                c = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        return a4;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v2.toString = f3;
FuzzerInjectionPoint(17);
    try { v2.toString(); } catch (e) {}
FuzzerInjectionPoint(18);
}