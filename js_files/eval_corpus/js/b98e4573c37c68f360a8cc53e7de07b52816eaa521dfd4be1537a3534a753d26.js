
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in Uint8ClampedArray) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return ([4,-61572,9,1957989437,1073741824,128,-2]).fill(f2);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    const v9 = Array(122);
FuzzerInjectionPoint(8);
    v9.fill(f5);
FuzzerInjectionPoint(9);
    v9[73] = v9;
FuzzerInjectionPoint(10);
    const v11 = { __proto__: v9 };
FuzzerInjectionPoint(11);
    const v12 = v11.toLocaleString();
FuzzerInjectionPoint(12);
    v12.match(v12);
FuzzerInjectionPoint(13);
    return v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5.toString = f2;
FuzzerInjectionPoint(16);
try { f5(); } catch (e) {}
FuzzerInjectionPoint(17);