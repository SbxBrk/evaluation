
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    [...Symbol];
FuzzerInjectionPoint(5);
    return Symbol;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7) {
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(C2, "currency", { get: f4, set: f6 });
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(13);
        try { (0.0).toLocaleString(1000000000.0, a10); } catch (e) {}
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C8(C2);