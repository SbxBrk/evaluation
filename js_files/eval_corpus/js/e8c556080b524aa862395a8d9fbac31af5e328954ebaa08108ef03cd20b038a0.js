
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v9 = [7,-14,-2,-1];
FuzzerInjectionPoint(4);
function f10(a11) {
FuzzerInjectionPoint(5);
    const v12 = { __proto__: v9 };
FuzzerInjectionPoint(6);
    const v15 = new Float64Array(1621);
FuzzerInjectionPoint(7);
    v15.set(v12);
FuzzerInjectionPoint(8);
    v15.sort();
FuzzerInjectionPoint(9);
    return 1621;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v9.findLastIndex(f10);
FuzzerInjectionPoint(12);