
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.c = Array;
FuzzerInjectionPoint(5);
        this.c = 4294967295n;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F2();
FuzzerInjectionPoint(8);
    new F2();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);