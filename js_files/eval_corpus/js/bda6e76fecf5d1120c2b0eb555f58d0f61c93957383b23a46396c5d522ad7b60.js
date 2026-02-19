
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 0;
FuzzerInjectionPoint(3);
    while ((() => {
FuzzerInjectionPoint(4);
            new Uint8Array();
FuzzerInjectionPoint(5);
            return v2 < 30271;
FuzzerInjectionPoint(6);
        })()) {
FuzzerInjectionPoint(7);
        v2++;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    (typeof f1).link();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);