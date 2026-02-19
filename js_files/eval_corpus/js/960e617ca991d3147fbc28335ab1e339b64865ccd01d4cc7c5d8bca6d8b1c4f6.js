
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        this.console.trace();
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f4(f4);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f10(a11) {
FuzzerInjectionPoint(9);
    const v13 = new BigUint64Array();
FuzzerInjectionPoint(10);
    v13.toString = f2;
FuzzerInjectionPoint(11);
    let v14;
FuzzerInjectionPoint(12);
    try { v14 = v13.fill(v13); } catch (e) {}
FuzzerInjectionPoint(13);
    return v14;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Float64Array[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(16);
const v17 = { [Float64Array]: 128 };
FuzzerInjectionPoint(17);