
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
const v2 = [];
FuzzerInjectionPoint(3);
const v3 = [v2,v2,v1];
FuzzerInjectionPoint(4);
const v4 = [v1,v1,v1,v2,v3];
FuzzerInjectionPoint(5);
v4[1] = 2394;
FuzzerInjectionPoint(6);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a9.f = a11;
FuzzerInjectionPoint(9);
    v3[4] |= 22005;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F7(v2, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(12);
new F7(v1, F7, 2.0);
FuzzerInjectionPoint(13);
const v16 = { ...v1, g: v4 };
FuzzerInjectionPoint(14);
d8.serializer.serialize(v16);
FuzzerInjectionPoint(15);