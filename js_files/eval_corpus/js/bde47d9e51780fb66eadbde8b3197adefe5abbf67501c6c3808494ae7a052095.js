
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5 >> a5;
FuzzerInjectionPoint(4);
    a6--;
FuzzerInjectionPoint(5);
    const v9 = this?.constructor;
FuzzerInjectionPoint(6);
    try { new v9(-55639, -55639); } catch (e) {}
FuzzerInjectionPoint(7);
    const t6 = a5 | a5;
FuzzerInjectionPoint(8);
    t6.c = -14439;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F3(-55639, -55639);
FuzzerInjectionPoint(11);
new F3();
FuzzerInjectionPoint(12);
[53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(13);