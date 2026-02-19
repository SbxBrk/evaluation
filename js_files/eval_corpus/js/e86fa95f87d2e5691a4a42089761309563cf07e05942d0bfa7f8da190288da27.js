
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[(?:ab){4,7}]/mus;
FuzzerInjectionPoint(2);
const v2 = [];
FuzzerInjectionPoint(3);
const v3 = [v2,v2];
FuzzerInjectionPoint(4);
v3.POSITIVE_INFINITY = 946972634;
FuzzerInjectionPoint(5);
const v5 = [v2,[v3,v3,v2,v0]];
FuzzerInjectionPoint(6);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a9.f = a11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F7(v3, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(11);
const v14 = { g: v5 };
FuzzerInjectionPoint(12);
d8.serializer.serialize(v14);
FuzzerInjectionPoint(13);