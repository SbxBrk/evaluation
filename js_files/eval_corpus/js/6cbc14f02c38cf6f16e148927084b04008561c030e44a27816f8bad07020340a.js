
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = [[]];
FuzzerInjectionPoint(4);
const v5 = ("boolean").length;
FuzzerInjectionPoint(5);
("object")[Symbol.toPrimitive];
FuzzerInjectionPoint(6);
v2.length %= v5;
FuzzerInjectionPoint(7);
v2[10] = [-26408];
FuzzerInjectionPoint(8);