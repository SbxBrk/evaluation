
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v7(-55639); } catch (e) {}
FuzzerInjectionPoint(5);
    a5 | a5;
FuzzerInjectionPoint(6);
    this.c = -14439;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(-991714484, -55639);
FuzzerInjectionPoint(9);
new F3();
FuzzerInjectionPoint(10);
new Int16Array(129);
FuzzerInjectionPoint(11);
Math.log1p();
FuzzerInjectionPoint(12);
-BigUint64Array;
FuzzerInjectionPoint(13);
const v23 = Math.tan(447);
FuzzerInjectionPoint(14);
v23 % v23;
FuzzerInjectionPoint(15);