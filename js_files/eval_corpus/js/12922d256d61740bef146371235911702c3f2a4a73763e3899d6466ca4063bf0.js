
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return 9007199254740992n + C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Number[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
Number.parseInt(Number, 16);