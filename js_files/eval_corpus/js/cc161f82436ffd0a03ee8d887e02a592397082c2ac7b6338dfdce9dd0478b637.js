
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array();
FuzzerInjectionPoint(2);
const v5 = { h: Uint16Array };
FuzzerInjectionPoint(3);
let [,,v6] = v4;
FuzzerInjectionPoint(4);
const v10 = new BigInt64Array();
FuzzerInjectionPoint(5);
({}).constructor.values(v10);
FuzzerInjectionPoint(6);
new Int16Array();
FuzzerInjectionPoint(7);
const v19 = new WeakRef(Object);
FuzzerInjectionPoint(8);
v19.constructor;
FuzzerInjectionPoint(9);
for (const v21 of v4) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);
function f24(a25) {
FuzzerInjectionPoint(13);
    return a25;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
("toPrimitive").__proto__;
FuzzerInjectionPoint(16);
function f28() {
FuzzerInjectionPoint(17);
    try { Uint8ClampedArray(); } catch (e) {}
FuzzerInjectionPoint(18);
    return f28;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f28();
FuzzerInjectionPoint(21);
/\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);