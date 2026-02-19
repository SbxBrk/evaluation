
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [814312.9368279779];
FuzzerInjectionPoint(2);
let v2 = 3538;
FuzzerInjectionPoint(3);
const v4 = new Int8Array(v2 <<= 1000);
FuzzerInjectionPoint(4);
const v5 = [];
FuzzerInjectionPoint(5);
const v6 = [v5];
FuzzerInjectionPoint(6);
const v7 = [v5,v6];
FuzzerInjectionPoint(7);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a12.f = a14;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F10(v6, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(12);
new F10(v5, F10, 2.0);
FuzzerInjectionPoint(13);
const v18 = {

    d: v0,

    1073741823: v4,

    a: v0,

    ...v5,

    g: v7,

};
FuzzerInjectionPoint(20);
d8.serializer.serialize(v18);