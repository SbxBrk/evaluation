
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
    const v16 = 268435440 - C3;
FuzzerInjectionPoint(5);
    268435440 % 268435440;
FuzzerInjectionPoint(6);
    return v16 ^ 268435440;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try {
FuzzerInjectionPoint(9);
    Worker("O", "string");
FuzzerInjectionPoint(10);
} catch(e21) {
FuzzerInjectionPoint(11);
}