
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [65536,65535,1500388643,16,38993,13,65537];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return -1073741824;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(6);
const v6 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    return Int8Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f8(a9) {
FuzzerInjectionPoint(11);
    return f8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v6, "ignorePunctuation", { get: f7, set: f8 });
FuzzerInjectionPoint(14);
v6.numeric = 7;
FuzzerInjectionPoint(15);
("R1").localeCompare(v2, "symbol", v6);
FuzzerInjectionPoint(16);