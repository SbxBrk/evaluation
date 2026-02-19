
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1n,-1n,-1n];
FuzzerInjectionPoint(2);
const v2 = [v1];
FuzzerInjectionPoint(3);
const v3 = [v2,v2,v1];
FuzzerInjectionPoint(4);
const v4 = [v1,v3,v1,v2,v3];
FuzzerInjectionPoint(5);
v4.push(-1n);
FuzzerInjectionPoint(6);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a10.f = a12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F8(v2, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(11);
new F8(v1, F8, 2.0);
FuzzerInjectionPoint(12);
const v16 = { ...v1, g: v4 };
FuzzerInjectionPoint(13);
d8.serializer.serialize(v16);
FuzzerInjectionPoint(14);