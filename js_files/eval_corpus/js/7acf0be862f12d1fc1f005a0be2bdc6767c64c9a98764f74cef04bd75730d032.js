
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array, Int16Array, Int16Array);
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = ("-16").localeCompare;
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = v7.call(null); } catch (e) {}
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v1.valueOf = f2;
FuzzerInjectionPoint(9);
v1[1530] = v1;
FuzzerInjectionPoint(10);