
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v5 = { f: a4 };
FuzzerInjectionPoint(5);
    v5[Symbol.toStringTag] = C0;
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(-163530867);
FuzzerInjectionPoint(9);
f3(-4294967295);