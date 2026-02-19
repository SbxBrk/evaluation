
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = a9;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v11 = new F5(7511, 12, 7511);
FuzzerInjectionPoint(6);
const v12 = new F5(-18066, 7511, 12);
FuzzerInjectionPoint(7);
new F5(12, 12, -1264114560);
FuzzerInjectionPoint(8);
v11.toString = gc;
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    v12.o();
FuzzerInjectionPoint(11);
} catch(e15) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);