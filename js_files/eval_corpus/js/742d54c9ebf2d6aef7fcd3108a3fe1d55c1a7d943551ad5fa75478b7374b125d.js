
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

    constructor(a3, a4) {
FuzzerInjectionPoint(6);
        for ((() => {
FuzzerInjectionPoint(7);
                function F6(a8, a9, a10) {
FuzzerInjectionPoint(8);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
            })();

            10;

            ) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }

}