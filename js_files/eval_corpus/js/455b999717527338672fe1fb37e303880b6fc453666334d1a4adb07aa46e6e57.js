
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    (12).o();
FuzzerInjectionPoint(3);
} catch(e2) {
FuzzerInjectionPoint(4);
    const v5 = new Uint8Array();
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        let v7 = {};
FuzzerInjectionPoint(7);
        [Date,v7,v7] = v5;
FuzzerInjectionPoint(8);
        eval(e2);
FuzzerInjectionPoint(9);
        return f6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f6();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);