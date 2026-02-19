
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v9(-518248.00734509015, this, -2147483647n); } catch (e) {}
FuzzerInjectionPoint(5);
    a8 * a8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4(-913.8693740557169, 268435441n, -2147483647n);
FuzzerInjectionPoint(8);
new F4(-913.8693740557169, 268435441n, 268435441n);
FuzzerInjectionPoint(9);
new F4();
FuzzerInjectionPoint(10);