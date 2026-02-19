
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Int8Array.toString = f1;
FuzzerInjectionPoint(8);
const v5 = constructor().load;
FuzzerInjectionPoint(9);
try { v5(Int8Array); } catch (e) {}
FuzzerInjectionPoint(10);