
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
Int16Array.prototype = Int16Array;
FuzzerInjectionPoint(3);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    a5 ?? a5;
FuzzerInjectionPoint(5);
    try { this(a8); } catch (e) {}
FuzzerInjectionPoint(6);
    const v13 = this.console;
FuzzerInjectionPoint(7);
    v13.profileEnd();
FuzzerInjectionPoint(8);
    const v15 = v13.profile();
FuzzerInjectionPoint(9);
    v15 ?? v15;
FuzzerInjectionPoint(10);
    this.testRunner;
FuzzerInjectionPoint(11);
    function f19(a20) {
FuzzerInjectionPoint(12);
        try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    this[Symbol.toPrimitive] = f19;
FuzzerInjectionPoint(15);
    const v24 = this.console;
FuzzerInjectionPoint(16);
    v24.warn(v24, this);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4(268435441, "h");
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);