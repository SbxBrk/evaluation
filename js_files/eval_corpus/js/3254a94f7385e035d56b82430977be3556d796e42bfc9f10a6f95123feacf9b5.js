
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    return C3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.toString = f2;
FuzzerInjectionPoint(8);
const v4 = v1.TypeError;
FuzzerInjectionPoint(9);
try { v4(v1); } catch (e) {}