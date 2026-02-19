
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [814312.9368279779];
FuzzerInjectionPoint(2);
let v1 = 1000;
FuzzerInjectionPoint(3);
v1++;
FuzzerInjectionPoint(4);
let v3 = 3538;
FuzzerInjectionPoint(5);
const v5 = new Int8Array(v3 <<= v1);
FuzzerInjectionPoint(6);
const v6 = [];
FuzzerInjectionPoint(7);
const v7 = [];
FuzzerInjectionPoint(8);
const v8 = [v6,v0,v7,v7];
FuzzerInjectionPoint(9);
function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    a13.f = a15;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F11(v7, -4.876785008118752, -4.876785008118752);
FuzzerInjectionPoint(14);
new F11(v6, F11, 2.0);
FuzzerInjectionPoint(15);
const v19 = { d: v0, 1073741823: v5, g: v8 };
FuzzerInjectionPoint(16);
d8.serializer.serialize(v19);
FuzzerInjectionPoint(17);