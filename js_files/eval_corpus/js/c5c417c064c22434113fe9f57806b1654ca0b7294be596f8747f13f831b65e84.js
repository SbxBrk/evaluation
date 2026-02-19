
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-7.322942118232778,-1000000000000.0];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return "UKN4";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
const v4 = [-4294967297,-1302970563,-289330208,512,-1248034476,-657131422,-1153775438,128,127,1073741824];
FuzzerInjectionPoint(7);
Object.defineProperty(v4, Symbol.toPrimitive, { writable: true, configurable: true, value: f2 });
FuzzerInjectionPoint(8);
function f7(a8, a9) {
FuzzerInjectionPoint(9);
    a8 | a8;
FuzzerInjectionPoint(10);
    a8 ?? a8;
FuzzerInjectionPoint(11);
    -(a9 | v4);
FuzzerInjectionPoint(12);
    const v14 = {};
FuzzerInjectionPoint(13);
    try { v14(); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v18 = new Uint8Array(255);
FuzzerInjectionPoint(16);
v18.find(f7);
FuzzerInjectionPoint(17);