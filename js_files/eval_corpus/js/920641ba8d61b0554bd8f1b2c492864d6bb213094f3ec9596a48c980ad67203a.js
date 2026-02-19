
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static get b() {
FuzzerInjectionPoint(3);
    }

    static b;

}
FuzzerInjectionPoint(6);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C7 extends f3 {

    static ["name"] = C1;

}