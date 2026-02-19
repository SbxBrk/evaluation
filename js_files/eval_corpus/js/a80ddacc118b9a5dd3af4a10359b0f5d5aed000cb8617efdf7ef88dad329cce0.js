
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 extends f3 {

    #e;

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            a10.#e = a8;
FuzzerInjectionPoint(10);
        } catch(e11) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C6(62072.01424832898, 1.7976931348623157e+308, null);