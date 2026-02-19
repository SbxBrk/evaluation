
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        Set.delete(Map);
FuzzerInjectionPoint(4);
    } catch(e6) {
FuzzerInjectionPoint(5);
        e6.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Map[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(10);
("mQ").indexOf(Map);
FuzzerInjectionPoint(11);