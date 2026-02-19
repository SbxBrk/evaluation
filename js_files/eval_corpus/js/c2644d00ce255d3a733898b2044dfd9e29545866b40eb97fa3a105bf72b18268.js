
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    try { Int16Array.at(Int16Array, Int16Array, v1, f0, f0); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        v1[f0];
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    gc({});
FuzzerInjectionPoint(11);
    return a7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(f0, Symbol.toPrimitive, { enumerable: true, value: f6 });
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);