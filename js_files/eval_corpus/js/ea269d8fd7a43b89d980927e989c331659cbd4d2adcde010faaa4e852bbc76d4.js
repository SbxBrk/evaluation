
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [v0,v0];
FuzzerInjectionPoint(3);
const v2 = [v1,v1,v0];
FuzzerInjectionPoint(4);
const v3 = [v0,v2,v0,v1,v2];
FuzzerInjectionPoint(5);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a8.f = a10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F6(v1, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(10);
new F6(v0, F6, 2.0);
FuzzerInjectionPoint(11);
const v14 = { ...v0, iterator: v3 };
FuzzerInjectionPoint(12);
d8.serializer.serialize(v14);
FuzzerInjectionPoint(13);