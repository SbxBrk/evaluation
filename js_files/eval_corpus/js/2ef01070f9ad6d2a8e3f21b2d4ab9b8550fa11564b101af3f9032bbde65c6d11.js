
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Uint16Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [f1,f1];
FuzzerInjectionPoint(5);
({}).constructor.preventExtensions(v2).splice(Uint16Array);
FuzzerInjectionPoint(6);