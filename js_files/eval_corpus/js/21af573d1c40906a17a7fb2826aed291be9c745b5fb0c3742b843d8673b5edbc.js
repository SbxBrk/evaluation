
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    a1.constructor = f4;
FuzzerInjectionPoint(6);
    const v5 = await a1;
FuzzerInjectionPoint(7);
    let v6;
FuzzerInjectionPoint(8);
    try { v6 = v5(); } catch (e) {}
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = new Int16Array(64);
FuzzerInjectionPoint(12);
v9.reduce(f0);
FuzzerInjectionPoint(13);