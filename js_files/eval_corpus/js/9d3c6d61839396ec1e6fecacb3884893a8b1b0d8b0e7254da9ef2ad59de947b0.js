
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [65536,65535,1500388643,16,38993,13,65537];
FuzzerInjectionPoint(3);
    const v4 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(4);
    v4.numeric = 7;
FuzzerInjectionPoint(5);
    return ("65535").localeCompare(v3, "symbol", v4);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
BigInt64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(8);
("object").codePointAt(BigInt64Array);
FuzzerInjectionPoint(9);