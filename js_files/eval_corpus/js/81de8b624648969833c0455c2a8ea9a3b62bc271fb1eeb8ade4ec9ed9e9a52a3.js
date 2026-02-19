
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v13 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v13(a3, this, a9, a3); } catch (e) {}
FuzzerInjectionPoint(7);
        ("undefined").constructor.fromCharCode(1, 832, F7, a12).localeCompare();
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f20(a21, a22) {
FuzzerInjectionPoint(10);
        return 3953;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    F7.toString = f20;
FuzzerInjectionPoint(13);
    new F7();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F1(-794656.9537222483);
FuzzerInjectionPoint(16);