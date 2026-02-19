
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-648946389,-268435456,-2147483648,-5,1024,27825,-1024,22535];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    eval();
FuzzerInjectionPoint(4);
    class C5 {

        static {
FuzzerInjectionPoint(6);
            c = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v0.toString = f1;
FuzzerInjectionPoint(12);
try { v0.toString(); } catch (e) {}