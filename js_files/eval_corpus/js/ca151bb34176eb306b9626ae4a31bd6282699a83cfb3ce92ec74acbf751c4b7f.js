
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("source").link("source", "source", "source", "source");
FuzzerInjectionPoint(2);
const v2 = v1.toLocaleLowerCase();
FuzzerInjectionPoint(3);
try { v2.small(); } catch (e) {}
FuzzerInjectionPoint(4);
v1.isWellFormed();
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    return gc({});
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);