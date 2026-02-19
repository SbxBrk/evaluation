
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7,4294967297,-42088,-56648,-9007199254740991];
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    let v9 = new BigUint64Array();
FuzzerInjectionPoint(4);
    const v11 = v9--;
FuzzerInjectionPoint(5);
    v11 & v11;
FuzzerInjectionPoint(6);
    const v13 = Math.max(v11);
FuzzerInjectionPoint(7);
    try { a7(a6, NaN, v13); } catch (e) {}
FuzzerInjectionPoint(8);
    v0[-2.0] <<= 2.0;
FuzzerInjectionPoint(9);
    return 2.0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);